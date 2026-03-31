import express from "express";
import { createServer as createViteServer } from "vite";
import path from "path";
import { fileURLToPath } from "url";
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import cors from "cors";
import fs from "fs";
import type { FormData } from "./src/types.ts";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  // API routes
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Debug route to list PDF fields
  app.get("/api/debug/fields/:filename", async (req, res) => {
    try {
      const { filename } = req.params;
      const pdfPath = path.join(process.cwd(), filename);
      if (!fs.existsSync(pdfPath)) {
        return res.status(404).json({ error: "File not found" });
      }
      const pdfBytes = fs.readFileSync(pdfPath);
      const pdfDoc = await PDFDocument.load(pdfBytes);
      const form = pdfDoc.getForm();
      const fields = form.getFields();
      const fieldNames = fields.map(f => ({
        name: f.getName(),
        type: f.constructor.name
      }));
      res.json({ fields: fieldNames });
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Failed to read PDF fields" });
    }
  });

  app.post("/api/generate-pdf", async (req, res) => {
    try {
      const data: FormData = req.body;
      
      const filePath137 = path.join(process.cwd(), "JD-FM-137.pdf");
      const filePath138 = path.join(process.cwd(), "JD-FM-138.pdf");

      if (!fs.existsSync(filePath137) || !fs.existsSync(filePath138)) {
        return res.status(400).json({ 
          error: "PDF templates missing. Please upload JD-FM-137.pdf and JD-FM-138.pdf to the root directory." 
        });
      }

      const template137Bytes = fs.readFileSync(filePath137);
      const template138Bytes = fs.readFileSync(filePath138);

      const pdfDoc = await PDFDocument.load(template137Bytes);
      const affidavitDoc = await PDFDocument.load(template138Bytes);

      const form137 = pdfDoc.getForm();
      const form138 = affidavitDoc.getForm();

      // --- JD-FM-137 Form Filling ---
      const setField = (form: any, name: string, value: string | undefined) => {
        if (!value) return;
        try {
          const field = form.getTextField(name);
          field.setText(value);
        } catch (e) {
          console.warn(`Could not set field ${name}:`, e);
        }
      };

      const setCheck = (form: any, name: string, value: boolean | undefined) => {
        if (!value) return;
        try {
          const field = form.getCheckBox(name);
          field.check();
        } catch (e) {
          console.warn(`Could not check field ${name}:`, e);
        }
      };

      // Applicant
      const applicantFullName = `${data.applicant.lastName}, ${data.applicant.firstName} ${data.applicant.middleInitial}`;
      setField(form137, "form1[0].PAGE1[0].NAMEAPP[0]", applicantFullName);
      setField(form137, "form1[0].PAGE1[0].DOB[0]", data.applicant.dob);
      setField(form137, "form1[0].PAGE1[0].SEX[0]", data.applicant.sex);
      setField(form137, "form1[0].PAGE1[0].RACE[0]", data.applicant.race);
      setField(form137, "form1[0].PAGE1[0].MAILADDR[0]", data.applicant.mailingAddress);
      setField(form137, "form1[0].PAGE1[0].MAILTOWN[0]", data.applicant.mailingTown);
      setField(form137, "form1[0].PAGE1[0].MAILSTATE[0]", data.applicant.mailingState);
      setField(form137, "form1[0].PAGE1[0].MAILZIP[0]", data.applicant.mailingZip);
      
      if (data.applicant.isHomeSameAsMailing) {
        setCheck(form137, "form1[0].PAGE1[0].SAMEAS[0]", true);
      } else {
        setField(form137, "form1[0].PAGE1[0].HOMEADDR[0]", data.applicant.homeAddress);
        setField(form137, "form1[0].PAGE1[0].HOMETOWN[0]", data.applicant.homeTown);
        setField(form137, "form1[0].PAGE1[0].HOMESTATE[0]", data.applicant.homeState);
        setField(form137, "form1[0].PAGE1[0].HOMEZIP[0]", data.applicant.homeZip);
      }

      setField(form137, "form1[0].PAGE1[0].WORKADDR[0]", data.applicant.workAddress);
      setField(form137, "form1[0].PAGE1[0].WORKTOWN[0]", data.applicant.workTown);
      setField(form137, "form1[0].PAGE1[0].WORKSTATE[0]", data.applicant.workState);
      setField(form137, "form1[0].PAGE1[0].WORKZIP[0]", data.applicant.workZip);

      // Respondent
      const respondentFullName = `${data.respondent.lastName}, ${data.respondent.firstName} ${data.respondent.middleInitial}`;
      setField(form137, "form1[0].PAGE1[0].RESPNAME[0]", respondentFullName);
      setField(form137, "form1[0].PAGE1[0].RESPDOB[0]", data.respondent.dob);
      setField(form137, "form1[0].PAGE1[0].RESPSEX[0]", data.respondent.sex);
      setField(form137, "form1[0].PAGE1[0].RESPRACE[0]", data.respondent.race);
      setField(form137, "form1[0].PAGE1[0].RESPADDR[0]", data.respondent.address);
      setField(form137, "form1[0].PAGE1[0].RESPTOWN[0]", data.respondent.town);
      setField(form137, "form1[0].PAGE1[0].RESPSTATE[0]", data.respondent.state);
      setField(form137, "form1[0].PAGE1[0].RESPZIP[0]", data.respondent.zip);
      setField(form137, "form1[0].PAGE1[0].RESPPHONE[0]", data.respondent.phone);
      setField(form137, "form1[0].PAGE1[0].RESPHEIGHT[0]", data.respondent.identifiers);

      // Relationship
      setCheck(form137, "form1[0].PAGE1[0].SPOUSE[0]", data.relationship.isSpouse);
      setCheck(form137, "form1[0].PAGE1[0].COHABITED[0]", data.relationship.isCohabited);
      setCheck(form137, "form1[0].PAGE1[0].PARENT[0]", data.relationship.isParentOfChild);
      setCheck(form137, "form1[0].PAGE1[0].MYPARENT[0]", data.relationship.isMyParent);
      setCheck(form137, "form1[0].PAGE1[0].MYCHILD[0]", data.relationship.isMyChild);
      setCheck(form137, "form1[0].PAGE1[0]._18OROVER[0]", data.relationship.isRelatedByBlood);
      setCheck(form137, "form1[0].PAGE1[0]._16OROVER[0]", data.relationship.isResideWith);
      setCheck(form137, "form1[0].PAGE1[0].CARETAKER[0]", data.relationship.isCaretaker);
      setCheck(form137, "form1[0].PAGE1[0].DATING[0]", data.relationship.isDating);

      // Existing Orders
      setCheck(form137, "form1[0].PAGE1[0].PROTECTIVEORDER[0]", data.orders.hasOtherOrders);
      setField(form137, "form1[0].PAGE1[0].RODOCKETNO[0]", data.orders.otherOrderDocket);
      setField(form137, "form1[0].PAGE1[0].ROCOURT[0]", data.orders.otherOrderLocation);
      setCheck(form137, "form1[0].PAGE1[0].DISSOLUTION[0]", data.orders.hasDissolution);
      setField(form137, "form1[0].PAGE1[0].DISSDOCKETNO[0]", data.orders.dissolutionDocket);
      setField(form137, "form1[0].PAGE1[0].DISSCOURT[0]", data.orders.dissolutionLocation);

      // Firearms
      if (data.firearms.hasPistolPermit === 'Yes') setCheck(form137, "form1[0].PAGE1[0].PISTOL[0]", true);
      if (data.firearms.hasPistolPermit === 'No') setCheck(form137, "form1[0].PAGE1[0].PISTOL[1]", true);
      if (data.firearms.hasPistolPermit === 'Unknown') setCheck(form137, "form1[0].PAGE1[0].PISTOL[2]", true);
      
      if (data.firearms.hasEligibilityCert === 'Yes') setCheck(form137, "form1[0].PAGE1[0].ELIGCERT[0]", true);
      if (data.firearms.hasEligibilityCert === 'No') setCheck(form137, "form1[0].PAGE1[0].ELIGCERT[1]", true);
      if (data.firearms.hasEligibilityCert === 'Unknown') setCheck(form137, "form1[0].PAGE1[0].ELIGCERT[2]", true);
      
      if (data.firearms.possessesFirearms === 'Yes') setCheck(form137, "form1[0].PAGE1[0].FIREARMS[0]", true);
      if (data.firearms.possessesFirearms === 'No') setCheck(form137, "form1[0].PAGE1[0].FIREARMS[1]", true);
      if (data.firearms.possessesFirearms === 'Unknown') setCheck(form137, "form1[0].PAGE1[0].FIREARMS[2]", true);
      
      if (data.firearms.possessesAmmunition === 'Yes') setCheck(form137, "form1[0].PAGE1[0].AMMUNITION[0]", true);
      if (data.firearms.possessesAmmunition === 'No') setCheck(form137, "form1[0].PAGE1[0].AMMUNITION[1]", true);
      if (data.firearms.possessesAmmunition === 'Unknown') setCheck(form137, "form1[0].PAGE1[0].AMMUNITION[2]", true);

      // --- PAGE 2 ---
      setCheck(form137, "form1[0].PAGE2[0].CONDITIONS[0]", true); // Section 1 header
      setCheck(form137, "form1[0].PAGE2[0].CT01[0]", data.requestedOrders.noAssault);
      setCheck(form137, "form1[0].PAGE2[0].CT03[0]", data.requestedOrders.stayAway);
      setCheck(form137, "form1[0].PAGE2[0].CT05[0]", data.requestedOrders.noContact);
      setCheck(form137, "form1[0].PAGE2[0].CT14[0]", data.requestedOrders.permitReturnToRetrieve);
      setCheck(form137, "form1[0].PAGE2[0].CT15[0]", data.requestedOrders.returnToHome);
      setCheck(form137, "form1[0].PAGE2[0].CT16[0]", data.requestedOrders.stay100Yards);
      setCheck(form137, "form1[0].PAGE2[0].CT19[0]", data.requestedOrders.protectChildren);
      setCheck(form137, "form1[0].PAGE2[0].CT31[0]", data.requestedOrders.protectAnimals);

      // Protected Children (CT19)
      data.children.toProtect.forEach((child, i) => {
        if (i < 3) {
          const fullName = `${child.firstName} ${child.lastName}`;
          setField(form137, `form1[0].PAGE2[0].ORDERPROTECT[0].MINORCHILD[${i}]`, fullName);
          setField(form137, `form1[0].PAGE2[0].ORDERPROTECT[0].MINORSEX[${i}]`, child.sex);
          setField(form137, `form1[0].PAGE2[0].ORDERPROTECT[0].MINORDOB[${i}]`, child.dob);
        }
      });

      // Custody
      const awardCustody = data.children.forCustody.length > 0;
      setCheck(form137, "form1[0].PAGE2[0].TEMPCUSTODY[0]", awardCustody);
      setCheck(form137, "form1[0].PAGE2[0].CT20[0]", awardCustody);
      data.children.forCustody.forEach((child, i) => {
        if (i < 3) {
          const fullName = `${child.firstName} ${child.lastName}`;
          setField(form137, `form1[0].PAGE2[0].TEMPMINORS[0].TEMPCHILD[${i}]`, fullName);
          setField(form137, `form1[0].PAGE2[0].TEMPMINORS[0].TEMPSEX[${i}]`, child.sex);
          setField(form137, `form1[0].PAGE2[0].TEMPMINORS[0].TEMPDATE[${i}]`, child.dob);
        }
      });

      setCheck(form137, "form1[0].PAGE2[0].CT21[0]", !!data.children.visitationDetails);
      setField(form137, "form1[0].PAGE2[0].VISITATION[0]", data.children.visitationDetails);
      setCheck(form137, "form1[0].PAGE2[0].CT22[0]", data.children.noVisitation);

      // Further Orders
      setField(form137, "form1[0].PAGE2[0].COURTORDER[1]", data.requestedOrders.furtherOrders);

      // School Notification
      setCheck(form137, "form1[0].PAGE2[0].COURTORDER[0]", !!data.applicant.schoolName);
      setField(form137, "form1[0].PAGE2[0].SCHOOL[0]", data.applicant.schoolName);
      setField(form137, "form1[0].PAGE2[0].SCHOOLFAX[0]", data.applicant.schoolFax);
      setField(form137, "form1[0].PAGE2[0].SCHOOLADDR[0]", data.applicant.schoolAddress);
      setField(form137, "form1[0].PAGE2[0].SCHOOLTOWN[0]", data.applicant.schoolTown);
      setField(form137, "form1[0].PAGE2[0].SCHOOLSTATE[0]", data.applicant.schoolState);
      setField(form137, "form1[0].PAGE2[0].NAME[0]", data.applicant.schoolZip);

      // Child School Notification
      setCheck(form137, "form1[0].PAGE2[0].RESTORDER[0]", !!data.children.schoolName);
      setField(form137, "form1[0].PAGE2[0].SCHOOL[1]", data.children.schoolName);
      setField(form137, "form1[0].PAGE2[0].SCHOOLFAX[1]", data.children.schoolFax);
      setField(form137, "form1[0].PAGE2[0].SCHOOLADDR[1]", data.children.schoolAddress);
      setField(form137, "form1[0].PAGE2[0].SCHOOLTOWN[1]", data.children.schoolTown);
      setField(form137, "form1[0].PAGE2[0].SCHOOLSTATE[1]", data.children.schoolState);
      setField(form137, "form1[0].PAGE2[0].NAME[1]", data.children.schoolZip);

      // Ex Parte
      setCheck(form137, "form1[0].PAGE2[0].EXPARTE[0]", data.isExParteRequested);

      // --- JD-FM-138 Affidavit Filling ---
      setField(form138, "form1[0].PAGE1[0].NAMEAPPLICANT[0]", `${data.applicant.firstName} ${data.applicant.lastName}`);
      setField(form138, "form1[0].PAGE1[0].NAMERESPONDENT[0]", `${data.respondent.firstName} ${data.respondent.lastName}`);
      
      const incidentText = data.affidavit.incidents.map((inc, i) => 
        `Incident #${i+1}\nWhen: ${inc.when}\nWhere: ${inc.where}\nWho: ${inc.who}\nWhat: ${inc.what}`
      ).join('\n\n');
      setField(form138, "form1[0].PAGE1[0].STATEMENT[0]", incidentText);
      
      if (awardCustody) {
        setCheck(form138, "form1[0].PAGE1[0].CUSTODY[1]", true);
      } else {
        setCheck(form138, "form1[0].PAGE1[0].CUSTODY[0]", true);
      }

      // Flatten the forms (make them non-editable if desired, but keep them fillable for now)
      // form137.flatten();
      // form138.flatten();

      // Merge documents
      const mergedPdf = await PDFDocument.create();
      const copiedPages137 = await mergedPdf.copyPages(pdfDoc, pdfDoc.getPageIndices());
      copiedPages137.forEach((page) => mergedPdf.addPage(page));
      
      const copiedPages138 = await mergedPdf.copyPages(affidavitDoc, affidavitDoc.getPageIndices());
      copiedPages138.forEach((page) => mergedPdf.addPage(page));

      const pdfBytes = await mergedPdf.save();
      res.contentType("application/pdf");
      res.send(Buffer.from(pdfBytes));
    } catch (error) {
      console.error(error);
      res.status(500).json({ error: "Error generating PDF" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", async () => {
    console.log(`Server running on http://localhost:${PORT}`);
    
    // Log PDF fields on startup
    try {
      const pdfPath = path.join(process.cwd(), "JD-FM-137.pdf");
      if (fs.existsSync(pdfPath)) {
        const pdfBytes = fs.readFileSync(pdfPath);
        const pdfDoc = await PDFDocument.load(pdfBytes);
        const form = pdfDoc.getForm();
        const fields = form.getFields();
        console.log("JD-FM-137 Fields:", fields.map(f => f.getName()));
      }
    } catch (e) {
      console.error("Error logging fields:", e);
    }
  });
}

startServer();
