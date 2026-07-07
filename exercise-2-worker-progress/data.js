/**
 * Sample datasets for the Worker Progress Report.
 *
 * Every "Select one" group is modelled as { selected: <key>, ...extra fields }.
 * The renderer reads `selected` to decide which checkbox is ticked and which
 * follow-up field (a date, a name, free text) actually needs to be shown --
 * exactly like the real form, where filling in "Other:" only makes sense if
 * "Other" was chosen.
 */

const DATASETS = {
  sampleOriginal: {
    label: "Original (matches sample PDF)",
    meta: {
      claimNo: "20042047",
      workerName: "Madeleine Willson",
      workerAppId: "712041",
      submitted: "March 19, 2024 19:21",
    },
    returnToWork: { selected: "returnedOn", returnedDate: "March 15, 2024" },
    workDuty: { selected: "modReducedHours", otherText: "" },
    returnGoing: "Terrible. Testing Testing",
    expectedReturnDate: "",
    concerns: "",
    lastContact: { name: "", date: "" },
    recovery: { selected: "recovered", comments: "" },
    painScale: null,
    medicalTreatment: { selected: null, providerType: "" },
    lastTreatment: { date: "", providerName: "" },
    nextTreatment: { date: "", providerName: "" },
    chiroFrequency: "",
    medication: { selected: null, name: "" },
    homeExercise: { selected: null, list: "" },
    otherInfo: "No info Testing Testing",
    certify: true,
    privacyAccepted: true,
  },

  sampleActiveTreatment: {
    label: "Active treatment (all fields populated)",
    meta: {
      claimNo: "20055310",
      workerName: "Diego Fernandez",
      workerAppId: "601288",
      submitted: "July 4, 2026 11:47",
    },
    returnToWork: { selected: "notReturned", returnedDate: "" },
    workDuty: { selected: "other", otherText: "Working from home, half days" },
    returnGoing: "Slow but steady progress with physiotherapy.",
    expectedReturnDate: "August 1, 2026",
    concerns: "Concerned about lifting restrictions on the factory floor and whether modified duties will be available.",
    lastContact: { name: "Sam Okafor (Supervisor)", date: "July 1, 2026" },
    recovery: { selected: "notRecovered", comments: "Still experiencing lower back stiffness in the mornings, improving week over week." },
    painScale: 4,
    medicalTreatment: { selected: "continuing", providerType: "Physiotherapist" },
    lastTreatment: { date: "June 30, 2026", providerName: "Dr. Whitfield" },
    nextTreatment: { date: "July 10, 2026", providerName: "Dr. Whitfield" },
    chiroFrequency: "Twice a week",
    medication: { selected: "taking", name: "Naproxen 250mg" },
    homeExercise: { selected: "doing", list: "Pelvic tilts, cat-cow stretches, 20-minute daily walk" },
    otherInfo: "Requesting an ergonomic chair assessment for the home workstation.",
    certify: true,
    privacyAccepted: true,
  },

  sampleMinimal: {
    label: "Minimal (no time missed, nothing else filled)",
    meta: {
      claimNo: "20061125",
      workerName: "Aiko Tanaka",
      workerAppId: "552091",
      submitted: "June 15, 2026 08:30",
    },
    returnToWork: { selected: "notMissed", returnedDate: "" },
    workDuty: { selected: null, otherText: "" },
    returnGoing: "",
    expectedReturnDate: "",
    concerns: "",
    lastContact: { name: "", date: "" },
    recovery: { selected: "recovered", comments: "" },
    painScale: 1,
    medicalTreatment: { selected: "notContinuing", providerType: "" },
    lastTreatment: { date: "", providerName: "" },
    nextTreatment: { date: "", providerName: "" },
    chiroFrequency: "",
    medication: { selected: "notTaking", name: "" },
    homeExercise: { selected: "notDoing", list: "" },
    otherInfo: "",
    certify: true,
    privacyAccepted: true,
  },
};
