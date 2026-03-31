import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ChevronRight, 
  ChevronLeft, 
  Shield, 
  User, 
  Users, 
  Heart, 
  Scale, 
  AlertTriangle, 
  CheckCircle, 
  Download,
  Info,
  Home,
  Briefcase,
  Mail,
  Phone,
  Calendar,
  MapPin
} from "lucide-react";
import { FormData } from "./types";

const INITIAL_DATA: FormData = {
  court: {
    judicialDistrict: "",
    courtLocation: "",
    docketNumber: ""
  },
  applicant: {
    firstName: "", lastName: "", middleInitial: "", dob: "", sex: "", race: "",
    mailingAddress: "", mailingTown: "", mailingState: "CT", mailingZip: "",
    homeAddress: "", homeTown: "", homeState: "CT", homeZip: "",
    isHomeSameAsMailing: true,
    workAddress: "", workTown: "", workState: "CT", workZip: "",
    schoolName: "", schoolAddress: "", schoolTown: "", schoolState: "CT", schoolZip: "", schoolFax: ""
  },
  respondent: {
    firstName: "", lastName: "", middleInitial: "", dob: "", sex: "", race: "",
    address: "", town: "", state: "CT", zip: "", phone: "", identifiers: ""
  },
  relationship: {
    isSpouse: false, isParentOfCommonChildLivingTogether: false, isCohabited: false,
    isRelatedByBlood: false, isParentOfChild: false, isResideWith: false,
    isMyParent: false, isCaretaker: false, isMyChild: false, isDating: false
  },
  orders: {
    hasOtherOrders: false, otherOrderDocket: "", otherOrderLocation: "",
    hasDissolution: false, dissolutionDocket: "", dissolutionLocation: ""
  },
  firearms: {
    hasPistolPermit: "Unknown", hasEligibilityCert: "Unknown",
    possessesFirearms: "Unknown", possessesAmmunition: "Unknown"
  },
  requestedOrders: {
    noAssault: true, stayAway: true, noContact: true, returnToHome: false,
    permitReturnToRetrieve: false, stay100Yards: false, protectChildren: false, protectAnimals: false,
    furtherOrders: ""
  },
  children: {
    toProtect: [],
    forCustody: [],
    visitationDetails: "",
    noVisitation: false,
    schoolName: "", schoolAddress: "", schoolTown: "", schoolState: "CT", schoolZip: "", schoolFax: ""
  },
  affidavit: {
    incidents: [{ what: "", when: "", where: "", who: "" }],
    hasArrest: false,
    arrestDetails: ""
  },
  isExParteRequested: true
};

