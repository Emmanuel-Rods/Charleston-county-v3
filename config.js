const base = "https://eplweb.charlestoncounty.gov/energov_prod"; // No trailing slash

const dateOffset = 1; // 1 = yesterday

// statuses that need to pulled using daily.js
const requiredStatuses = ["ACTIVE"];

// permit types
const requiredSecondaryData = [
  "Multi-Family Building Permit",
  "New Residential Home Permit",
  "New Commercial Permit",
  "Addition Residential Permit",
];

//status that need be updated
const updateStatuses = ["ACTIVE"];

// exports
module.exports = {
  base,
  dateOffset,
  requiredStatuses,
  requiredSecondaryData,
  updateStatuses,
};
