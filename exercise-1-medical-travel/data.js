/**
 * Sample datasets for the Medical & Travel Expense Request form.
 *
 * Each dataset represents a different "shape" of real-world data so we can
 * demonstrate that the page is fully data-driven:
 *   - sampleOriginal : mirrors the reference PDF exactly (1 row per table)
 *   - sampleHeavy    : several rows per table + extra tables -> forces the
 *                      document to flow onto a 3rd page (pagination proof)
 *   - sampleMinimal  : only one section has data -> the rest must disappear
 *                      entirely (empty-state proof)
 *
 * Any table section whose `rows` array is empty is hidden by the renderer,
 * along with its heading -- a real claim rarely uses every category.
 */

const DATASETS = {
  sampleOriginal: {
    label: "Original (1 row per table)",
    meta: {
      claimNo: "20042047",
      workerName: "Madeleine Willson",
      workerAppId: "712041",
      submitted: "March 28, 2024 20:43",
    },
    sections: {
      prescriptionDrugs: {
        title: "Prescription Drugs",
        columns: ["Drug Name", "Prescription Date", "Date Purchased", "Healthcare Provider Name", "Paid Amount"],
        rows: [
          ["Naproxen", "February 28, 2024", "February 29, 2024", "Dr. Best", "$20.00"],
        ],
      },
      otcDrugs: {
        title: "Over-the-Counter Drugs",
        columns: ["Drug Name", "Date Purchased", "Paid Amount", "Seller's Name", "Reason for Purchasing"],
        rows: [
          ["Advil", "March 28, 2024", "$8.00", "Shoppers Drug Mart", "Pain"],
        ],
      },
      supplies: {
        title: "Bandages, Braces or Other Medical Supplies",
        columns: ["Item Purchased", "Date Purchased", "Was this Prescribed?", "Healthcare Provider Name", "Paid Amount", "Seller's Name"],
        rows: [
          ["Tensor", "February 28, 2024", "Yes", "Dr. Best", "$10.00", "Shoppers DrugMart"],
        ],
      },
      parking: {
        title: "Parking for Medical Appointments",
        columns: ["Address of Healthcare Provider/Medical Facility", "Date", "Paid Amount", "Meter Used?", "Meter Number"],
        rows: [
          ["333 St Mary Ave, Winnipeg MB R3C4A5, Canada", "March 28, 2024", "$10.00", "Yes", "12245"],
        ],
      },
      mileage: {
        title: "Mileage to Medical Appointments",
        note: "The WCB will generally reimburse only those transportation costs which are in excess of costs that would be incurred by the worker while travelling to and from work.",
        columns: ["Appointment Date", "Address of Healthcare Provider/Medical Facility", "Address of Workplace", "Number of km (Round Trip)"],
        rows: [
          ["March 28, 2024", "HSC, 820 Sherbrook St, Winnipeg MB R3A 1R9, Canada", "WCB, 333 Broadway, Winnipeg MB R3C 4W3, Canada", "20 km"],
        ],
      },
      busTaxi: {
        title: "Bus or Taxi Fare for Medical Appointments",
        starred: true,
        note: "Pre-approval is required from your WCB representative to claim taxi fare(s).",
        columns: ["Appointment Date", "Address of Starting Point", "Address of Healthcare Provider/Medical Facility", "Bus or Taxi (indicate one)", "Total Fare Paid"],
        rows: [
          ["March 28, 2024", "", "HSC Winnipeg Women's Hospital, 665 William Ave, Winnipeg MB R3E 0Z2, Canada", "Bus", "$3.00"],
          ["March 27, 2024", "25 Furby St, Winnipeg MB R3C2A2, Canada", "440 Edmonton St, Winnipeg MB R3B 2M4, Canada", "Taxi", "$15.00"],
        ],
      },
    },
    privacyAccepted: true,
  },

  sampleHeavy: {
    label: "Heavy (many rows -> multi-page)",
    meta: {
      claimNo: "20099981",
      workerName: "Arjun Deshpande",
      workerAppId: "845112",
      submitted: "July 2, 2026 14:12",
    },
    sections: {
      prescriptionDrugs: {
        title: "Prescription Drugs",
        columns: ["Drug Name", "Prescription Date", "Date Purchased", "Healthcare Provider Name", "Paid Amount"],
        rows: [
          ["Naproxen", "Jan 3, 2026", "Jan 4, 2026", "Dr. Best", "$20.00"],
          ["Tylenol 3", "Jan 10, 2026", "Jan 10, 2026", "Dr. Best", "$32.50"],
          ["Cyclobenzaprine", "Feb 1, 2026", "Feb 2, 2026", "Dr. Chan", "$18.75"],
          ["Gabapentin", "Feb 15, 2026", "Feb 16, 2026", "Dr. Chan", "$44.00"],
        ],
      },
      otcDrugs: {
        title: "Over-the-Counter Drugs",
        columns: ["Drug Name", "Date Purchased", "Paid Amount", "Seller's Name", "Reason for Purchasing"],
        rows: [
          ["Advil", "Jan 5, 2026", "$8.00", "Shoppers Drug Mart", "Pain"],
          ["Robaxacet", "Jan 20, 2026", "$12.50", "Shoppers Drug Mart", "Muscle spasm"],
          ["Icy Hot", "Feb 3, 2026", "$9.99", "Walmart", "Topical relief"],
        ],
      },
      supplies: {
        title: "Bandages, Braces or Other Medical Supplies",
        columns: ["Item Purchased", "Date Purchased", "Was this Prescribed?", "Healthcare Provider Name", "Paid Amount", "Seller's Name"],
        rows: [
          ["Tensor Bandage", "Jan 4, 2026", "Yes", "Dr. Best", "$10.00", "Shoppers DrugMart"],
          ["Wrist Brace", "Feb 2, 2026", "Yes", "Dr. Chan", "$28.00", "Walgreens"],
          ["Ice Pack", "Feb 16, 2026", "No", "", "$15.00", "Canadian Tire"],
        ],
      },
      parking: {
        title: "Parking for Medical Appointments",
        columns: ["Address of Healthcare Provider/Medical Facility", "Date", "Paid Amount", "Meter Used?", "Meter Number"],
        rows: [
          ["333 St Mary Ave, Winnipeg MB R3C4A5, Canada", "Jan 4, 2026", "$10.00", "Yes", "12245"],
          ["820 Sherbrook St, Winnipeg MB R3A 1R9, Canada", "Feb 2, 2026", "$6.00", "Yes", "88213"],
          ["440 Edmonton St, Winnipeg MB R3B 2M4, Canada", "Feb 16, 2026", "$0.00", "No", "-"],
        ],
      },
      mileage: {
        title: "Mileage to Medical Appointments",
        note: "The WCB will generally reimburse only those transportation costs which are in excess of costs that would be incurred by the worker while travelling to and from work.",
        columns: ["Appointment Date", "Address of Healthcare Provider/Medical Facility", "Address of Workplace", "Number of km (Round Trip)"],
        rows: [
          ["Jan 4, 2026", "HSC, 820 Sherbrook St, Winnipeg MB R3A 1R9, Canada", "WCB, 333 Broadway, Winnipeg MB R3C 4W3, Canada", "20 km"],
          ["Feb 2, 2026", "HSC, 820 Sherbrook St, Winnipeg MB R3A 1R9, Canada", "WCB, 333 Broadway, Winnipeg MB R3C 4W3, Canada", "20 km"],
          ["Feb 16, 2026", "440 Edmonton St, Winnipeg MB R3B 2M4, Canada", "WCB, 333 Broadway, Winnipeg MB R3C 4W3, Canada", "14 km"],
        ],
      },
      busTaxi: {
        title: "Bus or Taxi Fare for Medical Appointments",
        starred: true,
        note: "Pre-approval is required from your WCB representative to claim taxi fare(s).",
        columns: ["Appointment Date", "Address of Starting Point", "Address of Healthcare Provider/Medical Facility", "Bus or Taxi (indicate one)", "Total Fare Paid"],
        rows: [
          ["Jan 4, 2026", "", "HSC Winnipeg Women's Hospital, 665 William Ave, Winnipeg MB R3E 0Z2, Canada", "Bus", "$3.00"],
          ["Jan 20, 2026", "25 Furby St, Winnipeg MB R3C2A2, Canada", "440 Edmonton St, Winnipeg MB R3B 2M4, Canada", "Taxi", "$15.00"],
          ["Feb 2, 2026", "", "820 Sherbrook St, Winnipeg MB R3A 1R9, Canada", "Bus", "$3.00"],
          ["Feb 16, 2026", "25 Furby St, Winnipeg MB R3C2A2, Canada", "440 Edmonton St, Winnipeg MB R3B 2M4, Canada", "Taxi", "$18.00"],
        ],
      },
    },
    privacyAccepted: true,
  },

  sampleMinimal: {
    label: "Minimal (1 section only)",
    meta: {
      claimNo: "20011002",
      workerName: "Priya Nair",
      workerAppId: "203944",
      submitted: "June 30, 2026 09:05",
    },
    sections: {
      prescriptionDrugs: { title: "Prescription Drugs", columns: ["Drug Name", "Prescription Date", "Date Purchased", "Healthcare Provider Name", "Paid Amount"], rows: [] },
      otcDrugs: { title: "Over-the-Counter Drugs", columns: ["Drug Name", "Date Purchased", "Paid Amount", "Seller's Name", "Reason for Purchasing"], rows: [] },
      supplies: { title: "Bandages, Braces or Other Medical Supplies", columns: ["Item Purchased", "Date Purchased", "Was this Prescribed?", "Healthcare Provider Name", "Paid Amount", "Seller's Name"], rows: [] },
      parking: {
        title: "Parking for Medical Appointments",
        columns: ["Address of Healthcare Provider/Medical Facility", "Date", "Paid Amount", "Meter Used?", "Meter Number"],
        rows: [
          ["333 St Mary Ave, Winnipeg MB R3C4A5, Canada", "June 29, 2026", "$5.00", "Yes", "77120"],
        ],
      },
      mileage: { title: "Mileage to Medical Appointments", note: "The WCB will generally reimburse only those transportation costs which are in excess of costs that would be incurred by the worker while travelling to and from work.", columns: ["Appointment Date", "Address of Healthcare Provider/Medical Facility", "Address of Workplace", "Number of km (Round Trip)"], rows: [] },
      busTaxi: { title: "Bus or Taxi Fare for Medical Appointments", starred: true, note: "Pre-approval is required from your WCB representative to claim taxi fare(s).", columns: ["Appointment Date", "Address of Starting Point", "Address of Healthcare Provider/Medical Facility", "Bus or Taxi (indicate one)", "Total Fare Paid"], rows: [] },
    },
    privacyAccepted: true,
  },
};