export default function App() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormData>(INITIAL_DATA);
  const [isGenerating, setIsGenerating] = useState(false);

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  const updateCourt = (field: keyof FormData["court"], value: string) => {
    setData(prev => ({ ...prev, court: { ...prev.court, [field]: value } }));
  };

  const updateApplicant = (field: keyof FormData["applicant"], value: any) => {
    setData(prev => ({ ...prev, applicant: { ...prev.applicant, [field]: value } }));
  };

  const updateRespondent = (field: keyof FormData["respondent"], value: string) => {
    setData(prev => ({ ...prev, respondent: { ...prev.respondent, [field]: value } }));
  };

  const toggleRelationship = (field: keyof FormData["relationship"]) => {
    setData(prev => ({ ...prev, relationship: { ...prev.relationship, [field]: !prev.relationship[field] } }));
  };

  const updateOrders = (field: keyof FormData["orders"], value: any) => {
    setData(prev => ({ ...prev, orders: { ...prev.orders, [field]: value } }));
  };

  const updateFirearms = (field: keyof FormData["firearms"], value: string) => {
    setData(prev => ({ ...prev, firearms: { ...prev.firearms, [field]: value } }));
  };

  const updateRequestedOrder = (field: keyof FormData["requestedOrders"], value: any) => {
    setData(prev => ({ ...prev, requestedOrders: { ...prev.requestedOrders, [field]: value } }));
  };

  const updateChildren = (field: keyof FormData["children"], value: any) => {
    setData(prev => ({ ...prev, children: { ...prev.children, [field]: value } }));
  };

  const addChild = (type: "toProtect" | "forCustody") => {
    setData(prev => ({
      ...prev,
      children: {
        ...prev.children,
        [type]: [...prev.children[type], { name: "", dob: "", sex: "" }]
      }
    }));
  };

  const removeChild = (type: "toProtect" | "forCustody", index: number) => {
    setData(prev => ({
      ...prev,
      children: {
        ...prev.children,
        [type]: prev.children[type].filter((_, i) => i !== index)
      }
    }));
  };

  const updateChildInfo = (type: "toProtect" | "forCustody", index: number, field: string, value: string) => {
    setData(prev => {
      const newList = [...prev.children[type]];
      newList[index] = { ...newList[index], [field]: value };
      return { ...prev, children: { ...prev.children, [type]: newList } };
    });
  };

  const updateIncident = (index: number, field: keyof FormData["affidavit"]["incidents"][0], value: string) => {
    setData(prev => {
      const newIncidents = [...prev.affidavit.incidents];
      newIncidents[index] = { ...newIncidents[index], [field]: value };
      return { ...prev, affidavit: { ...prev.affidavit, incidents: newIncidents } };
    });
  };

  const addIncident = () => {
    setData(prev => ({ 
      ...prev, 
      affidavit: { 
        ...prev.affidavit, 
        incidents: [...prev.affidavit.incidents, { what: "", when: "", where: "", who: "" }] 
      } 
    }));
  };

  const removeIncident = (index: number) => {
    if (data.affidavit.incidents.length <= 1) return;
    setData(prev => {
      const newIncidents = prev.affidavit.incidents.filter((_, i) => i !== index);
      return { ...prev, affidavit: { ...prev.affidavit, incidents: newIncidents } };
    });
  };

  const updateAffidavitArrest = (hasArrest: boolean, details: string) => {
    setData(prev => ({ ...prev, affidavit: { ...prev.affidavit, hasArrest, arrestDetails: details } }));
  };

  const toggleRequestedOrder = (field: keyof FormData["requestedOrders"]) => {
    setData(prev => ({
      ...prev,
      requestedOrders: {
        ...prev.requestedOrders,
        [field]: !prev.requestedOrders[field]
      }
    }));
  };

  const handleDownload = async () => {
    setIsGenerating(true);
    try {
      const response = await fetch("/api/generate-pdf", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      });
      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Relief_From_Abuse_Application.pdf";
      document.body.appendChild(a);
      a.click();
      window.URL.revokeObjectURL(url);
    } catch (error) {
      console.error("Failed to generate PDF", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const steps = [
    { title: "Welcome", icon: <Shield className="w-6 h-6" /> },
    { title: "Court Info", icon: <Scale className="w-6 h-6" /> },
    { title: "About You", icon: <User className="w-6 h-6" /> },
    { title: "The Other Person", icon: <Users className="w-6 h-6" /> },
    { title: "Relationship", icon: <Heart className="w-6 h-6" /> },
    { title: "Other Cases", icon: <Scale className="w-6 h-6" /> },
    { title: "Safety & Weapons", icon: <AlertTriangle className="w-6 h-6" /> },
    { title: "Protection Needed", icon: <Shield className="w-6 h-6" /> },
    { title: "Children", icon: <Users className="w-6 h-6" /> },
    { title: "Your Story", icon: <Mail className="w-6 h-6" /> },
    { title: "Review", icon: <CheckCircle className="w-6 h-6" /> }
  ];

  return (
    <div className="min-h-screen bg-[#F5F5F0] text-[#1A1A1A] font-serif selection:bg-[#5A5A40] selection:text-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md border-b border-[#5A5A40]/10 z-50 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Shield className="w-6 h-6 text-[#5A5A40]" />
          <span className="text-xl font-bold tracking-tight">SafePath CT</span>
        </div>
        <div className="flex-1 max-w-md mx-8">
          <div className="h-1.5 w-full bg-gray-100 rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-[#5A5A40]"
              initial={{ width: 0 }}
              animate={{ width: `${(step / (steps.length - 1)) * 100}%` }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
            />
          </div>
        </div>
        <div className="hidden md:flex gap-4">
          {steps.map((s, i) => (
            <div 
              key={i}
              className={`w-2 h-2 rounded-full transition-all duration-300 ${i === step ? 'bg-[#5A5A40] w-6' : i < step ? 'bg-[#5A5A40]/40' : 'bg-gray-200'}`}
            />
          ))}
        </div>
      </header>

      <main className="pt-24 pb-32 px-6 max-w-3xl mx-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="bg-white rounded-[32px] p-8 md:p-12 shadow-sm border border-[#5A5A40]/5"
          >
            {/* Step Content */}
            {step === 0 && (
              <div className="space-y-6">
                <h1 className="text-4xl font-light leading-tight">We're here to help you stay safe.</h1>
                <p className="text-lg text-[#5A5A40]/80 leading-relaxed">
                  This questionnaire will help you fill out the legal forms needed to ask the court for protection. 
                  We'll use plain language and guide you through every step.
                </p>
                <div className="bg-[#5A5A40]/5 p-6 rounded-2xl border border-[#5A5A40]/10 flex gap-4">
                  <Info className="w-6 h-6 text-[#5A5A40] shrink-0" />
                  <p className="text-sm italic">
                    Note: The information you provide will be used to generate a PDF. 
                    Your addresses will be included in the court file and shared with the person you are filing against. 
                    If you are in immediate danger, please call 911.
                  </p>
                </div>
                <button 
                  onClick={nextStep}
                  className="w-full bg-[#5A5A40] text-white rounded-full py-4 text-lg font-medium hover:bg-[#4A4A30] transition-colors flex items-center justify-center gap-2"
                >
                  Start Questionnaire <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            )}

            {step === 1 && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-light mb-2">Court Information</h2>
                  <p className="text-[#5A5A40]/60">If you know which court you are filing in, please enter it here.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input label="Judicial District of" value={data.court.judicialDistrict} onChange={v => updateCourt("judicialDistrict", v)} />
                  <Input label="Court Location" value={data.court.courtLocation} onChange={v => updateCourt("courtLocation", v)} />
                  <Input label="Docket Number (if known)" value={data.court.docketNumber} onChange={v => updateCourt("docketNumber", v)} />
                </div>
                <div className="flex gap-4 pt-4">
                  <button onClick={prevStep} className="flex-1 border border-[#5A5A40]/20 rounded-full py-4 hover:bg-gray-50 transition-colors">Back</button>
                  <button onClick={nextStep} className="flex-[2] bg-[#5A5A40] text-white rounded-full py-4 hover:bg-[#4A4A30] transition-colors flex items-center justify-center gap-2">Next <ChevronRight className="w-5 h-5" /></button>
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-light mb-2">Tell us about yourself.</h2>
                  <p className="text-[#5A5A40]/60">This information is for the "Applicant" section of the form.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input label="First Name" value={data.applicant.firstName} onChange={v => updateApplicant("firstName", v)} />
                  <Input label="Last Name" value={data.applicant.lastName} onChange={v => updateApplicant("lastName", v)} />
                  <Input label="Middle Initial" value={data.applicant.middleInitial} onChange={v => updateApplicant("middleInitial", v)} />
                  <Input label="Date of Birth" type="date" value={data.applicant.dob} onChange={v => updateApplicant("dob", v)} />
                  <Input label="Sex (M/F)" value={data.applicant.sex} onChange={v => updateApplicant("sex", v)} />
                  <Input label="Race" value={data.applicant.race} onChange={v => updateApplicant("race", v)} />
                  <Input label="School Name" value={data.applicant.schoolName} onChange={v => updateApplicant("schoolName", v)} />
                  <Input label="School Town" value={data.applicant.schoolTown} onChange={v => updateApplicant("schoolTown", v)} />
                </div>
                <div className="space-y-6">
                  <h3 className="text-xl font-medium flex items-center gap-2"><Mail className="w-5 h-5" /> Mailing Address</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Input label="Street Address" className="md:col-span-2" value={data.applicant.mailingAddress} onChange={v => updateApplicant("mailingAddress", v)} />
                    <Input label="Town" value={data.applicant.mailingTown} onChange={v => updateApplicant("mailingTown", v)} />
                    <Input label="Zip Code" value={data.applicant.mailingZip} onChange={v => updateApplicant("mailingZip", v)} />
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-medium flex items-center gap-2"><Home className="w-5 h-5" /> Home Address</h3>
                    <div className="flex items-center gap-2">
                      <input 
                        type="checkbox" 
                        id="sameAsMailing"
                        checked={data.applicant.isHomeSameAsMailing}
                        onChange={(e) => updateApplicant("isHomeSameAsMailing", e.target.checked)}
                        className="w-4 h-4 accent-[#5A5A40]"
                      />
                      <label htmlFor="sameAsMailing" className="text-sm">Same as mailing</label>
                    </div>
                  </div>
                  {!data.applicant.isHomeSameAsMailing && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Input label="Street Address" className="md:col-span-2" value={data.applicant.homeAddress} onChange={v => updateApplicant("homeAddress", v)} />
                      <Input label="Town" value={data.applicant.homeTown} onChange={v => updateApplicant("homeTown", v)} />
                      <Input label="Zip Code" value={data.applicant.homeZip} onChange={v => updateApplicant("homeZip", v)} />
                    </div>
                  )}
                </div>
                <div className="flex gap-4 pt-4">
                  <button onClick={prevStep} className="flex-1 border border-[#5A5A40]/20 rounded-full py-4 hover:bg-gray-50 transition-colors">Back</button>
                  <button onClick={nextStep} className="flex-[2] bg-[#5A5A40] text-white rounded-full py-4 hover:bg-[#4A4A30] transition-colors flex items-center justify-center gap-2">Next <ChevronRight className="w-5 h-5" /></button>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-light mb-2">Who are you filing against?</h2>
                  <p className="text-[#5A5A40]/60">This person is called the "Respondent".</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Input label="First Name" value={data.respondent.firstName} onChange={v => updateRespondent("firstName", v)} />
                  <Input label="Last Name" value={data.respondent.lastName} onChange={v => updateRespondent("lastName", v)} />
                  <Input label="Date of Birth (if known)" type="date" value={data.respondent.dob} onChange={v => updateRespondent("dob", v)} />
                  <Input label="Phone Number" value={data.respondent.phone} onChange={v => updateRespondent("phone", v)} />
                  <Input label="Street Address" className="md:col-span-2" value={data.respondent.address} onChange={v => updateRespondent("address", v)} />
                  <Input label="Town" value={data.respondent.town} onChange={v => updateRespondent("town", v)} />
                  <Input label="Zip Code" value={data.respondent.zip} onChange={v => updateRespondent("zip", v)} />
                  <Input label="Other Identifiers (height, weight, age)" className="md:col-span-2" value={data.respondent.identifiers} onChange={v => updateRespondent("identifiers", v)} />
                </div>
                <div className="flex gap-4 pt-4">
                  <button onClick={prevStep} className="flex-1 border border-[#5A5A40]/20 rounded-full py-4 hover:bg-gray-50 transition-colors">Back</button>
                  <button onClick={nextStep} className="flex-[2] bg-[#5A5A40] text-white rounded-full py-4 hover:bg-[#4A4A30] transition-colors flex items-center justify-center gap-2">Next <ChevronRight className="w-5 h-5" /></button>
                </div>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-light mb-2">What is your relationship?</h2>
                  <p className="text-[#5A5A40]/60">Select all that apply to your situation.</p>
                </div>
                <div className="grid grid-cols-1 gap-3">
                  <ToggleItem label="We are married or in a civil union" active={data.relationship.isSpouse} onClick={() => toggleRelationship("isSpouse")} />
                  <ToggleItem label="We live together (or used to) as intimate partners" active={data.relationship.isCohabited} onClick={() => toggleRelationship("isCohabited")} />
                  <ToggleItem label="We have a child together" active={data.relationship.isParentOfChild} onClick={() => toggleRelationship("isParentOfChild")} />
                  <ToggleItem label="They are my parent" active={data.relationship.isMyParent} onClick={() => toggleRelationship("isMyParent")} />
                  <ToggleItem label="They are my child" active={data.relationship.isMyChild} onClick={() => toggleRelationship("isMyChild")} />
                  <ToggleItem label="We are related by blood or marriage" active={data.relationship.isRelatedByBlood} onClick={() => toggleRelationship("isRelatedByBlood")} />
                  <ToggleItem label="We live in the same house" active={data.relationship.isResideWith} onClick={() => toggleRelationship("isResideWith")} />
                  <ToggleItem label="We are dating (or were recently)" active={data.relationship.isDating} onClick={() => toggleRelationship("isDating")} />
                </div>
                <div className="flex gap-4 pt-4">
                  <button onClick={prevStep} className="flex-1 border border-[#5A5A40]/20 rounded-full py-4 hover:bg-gray-50 transition-colors">Back</button>
                  <button onClick={nextStep} className="flex-[2] bg-[#5A5A40] text-white rounded-full py-4 hover:bg-[#4A4A30] transition-colors flex items-center justify-center gap-2">Next <ChevronRight className="w-5 h-5" /></button>
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-light mb-2">Are there other court cases?</h2>
                  <p className="text-[#5A5A40]/60">We need to know about other orders or divorce/custody actions.</p>
                </div>
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                    <span>Is there another Protective or Restraining Order?</span>
                    <button 
                      onClick={() => updateOrders("hasOtherOrders", !data.orders.hasOtherOrders)}
                      className={`px-6 py-2 rounded-full transition-all ${data.orders.hasOtherOrders ? 'bg-[#5A5A40] text-white' : 'bg-white border border-gray-200'}`}
                    >
                      {data.orders.hasOtherOrders ? 'Yes' : 'No'}
                    </button>
                  </div>
                  {data.orders.hasOtherOrders && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 border border-[#5A5A40]/10 rounded-2xl">
                      <Input label="Docket Number" value={data.orders.otherOrderDocket} onChange={v => updateOrders("otherOrderDocket", v)} />
                      <Input label="Court Location" value={data.orders.otherOrderLocation} onChange={v => updateOrders("otherOrderLocation", v)} />
                    </div>
                  )}

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                    <span>Is there a divorce, custody, or visitation case?</span>
                    <button 
                      onClick={() => updateOrders("hasDissolution", !data.orders.hasDissolution)}
                      className={`px-6 py-2 rounded-full transition-all ${data.orders.hasDissolution ? 'bg-[#5A5A40] text-white' : 'bg-white border border-gray-200'}`}
                    >
                      {data.orders.hasDissolution ? 'Yes' : 'No'}
                    </button>
                  </div>
                  {data.orders.hasDissolution && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 border border-[#5A5A40]/10 rounded-2xl">
                      <Input label="Docket Number" value={data.orders.dissolutionDocket} onChange={v => updateOrders("dissolutionDocket", v)} />
                      <Input label="Court Location" value={data.orders.dissolutionLocation} onChange={v => updateOrders("dissolutionLocation", v)} />
                    </div>
                  )}
                </div>
                <div className="flex gap-4 pt-4">
                  <button onClick={prevStep} className="flex-1 border border-[#5A5A40]/20 rounded-full py-4 hover:bg-gray-50 transition-colors">Back</button>
                  <button onClick={nextStep} className="flex-[2] bg-[#5A5A40] text-white rounded-full py-4 hover:bg-[#4A4A30] transition-colors flex items-center justify-center gap-2">Next <ChevronRight className="w-5 h-5" /></button>
                </div>
              </div>
            )}

            {step === 6 && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-light mb-2">Safety & Weapons</h2>
                  <p className="text-[#5A5A40]/60">Does the other person have access to firearms?</p>
                </div>
                <div className="space-y-6">
                  <SelectGroup 
                    label="Do they have a permit to carry a pistol or revolver?" 
                    value={data.firearms.hasPistolPermit} 
                    onChange={v => updateFirearms("hasPistolPermit", v)} 
                  />
                  <SelectGroup 
                    label="Do they have an eligibility certificate for weapons?" 
                    value={data.firearms.hasEligibilityCert} 
                    onChange={v => updateFirearms("hasEligibilityCert", v)} 
                  />
                  <SelectGroup 
                    label="Do they possess one or more firearms?" 
                    value={data.firearms.possessesFirearms} 
                    onChange={v => updateFirearms("possessesFirearms", v)} 
                  />
                  <SelectGroup 
                    label="Do they possess ammunition?" 
                    value={data.firearms.possessesAmmunition} 
                    onChange={v => updateFirearms("possessesAmmunition", v)} 
                  />
                </div>
                <div className="flex gap-4 pt-4">
                  <button onClick={prevStep} className="flex-1 border border-[#5A5A40]/20 rounded-full py-4 hover:bg-gray-50 transition-colors">Back</button>
                  <button onClick={nextStep} className="flex-[2] bg-[#5A5A40] text-white rounded-full py-4 hover:bg-[#4A4A30] transition-colors flex items-center justify-center gap-2">Next <ChevronRight className="w-5 h-5" /></button>
                </div>
              </div>
            )}

            {step === 7 && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-light mb-2">What protection do you need?</h2>
                  <p className="text-[#5A5A40]/60">Select the orders you want the court to issue.</p>
                </div>
                <div className="grid grid-cols-1 gap-3">
                  <ToggleItem label="Stop them from hurting, threatening, or stalking me" active={data.requestedOrders.noAssault} onClick={() => toggleRequestedOrder("noAssault")} />
                  <ToggleItem label="Make them stay away from my home" active={data.requestedOrders.stayAway} onClick={() => toggleRequestedOrder("stayAway")} />
                  <ToggleItem label="Stop them from contacting me in any way" active={data.requestedOrders.noContact} onClick={() => toggleRequestedOrder("noContact")} />
                  <ToggleItem label="Make them stay at least 100 yards away from me" active={data.requestedOrders.stay100Yards} onClick={() => toggleRequestedOrder("stay100Yards")} />
                  <ToggleItem label="Protect my minor children" active={data.requestedOrders.protectChildren} onClick={() => toggleRequestedOrder("protectChildren")} />
                  <ToggleItem label="Protect my pets or animals" active={data.requestedOrders.protectAnimals} onClick={() => toggleRequestedOrder("protectAnimals")} />
                </div>
                
                <div className="p-6 bg-red-50 rounded-2xl border border-red-100 space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-medium text-red-900">Do you need immediate protection (Ex Parte)?</span>
                    <button 
                      onClick={() => setData(prev => ({ ...prev, isExParteRequested: !prev.isExParteRequested }))}
                      className={`px-6 py-2 rounded-full transition-all ${data.isExParteRequested ? 'bg-red-600 text-white' : 'bg-white border border-red-200 text-red-600'}`}
                    >
                      {data.isExParteRequested ? 'Yes' : 'No'}
                    </button>
                  </div>
                  <p className="text-sm text-red-800/80 italic">
                    If you check "Yes", the court can issue a temporary order immediately without a hearing.
                  </p>
                </div>

                <div className="flex gap-4 pt-4">
                  <button onClick={prevStep} className="flex-1 border border-[#5A5A40]/20 rounded-full py-4 hover:bg-gray-50 transition-colors">Back</button>
                  <button onClick={nextStep} className="flex-[2] bg-[#5A5A40] text-white rounded-full py-4 hover:bg-[#4A4A30] transition-colors flex items-center justify-center gap-2">Next <ChevronRight className="w-5 h-5" /></button>
                </div>
              </div>
            )}

            {step === 8 && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-light mb-2">Tell us about your children.</h2>
                  <p className="text-[#5A5A40]/60">This information is needed if you are requesting custody or protection for them.</p>
                </div>
                
                <div className="space-y-8">
                  <div className="space-y-4">
                    <h3 className="text-xl font-medium flex items-center gap-2 text-[#5A5A40]">
                      <Shield className="w-5 h-5" /> Children to be Protected
                    </h3>
                    <p className="text-sm text-[#5A5A40]/60">List the children you want the court to protect with this order.</p>
                    {data.children.toProtect.map((child, idx) => (
                      <div key={idx} className="p-6 border border-[#5A5A40]/10 rounded-2xl space-y-6 relative bg-white shadow-sm">
                        <button 
                          onClick={() => removeChild("toProtect", idx)}
                          className="absolute top-4 right-4 text-red-500 hover:text-red-700 text-sm font-medium"
                        >
                          Remove
                        </button>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <Input label="First Name" value={child.firstName} onChange={v => updateChildInfo("toProtect", idx, "firstName", v)} />
                          <Input label="Last Name" value={child.lastName} onChange={v => updateChildInfo("toProtect", idx, "lastName", v)} />
                          <Input label="Date of Birth" type="date" value={child.dob} onChange={v => updateChildInfo("toProtect", idx, "dob", v)} />
                          <Input label="Sex (M/F)" value={child.sex} onChange={v => updateChildInfo("toProtect", idx, "sex", v)} />
                        </div>
                      </div>
                    ))}
                    <button 
                      onClick={() => addChild("toProtect")}
                      className="w-full py-4 border-2 border-dashed border-[#5A5A40]/20 rounded-2xl text-[#5A5A40] hover:bg-[#5A5A40]/5 transition-all font-medium"
                    >
                      + Add a Child to Protect
                    </button>
                  </div>

                  <div className="space-y-4 pt-8 border-t border-gray-100">
                    <h3 className="text-xl font-medium flex items-center gap-2 text-[#5A5A40]">
                      <Users className="w-5 h-5" /> Custody & Visitation
                    </h3>
                    <p className="text-sm text-[#5A5A40]/60">List the children for whom you are requesting custody or visitation orders.</p>
                    {data.children.forCustody.map((child, idx) => (
                      <div key={idx} className="p-6 border border-[#5A5A40]/10 rounded-2xl space-y-6 relative bg-white shadow-sm">
                        <button 
                          onClick={() => removeChild("forCustody", idx)}
                          className="absolute top-4 right-4 text-red-500 hover:text-red-700 text-sm font-medium"
                        >
                          Remove
                        </button>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <Input label="First Name" value={child.firstName} onChange={v => updateChildInfo("forCustody", idx, "firstName", v)} />
                          <Input label="Last Name" value={child.lastName} onChange={v => updateChildInfo("forCustody", idx, "lastName", v)} />
                          <Input label="Date of Birth" type="date" value={child.dob} onChange={v => updateChildInfo("forCustody", idx, "dob", v)} />
                          <Input label="Sex (M/F)" value={child.sex} onChange={v => updateChildInfo("forCustody", idx, "sex", v)} />
                          <Input label="School Name" value={child.schoolName || ""} onChange={v => updateChildInfo("forCustody", idx, "schoolName", v)} />
                          <Input label="School Town" value={child.schoolTown || ""} onChange={v => updateChildInfo("forCustody", idx, "schoolTown", v)} />
                        </div>
                      </div>
                    ))}
                    <button 
                      onClick={() => addChild("forCustody")}
                      className="w-full py-4 border-2 border-dashed border-[#5A5A40]/20 rounded-2xl text-[#5A5A40] hover:bg-[#5A5A40]/5 transition-all font-medium"
                    >
                      + Add a Child for Custody
                    </button>
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button onClick={prevStep} className="flex-1 border border-[#5A5A40]/20 rounded-full py-4 hover:bg-gray-50 transition-colors">Back</button>
                  <button onClick={nextStep} className="flex-[2] bg-[#5A5A40] text-white rounded-full py-4 hover:bg-[#4A4A30] transition-colors flex items-center justify-center gap-2">Next <ChevronRight className="w-5 h-5" /></button>
                </div>
              </div>
            )}

            {step === 9 && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-light mb-2">Tell us what happened.</h2>
                  <p className="text-[#5A5A40]/60">Describe each incident clearly. We'll help you organize your story for the court.</p>
                </div>
                <div className="space-y-12">
                  {data.affidavit.incidents.map((incident, idx) => (
                    <div key={idx} className="p-6 border border-[#5A5A40]/10 rounded-2xl space-y-6 relative">
                      {data.affidavit.incidents.length > 1 && (
                        <button 
                          onClick={() => removeIncident(idx)}
                          className="absolute top-4 right-4 text-red-500 hover:text-red-700 text-sm font-medium"
                        >
                          Remove
                        </button>
                      )}
                      <h3 className="text-lg font-medium text-[#5A5A40]">Incident #{idx + 1}</h3>
                      <div className="grid grid-cols-1 gap-6">
                        <div className="space-y-2">
                          <label className="text-xs uppercase tracking-wider font-bold text-[#5A5A40]/60">What happened?</label>
                          <textarea 
                            className="w-full h-32 p-4 rounded-xl border border-gray-200 focus:border-[#5A5A40] focus:ring-1 focus:ring-[#5A5A40] outline-none transition-all resize-none font-sans"
                            placeholder="Describe the physical pain, injury, stalking, or threats..."
                            value={incident.what}
                            onChange={e => updateIncident(idx, "what", e.target.value)}
                          />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          <Input label="When did it happen?" value={incident.when} onChange={v => updateIncident(idx, "when", v)} />
                          <Input label="Where did it happen?" value={incident.where} onChange={v => updateIncident(idx, "where", v)} />
                        </div>
                        <Input label="Who else was there?" value={incident.who} onChange={v => updateIncident(idx, "who", v)} />
                      </div>
                    </div>
                  ))}
                  <button 
                    onClick={addIncident}
                    className="w-full py-4 border-2 border-dashed border-[#5A5A40]/20 rounded-2xl text-[#5A5A40] hover:bg-[#5A5A40]/5 transition-all font-medium"
                  >
                    + Add Another Incident
                  </button>

                  <div className="space-y-4 pt-6 border-t border-gray-100">
                    <div className="flex items-center justify-between p-4 bg-gray-50 rounded-2xl">
                      <span>Was an arrest made related to these incidents?</span>
                      <button 
                        onClick={() => updateAffidavitArrest(!data.affidavit.hasArrest, data.affidavit.arrestDetails)}
                        className={`px-6 py-2 rounded-full transition-all ${data.affidavit.hasArrest ? 'bg-[#5A5A40] text-white' : 'bg-white border border-gray-200'}`}
                      >
                        {data.affidavit.hasArrest ? 'Yes' : 'No'}
                      </button>
                    </div>
                    {data.affidavit.hasArrest && (
                      <Input label="Please provide details about the arrest" value={data.affidavit.arrestDetails} onChange={v => updateAffidavitArrest(true, v)} />
                    )}
                  </div>
                </div>
                <div className="flex gap-4 pt-4">
                  <button onClick={prevStep} className="flex-1 border border-[#5A5A40]/20 rounded-full py-4 hover:bg-gray-50 transition-colors">Back</button>
                  <button onClick={nextStep} className="flex-[2] bg-[#5A5A40] text-white rounded-full py-4 hover:bg-[#4A4A30] transition-colors flex items-center justify-center gap-2">Review <ChevronRight className="w-5 h-5" /></button>
                </div>
              </div>
            )}

            {step === 10 && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-3xl font-light mb-2">Review & Download</h2>
                  <p className="text-[#5A5A40]/60">Check your information before generating the PDF.</p>
                </div>
                <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                  <ReviewSection title="Court" items={[
                    { label: "District", value: data.court.judicialDistrict },
                    { label: "Location", value: data.court.courtLocation }
                  ]} />
                  <ReviewSection title="Applicant" items={[
                    { label: "Name", value: `${data.applicant.firstName} ${data.applicant.lastName}` },
                    { label: "DOB", value: data.applicant.dob },
                    { label: "Mailing", value: data.applicant.mailingAddress }
                  ]} />
                  <ReviewSection title="Respondent" items={[
                    { label: "Name", value: `${data.respondent.firstName} ${data.respondent.lastName}` },
                    { label: "Address", value: data.respondent.address }
                  ]} />
                  <ReviewSection title="Children" items={[
                    { label: "To Protect", value: `${data.children.toProtect.length} children` },
                    { label: "For Custody", value: `${data.children.forCustody.length} children` }
                  ]} />
                  <ReviewSection title="Your Story" items={
                    data.affidavit.incidents.map((inc, i) => ({ label: `Incident #${i+1}`, value: `${inc.what.substring(0, 30)}...` }))
                  } />
                </div>
                <div className="flex gap-4 pt-4">
                  <button onClick={prevStep} className="flex-1 border border-[#5A5A40]/20 rounded-full py-4 hover:bg-gray-50 transition-colors">Back</button>
                  <button 
                    onClick={handleDownload}
                    disabled={isGenerating}
                    className="flex-[2] bg-[#5A5A40] text-white rounded-full py-4 hover:bg-[#4A4A30] transition-colors flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    {isGenerating ? "Generating..." : "Download PDF"} <Download className="w-5 h-5" />
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer Progress */}
      <footer className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-6 flex justify-center">
        <div className="flex gap-2">
          {steps.map((s, i) => (
            <div 
              key={i}
              className={`flex flex-col items-center gap-1 transition-all duration-500 ${i === step ? 'opacity-100 scale-110' : 'opacity-30 scale-90'}`}
            >
              <div className={`p-2 rounded-full ${i === step ? 'bg-[#5A5A40] text-white' : 'bg-gray-100'}`}>
                {s.icon}
              </div>
              <span className="text-[10px] uppercase tracking-widest font-bold">{s.title}</span>
            </div>
          ))}
        </div>
      </footer>
    </div>
  );
}

