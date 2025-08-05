const cds = require("@sap/cds");
const proxy = require("@sap/cds-odata-v2-adapter-proxy");
const cors = require("cors");

cds.on("bootstrap", (app) => {
  // Enable CORS with specific origin or all origins (*)
   app.use(cors());
 

  app.use(proxy()); 
});

module.exports = cds.server;
