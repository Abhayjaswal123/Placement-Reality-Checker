import Company from "../models/company.model.js";

export const DEFAULT_COMPANY_NAMES = [
  "TCS",
  "Infosys",
  "Wipro",
  "HCL",
  "Accenture",
  "Amazon",
  "Microsoft",
  "Google",
  "Flipkart",
  "Deloitte",
  "Cognizant",
  "Capgemini",
];

const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/** Hide seeded/default companies from the public companies list */
export const unlistDefaultCompanies = async () => {
  let updated = 0;
  for (const name of DEFAULT_COMPANY_NAMES) {
    const result = await Company.updateMany(
      { name: { $regex: new RegExp(`^${escapeRegex(name)}$`, "i") } },
      { $set: { isListed: false } }
    );
    updated += result.modifiedCount;
  }
  return updated;
};
