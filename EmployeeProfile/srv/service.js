require("dotenv").config();
const Buffer = require("buffer").Buffer;
const { executeHttpRequest } = require("@sap-cloud-sdk/http-client");
const { getService } = require("./src/util/serviceOperation");

const axios = require("axios");
const cds = require("@sap/cds"); // Importing the cds module.

const { getDetails } = require("./src/details");


module.exports = cds.service.impl(async (srv) => {
  // Getting the entities from the services.
  const {
    User,
    Position,
    PerPerson,
    PerPersonal,
    InsideWorkExperience,
    OutsideWorkExperience,
    Photo,
    EventReasonNav,
    SimpleEmpJob,
    EmpJob,
    Background_Education,
    EducationalQualification,
    Education,
    PicklistLabel,
    PickListValueV2,
    PicklistOption,
    TrainingNew,
    Training,
    PerformanceEvaluation,
    PerformanceEvaluationRating,
    PerformanceEvaluationNew,
    Phone,
    Email,
    NineBoxRating,
    Dependents,
    AssessmentRating,
    EmpEmployment,
    cust_Language_Skill_Parent,
    cust_languages,
    cust_capabilityrate,
    cust_tocust_Eng_Lang_Result
  } = srv.entities;

  

  srv.on("READ", User, getDetails);
  srv.on("READ", Position, getDetails);
  srv.on("READ", PerPerson, getDetails);
  srv.on("READ", PerPersonal, getDetails);
  srv.on("READ", InsideWorkExperience, getDetails);
  srv.on("READ", OutsideWorkExperience, getDetails);
  srv.on("READ", Photo, getDetails);
  srv.on("READ", EventReasonNav, getDetails);
  srv.on("READ", SimpleEmpJob, getDetails);
  // srv.on("READ", FOPayGrade, getDetails);
  srv.on("READ", Background_Education, getDetails);
  srv.on("READ", EducationalQualification, getDetails);
  srv.on("READ", Education, getDetails);
  srv.on("READ", PicklistLabel, getDetails);
  srv.on("READ", PickListValueV2, getDetails);
  srv.on("READ", PicklistOption, getDetails);
  srv.on("READ", TrainingNew, getDetails);
  srv.on("READ", Training, getDetails);
  srv.on("READ", PerformanceEvaluation, getDetails);
  srv.on("READ", PerformanceEvaluationRating, getDetails);
  srv.on("READ", PerformanceEvaluationNew, getDetails);
  srv.on("READ", Phone, getDetails);
  srv.on("READ", Email, getDetails);
  srv.on("READ", NineBoxRating, getDetails);
  srv.on("READ", Dependents, getDetails);


  srv.on("READ", User, getDetails);
  srv.on("READ", Position, getDetails);
  srv.on("READ", PerPerson, getDetails);
  srv.on("READ", PerPersonal, getDetails);
  srv.on("READ", InsideWorkExperience, getDetails);
  srv.on("READ", OutsideWorkExperience, getDetails);
  srv.on("READ", Photo, getDetails);
  srv.on("READ", EventReasonNav, getDetails);
  srv.on("READ", SimpleEmpJob, getDetails);
  // srv.on("READ", FOPayGrade, getDetails);
  srv.on("READ", Background_Education, getDetails);
  srv.on("READ", EducationalQualification, getDetails);
  srv.on("READ", Education, getDetails);
  srv.on("READ", PicklistLabel, getDetails);
  srv.on("READ", PickListValueV2, getDetails);
  srv.on("READ", PicklistOption, getDetails);
  srv.on("READ", TrainingNew, getDetails);
  srv.on("READ", Training, getDetails);
  srv.on("READ", PerformanceEvaluation, getDetails);
  srv.on("READ", PerformanceEvaluationRating, getDetails);
  srv.on("READ", PerformanceEvaluationNew, getDetails);
  srv.on("READ", Phone, getDetails);
  srv.on("READ", Email, getDetails);
  srv.on("READ", NineBoxRating, getDetails);
  srv.on("READ", Dependents, getDetails);
  srv.on("READ", AssessmentRating, getDetails);
  srv.on("READ", EmpEmployment, getDetails);
  srv.on("READ", cust_Language_Skill_Parent, getDetails);
  srv.on("READ", cust_languages, getDetails);
  srv.on("READ", cust_capabilityrate, getDetails);
  srv.on("READ", cust_tocust_Eng_Lang_Result, getDetails);
  
  srv.on("READ", EmpJob, async (req) => {
    

    // Extract the userId from the request query
    const filterObject = req.req.query;
    const userIdString = filterObject["$filter"];
    const match = userIdString.match(/userId eq '([^']+)'/);
    let userId;

    if (match && match[1]) {
      userId = match[1];
      console.log("userId inside id==>", userId);
    }

    console.log("Received userId:", userId);

    try {
      // Get the configured service (sf_api_service in production)
      const sfService = await getService("sf_api_service");

      // Construct the OData query
      const odataQuery = `EmpJob?$filter=userId eq '${userId}' and (eventReason eq 'PROM01' or eventReason eq 'PROM02' or eventReason eq 'PROM03' or eventReason eq 'PROM04' or eventReason eq 'PROM05' or eventReason eq 'PROM06' or eventReason eq 'TRAS01' or eventReason eq 'TRAS02' or eventReason eq 'TRAS03' or eventReason eq 'TRAS04' or eventReason eq 'TRAS05' or eventReason eq 'TRAS06' or eventReason eq 'TRAS09' or eventReason eq 'TRAS10' or eventReason eq 'TRAS13' or eventReason eq 'TRAS15' or eventReason eq 'TRAS16' or eventReason eq 'DATA03' or eventReason eq 'DATA07' or eventReason eq 'AS01' or eventReason eq 'HIRENEW' or eventReason eq 'HIREEXT12')&fromDate=1900-01-01&$expand=positionNav,employeeClassNav,eventReasonNav,departmentNav,payGradeNav,eventReasonNav/nameTranslationNav,locationNav&$format=json`;
     
      // Perform the OData request through the destination service
      const response = await sfService.tx(req).run(odataQuery);

      // Process and return the data
      return response;
    } catch (error) {
      console.error("Error fetching EmpJob data:", error);
      req.error(500, "Failed to fetch EmpJob data from SuccessFactors API");
    }
  });
});
