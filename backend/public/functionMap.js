import approvalSection from "./approvalSection.js";
import index from "./index.js";
import scopeOfSupply from "./scopeOfSupply.js";
import scopeOfSupplyAndPrice from "./scopeOfSupplyAndPrice.js";
import constructionDetails from "./constructionDetails.js";
import delivery from "./delivery.js";
import projectDocumentation from "./projectDocumentation.js";
import materialOfConstruction from "./materialOfConstruction.js";
import termsAndConditions from "./termsAndConditions.js";

// import file3 from "./file3.js";
// import file4 from "./file4.js";

const functionMap = {
  "public/index.js": index,
  "public/approvalSection.js": approvalSection,
  "public/scopeOfSupply.js": scopeOfSupply,
  "public/constructionDetails.js": constructionDetails,
  "public/materialOfConstruction.js": materialOfConstruction,
  "public/projectDocumentation.js": projectDocumentation,
  "public/termsAndConditions.js": termsAndConditions,
  "public/scopeOfSupplyAndPrice.js": scopeOfSupplyAndPrice,
  "public/delivery.js": delivery,
};
export default functionMap;