function Input({ label, type = "text", value, onChange, className = "" }: { label: string, type?: string, value: string, onChange: (v: string) => void, className?: string }) {
  return (
    <div className={`space-y-1.5 ${className}`}>
      <label className="text-xs uppercase tracking-wider font-bold text-[#5A5A40]/60 ml-1">{label}</label>
      <input 
        type={type}
        value={value}
        onChange={e => onChange(e.target.value)}
        className="w-full px-5 py-3.5 rounded-2xl border border-gray-200 focus:border-[#5A5A40] focus:ring-1 focus:ring-[#5A5A40] outline-none transition-all font-sans"
      />
    </div>
  );
}

function ToggleItem({ label, active, onClick }: { label: string, active: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`w-full p-5 rounded-2xl border text-left transition-all flex items-center justify-between group ${active ? 'bg-[#5A5A40] border-[#5A5A40] text-white' : 'bg-white border-gray-200 hover:border-[#5A5A40]/40'}`}
    >
      <span className="font-medium">{label}</span>
      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${active ? 'bg-white border-white text-[#5A5A40]' : 'border-gray-200 group-hover:border-[#5A5A40]/40'}`}>
        {active && <CheckCircle className="w-4 h-4" />}
      </div>
    </button>
  );
}

function SelectGroup({ label, value, onChange }: { label: string, value: string, onChange: (v: string) => void }) {
  const options = ["Yes", "No", "Unknown"];
  return (
    <div className="space-y-3">
      <p className="font-medium">{label}</p>
      <div className="flex gap-2">
        {options.map(opt => (
          <button 
            key={opt}
            onClick={() => onChange(opt)}
            className={`flex-1 py-3 rounded-xl border transition-all ${value === opt ? 'bg-[#5A5A40] text-white border-[#5A5A40]' : 'bg-white border-gray-200 hover:bg-gray-50'}`}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

function ReviewSection({ title, items }: { title: string, items: { label: string, value: string }[] }) {
  return (
    <div className="p-6 bg-gray-50 rounded-2xl space-y-3">
      <h4 className="font-bold text-[#5A5A40] uppercase tracking-widest text-xs">{title}</h4>
      <div className="space-y-2">
        {items.map((item, i) => (
          <div key={i} className="flex justify-between text-sm">
            <span className="text-gray-500">{item.label}</span>
            <span className="font-medium">{item.value || "Not provided"}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
