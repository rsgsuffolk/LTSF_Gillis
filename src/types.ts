export type FormData = {
  court: {
    judicialDistrict: string;
    courtLocation: string;
    docketNumber: string;
  };
  applicant: {
    firstName: string;
    lastName: string;
    middleInitial: string;
    dob: string;
    sex: string;
    race: string;
    mailingAddress: string;
    mailingTown: string;
    mailingState: string;
    mailingZip: string;
    homeAddress: string;
    homeTown: string;
    homeState: string;
    homeZip: string;
    isHomeSameAsMailing: boolean;
    workAddress: string;
    workTown: string;
    workState: string;
    workZip: string;
    schoolName: string;
    schoolAddress: string;
    schoolTown: string;
    schoolState: string;
    schoolZip: string;
    schoolFax: string;
  };
  respondent: {
    firstName: string;
    lastName: string;
    middleInitial: string;
    dob: string;
    sex: string;
    race: string;
    address: string;
    town: string;
    state: string;
    zip: string;
    phone: string;
    identifiers: string;
  };
  relationship: {
    isSpouse: boolean;
    isParentOfCommonChildLivingTogether: boolean;
    isCohabited: boolean;
    isRelatedByBlood: boolean;
    isParentOfChild: boolean;
    isResideWith: boolean;
    isMyParent: boolean;
    isCaretaker: boolean;
    isMyChild: boolean;
    isDating: boolean;
  };
  orders: {
    hasOtherOrders: boolean;
    otherOrderDocket: string;
    otherOrderLocation: string;
    hasDissolution: boolean;
    dissolutionDocket: string;
    dissolutionLocation: string;
  };
  firearms: {
    hasPistolPermit: string;
    hasEligibilityCert: string;
    possessesFirearms: string;
    possessesAmmunition: string;
  };
  requestedOrders: {
    noAssault: boolean;
    stayAway: boolean;
    noContact: boolean;
    returnToHome: boolean;
    permitReturnToRetrieve: boolean;
    stay100Yards: boolean;
    protectChildren: boolean;
    protectAnimals: boolean;
    furtherOrders: string;
  };
  children: {
    toProtect: Array<{ firstName: string; lastName: string; dob: string; sex: string }>;
    forCustody: Array<{ firstName: string; lastName: string; dob: string; sex: string }>;
    visitationDetails: string;
    noVisitation: boolean;
    schoolName: string;
    schoolAddress: string;
    schoolTown: string;
    schoolState: string;
    schoolZip: string;
    schoolFax: string;
  };
  affidavit: {
    incidents: Array<{ what: string; when: string; where: string; who: string }>;
    hasArrest: boolean;
    arrestDetails: string;
  };
  isExParteRequested: boolean;
};
