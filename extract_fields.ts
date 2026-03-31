import fs from 'fs';
import { PDFDocument } from 'pdf-lib';

async function extractFields(filename: string) {
  try {
    const pdfBytes = fs.readFileSync(filename);
    const pdfDoc = await PDFDocument.load(pdfBytes);
    const form = pdfDoc.getForm();
    const fields = form.getFields();
    const fieldData = fields.map(f => ({
      name: f.getName(),
      type: f.constructor.name
    }));
    fs.writeFileSync(`${filename}.fields.json`, JSON.stringify(fieldData, null, 2));
    console.log(`Extracted ${fieldData.length} fields from ${filename}`);
  } catch (error) {
    console.error(`Error extracting fields from ${filename}:`, error);
  }
}

extractFields('JD-FM-137.pdf');
extractFields('JD-FM-138.pdf');
