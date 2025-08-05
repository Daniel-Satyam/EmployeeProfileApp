//PRODUCTION
const serverBaseUrl =
  "https://ministry-of-foreign-affairs-and-international-cooperati77a08531.cfapps.eu10-004.hana.ondemand.com";
let oauthUrl =
  "https://sap-successfactors-workzone-prod-1y4b1r9w.authentication.eu10.hana.ondemand.com";
let oauthClient = "sb-employeeProfile-xsuaa!t382499";
let oauthSecret = "9LBcYhMWrGPzwfgvadSz6+JITuY=";

let bearerToken;
async function fetchJwtToken(oauthUrl, oauthClient, oauthSecret) {
  const tokenUrl = `${oauthUrl}/oauth/token?grant_type=client_credentials&response_type=token`;
  const config = {
    headers: {
      Authorization: "Basic " + btoa(`${oauthClient}:${oauthSecret}`),
    },
  };

  try {
    const response = await axios.get(tokenUrl, config);

    return response.data.access_token;
  } catch (error) {
    console.error("Error fetching JWT token:", error);
    throw error;
  }
}

const workExpImg = "./images/suitcase.png";
const certificateImg = "./images/certificate.png";
const whiteBoardImg = "./images/whiteBoard.png";
const growthImg = "./images/growth.png";
const handShakeImg = "./images/handShake.png";

//******************Fetching Current-Selected-Language******************//
let currentLanguage = localStorage.getItem(
  "currentSelectedLanguageForEmployeeProfile"
);

if (currentLanguage === "en_US") {
  console.log("currentLanguage if eng==>", currentLanguage);
} else if (currentLanguage === "ar_SA") {
  console.log("currentLanguage if ar==>", currentLanguage);
} else {
  currentLanguage = "ar_SA";
  localStorage.setItem(
    "currentSelectedLanguageForEmployeeProfile",
    currentLanguage
  );
}

//***************Functions To Fetch Data From Success Factor****************//
async function getSFPerPersonData(Id) {
  try {
    const bToken = await fetchJwtToken(oauthUrl, oauthClient, oauthSecret);


    const config = {
      headers: { Authorization: `Bearer ${bToken}` },
    };
    const url = `${serverBaseUrl}/serviceCatalog/PerPerson?$filter=personIdExternal eq '${Id}'`;
    const response = await axios.get(url, config);

    // Check if the response is valid and contains data
    if (
      response.status !== 200 ||
      !response.data ||
      response.data.value.length === 0
    ) {
      console.error("Unexpected getSFPerPersonData response:", response);
      return null;
    }
    // console.log("getSFPerPersonData==>", response.data.value);

    return response.data.value;
  } catch (error) {
    console.error("Error fetching data:", error);
    return null;
  }
}

async function getSFPerPersonalData(Id) {
  try {
    const bToken = await fetchJwtToken(oauthUrl, oauthClient, oauthSecret);
    // console.log("Bearer token getUserEmailData==>", bToken);

    const config = {
      headers: { Authorization: `Bearer ${bToken}` },
    };
    const url = `${serverBaseUrl}/serviceCatalog/PerPersonal?$filter=personIdExternal eq '${Id}'&$expand=maritalStatusNav,personNav,nativePreferredLangNav,salutationNav`;
    const response = await axios.get(url, config);

    // Check if the response is valid and contains data
    if (
      response.status !== 200 ||
      !response.data ||
      response.data.value.length === 0
    ) {
      console.error("Unexpected getSFPerPersonalData response:", response);
      return null;
    }
    // console.log("PerPersonal SUCCESS FACTOR==>", response.data.value);

    return response.data.value;
  } catch (error) {
    console.error("Error fetching data:", error);
    return null;
  }
}

async function getSimpleEmpJob(Id) {
  try {
    const bToken = await fetchJwtToken(oauthUrl, oauthClient, oauthSecret);

    const config = {
      headers: { Authorization: `Bearer ${bToken}` },
    };
    const url = `${serverBaseUrl}/serviceCatalog/SimpleEmpJob?$filter=userId eq '${Id}'&$expand=employeeClassNav,payGradeNav,locationNav`;
    const response = await axios.get(url, config);

    // Check if the response is valid and contains data
    if (
      response.status !== 200 ||
      !response.data ||
      response.data.value.length === 0
    ) {
      console.error("Unexpected getEmpJob response:", response);
      return null;
    }

    // console.log(`getEmpJob data:${Id}==>`, response.data.value);
    return response.data.value;
  } catch (error) {
    console.error("Error fetching employee job data:", error.message || error);
    return null;
  }
}

async function getEmpJob(userIds) {
  try {
    const bToken = await fetchJwtToken(oauthUrl, oauthClient, oauthSecret);

    const config = {
      headers: { Authorization: `Bearer ${bToken}` },
    };
    const promises = userIds.map(async (id) => {
      const url = `${serverBaseUrl}/serviceCatalog/EmpJob?$filter=userId eq '${id}'&$format=json`;
      const response = await axios.get(url, config);
      return response.data.value;
    });

    const results = await Promise.all(promises);
    return results.flat();

  } catch (error) {
    console.error("Error fetching employee job data:", error.message || error);
    return null;
  }
}

async function getEmpJobDetailed(Id) {
  try {
    const bToken = await fetchJwtToken(oauthUrl, oauthClient, oauthSecret);

    const config = {
      headers: { Authorization: `Bearer ${bToken}` },
    };

    const url = `${serverBaseUrl}/serviceCatalog/EmpEmployment?$filter=personIdExternal eq '${Id}'&$expand=jobInfoNav($expand=positionNav,departmentNav)`;

    const response = await axios.get(url, config);

    // Check if the response is valid and contains data
    if (
      response.status !== 200 ||
      !response.data ||
      response.data.value.length === 0
    ) {
      console.error("Unexpected getEmpJob response:", response);
      return null;
    }

    return response.data.value;
  } catch (error) {
    console.error("Error fetching employee job data:", error.message || error);
    return null;
  }
}

async function getEducationQualificationData(Id) {
  try {
    const bToken = await fetchJwtToken(oauthUrl, oauthClient, oauthSecret);

    const config = {
      headers: { Authorization: `Bearer ${bToken}` },
    };
    const url = `${serverBaseUrl}/serviceCatalog/EducationalQualification?$filter=worker eq '${Id}'&$expand=cust_toQualificationDetails`;
    const response = await axios.get(url, config);

    // Check if the response is valid and contains data
    if (
      response.status !== 200 ||
      !response.data ||
      response.data.value.length === 0
    ) {
      console.error(
        "Unexpected getEducationQualificationData response:",
        response
      );
      return null;
    }
    // console.log("getEducationQualificationData==>", response.data.value);

    return response.data.value;
  } catch (error) {
    console.error("Error fetching data:", error);
    return null;
  }
}

async function getnewEducationData(Id, effectiveStartDate) {
  try {
    const bToken = await fetchJwtToken(oauthUrl, oauthClient, oauthSecret);

    const config = {
      headers: { Authorization: `Bearer ${bToken}` },
    };
    // const url = `${serverBaseUrl}/serviceCatalog/Education?$filter=externalCode eq ${Id}&$expand=cust_SpecializationNav,cust_AcademicDegreeNav,cust_CountryofUniversityNav`;
    const url = `${serverBaseUrl}/serviceCatalog/Education?$filter=externalCode eq ${Id} and cust_Qualification1_effectiveStartDate ge ${effectiveStartDate}&$expand=cust_SpecializationNav,cust_AcademicDegreeNav,cust_CountryofUniversityNav`;

    const response = await axios.get(url, config);

    // Check if the response is valid and contains data
    if (
      response.status !== 200 ||
      !response.data ||
      response.data.value.length === 0
    ) {
      console.error("Unexpected getNewEducationData response:", response);
      return null;
    }
    // console.log("getnewEducationData details==>", response.data.value);

    return response.data.value;
  } catch (error) {
    console.error("Error fetching data:", error);
    return null;
  }
}

async function getOutsideWorkExperienceData(Id) {
  try {
    const bToken = await fetchJwtToken(oauthUrl, oauthClient, oauthSecret);

    const config = {
      headers: { Authorization: `Bearer ${bToken}` },
    };
    const url = `${serverBaseUrl}/serviceCatalog/OutsideWorkExperience?$filter=userId eq '${Id}'&$expand=businessTypeNav`;
    const response = await axios.get(url, config);

    // Check if the response is valid and contains data
    if (
      response.status !== 200 ||
      !response.data ||
      response.data.value.length === 0
    ) {
      console.error(
        "Unexpected getOutsideWorkExperienceData response:",
        response
      );
      return null;
    }

    return response.data.value;
  } catch (error) {
    console.error("Error fetching data:", error);
    return null;
  }
}

async function getInsideWorkExperienceData(Id) {
  try {
    const bToken = await fetchJwtToken(oauthUrl, oauthClient, oauthSecret);

    const config = {
      headers: { Authorization: `Bearer ${bToken}` },
    };
    const url = `${serverBaseUrl}/serviceCatalog/InsideWorkExperience?$filter=userId eq '${Id}'`;
    const response = await axios.get(url, config);

    // Check if the response is valid and contains data
    if (
      response.status !== 200 ||
      !response.data ||
      response.data.value.length === 0
    ) {
      console.error(
        "Unexpected getInsideWorkExperienceData response:",
        response
      );
      return null;
    }
    // console.log("getInsideWorkExperienceData ==>", response.data.value);

    return response.data.value;
  } catch (error) {
    console.error("Error fetching data:", error);
    return null;
  }
}

async function getEmployeePhotoData(Id) {
  try {
    const bToken = await fetchJwtToken(oauthUrl, oauthClient, oauthSecret);

    const config = {
      headers: { Authorization: `Bearer ${bToken}` },
    };
    const url = `${serverBaseUrl}/serviceCatalog/Photo?$format=json&$filter=userId eq '${Id}'`;
    const response = await axios.get(url, config);

    // Check if the response is valid and contains data
    if (
      response.status !== 200 ||
      !response.data ||
      response.data.value.length === 0
    ) {
      console.error("Unexpected getEmployeePhotoData response:", response);
      return null;
    }
    // console.log("Photo SUCCESS FACTOR==>", response.data.value);

    return response.data.value;
  } catch (error) {
    console.error("Error fetching data:", error);
    return null;
  }
}

async function getLanguageScore(Id) {
  try {
    const bToken = await fetchJwtToken(oauthUrl, oauthClient, oauthSecret);

    const config = {
      headers: { Authorization: `Bearer ${bToken}` },
    };
    const url = `${serverBaseUrl}/serviceCatalog/Background_Languages?$format=json&$filter=userId eq '${Id}'&$expand=languageNav,CertificateNav($expand=picklistLabels)`;

    const response = await axios.get(url, config);

    if (
      response.status !== 200 ||
      !response.data ||
      response.data.value.length === 0
    ) {
      console.error(
        "Unexpected getLanguageScore response:",
        response
      );
      return null;
    }

    return response.data.value;
  } catch (error) {
    console.error("Error fetching data:", error);
    return null;
  }
}

async function getLanguageOverAllScore(Id) {
  try {
    const bToken = await fetchJwtToken(oauthUrl, oauthClient, oauthSecret);

    const config = {
      headers: { Authorization: `Bearer ${bToken}` },
    };
    const url = `${serverBaseUrl}/serviceCatalog/cust_capabilityrate?$format=json&$filter=Worker eq '${Id}'&$expand=cust_tocust_Eng_Lang_Result($expand=cust_Overall_ScoreNav)`;

    const response = await axios.get(url, config);

    if (
      response.status !== 200 ||
      !response.data ||
      response.data.value.length === 0
    ) {
      console.error(
        "Unexpected getLanguageScore response:",
        response
      );
      return null;
    }

    return response.data.value;
  } catch (error) {
    console.error("Error fetching data:", error);
    return null;
  }
}
async function getEmployeeNewTrainingData(Id) {
  try {
    const bToken = await fetchJwtToken(oauthUrl, oauthClient, oauthSecret);

    const config = {
      headers: { Authorization: `Bearer ${bToken}` },
    };
    const url = `${serverBaseUrl}/serviceCatalog/TrainingNew?$format=json&$filter=externalCode eq '${Id}'&$expand=cust_toTrainingDetails`;
    const response = await axios.get(url, config);

    // Check if the response is valid and contains data
    if (
      response.status !== 200 ||
      !response.data ||
      response.data.value.length === 0
    ) {
      console.error(
        "Unexpected getEmployeeNewTrainingData response:",
        response
      );
      return null;
    }

    return response.data.value;
  } catch (error) {
    console.error("Error fetching data:", error);
    return null;
  }
}

async function getEmployeeTrainingData(Id) {
  try {
    const bToken = await fetchJwtToken(oauthUrl, oauthClient, oauthSecret);

    const config = {
      headers: { Authorization: `Bearer ${bToken}` },
    };
    const url = `${serverBaseUrl}/serviceCatalog/Training?$format=json&$filter=cust_TrainingCourses_externalCode eq '${Id}'`;
    const response = await axios.get(url, config);

    // Check if the response is valid and contains data
    if (
      response.status !== 200 ||
      !response.data ||
      response.data.value.length === 0
    ) {
      console.error("Unexpected getEmployeeTrainingData response:", response);
      return null;
    }
    // console.log(
    //   "getEmployeeTrainingData SUCCESS FACTOR==>",
    //   response.data.value
    // );

    return response.data.value;
  } catch (error) {
    console.error("Error fetching data:", error);
    return null;
  }
}

async function getPerformanceEvaluationData(Id) {
  try {
    const bToken = await fetchJwtToken(oauthUrl, oauthClient, oauthSecret);

    const config = {
      headers: { Authorization: `Bearer ${bToken}` },
    };
    const url = `${serverBaseUrl}/serviceCatalog/PerformanceEvaluationRating?$format=json&$filter=cust_PerformanceHistory_externalCode eq '${Id}'&$expand=cust_ScoreinwordsNav`;
    const response = await axios.get(url, config);

    // Check if the response is valid and contains data
    if (
      response.status !== 200 ||
      !response.data ||
      response.data.value.length === 0
    ) {
      console.error(
        "Unexpected getPerformanceEvaluationData response:",
        response
      );
      return null;
    }
    // console.log(
    //   "getPerformanceEvaluationData PerformanceEvaluationRating==>",
    //   response.data.value
    // );

    return response.data.value;
  } catch (error) {
    console.error("Error fetching data:", error);
    return null;
  }
}

async function getPerformanceEvaluationData1(Id) {
  try {
    const bToken = await fetchJwtToken(oauthUrl, oauthClient, oauthSecret);

    const config = {
      headers: { Authorization: `Bearer ${bToken}` },
    };
    const url = `${serverBaseUrl}/serviceCatalog/PerformanceEvaluation?$format=json&$filter=userId eq '${Id}'`;
    const response = await axios.get(url, config);

    // Check if the response is valid and contains data
    if (
      response.status !== 200 ||
      !response.data ||
      response.data.value.length === 0
    ) {
      console.error(
        "Unexpected getPerformanceEvaluationData response:",
        response
      );
      return null;
    }
    // console.log(
    //   "getPerformanceEvaluationData1 PerformanceEvaluation==>",
    //   response.data.value
    // );

    return response.data.value;
  } catch (error) {
    console.error("Error fetching data:", error);
    return null;
  }
}

async function getPerformanceEvaluationNew(Id) {
  try {
    const bToken = await fetchJwtToken(oauthUrl, oauthClient, oauthSecret);

    const config = {
      headers: { Authorization: `Bearer ${bToken}` },
    };
    const url = `${serverBaseUrl}/serviceCatalog/PerformanceEvaluationNew?$format=json&$filter=externalCode  eq '${Id}'&$expand=cust_PerformanceRatingHistory($expand=cust_ScoreinwordsNav)`;

    const response = await axios.get(url, config);

    // Check if the response is valid and contains data
    if (
      response.status !== 200 ||
      !response.data ||
      response.data.value.length === 0
    ) {
      console.error(
        "Unexpected getPerformanceEvaluationNew response:",
        response
      );
      return null;
    }
    // console.log(
    //   "getPerformanceEvaluationNew PerformanceEvaluation==>",
    //   response.data.value
    // );

    return response.data.value;
  } catch (error) {
    console.error("Error fetching data:", error);
    return null;
  }
}

async function getEmployeePhoneData(Id) {
  try {
    const bToken = await fetchJwtToken(oauthUrl, oauthClient, oauthSecret);

    const config = {
      headers: { Authorization: `Bearer ${bToken}` },
    };
    const url = `${serverBaseUrl}/serviceCatalog/Phone?$format=json&$filter=personIdExternal eq '${Id}'`;
    const response = await axios.get(url, config);

    // Check if the response is valid and contains data
    if (
      response.status !== 200 ||
      !response.data ||
      response.data.value.length === 0
    ) {
      console.error("Unexpected getEmployeePhoneData response:", response);
      return null;
    }
    // console.log("Photo SUCCESS FACTOR==>", response.data.value);

    return response.data.value;
  } catch (error) {
    console.error("Error fetching data:", error);
    return null;
  }
}

async function getEmployeeEmailData(Id) {
  try {
    const bToken = await fetchJwtToken(oauthUrl, oauthClient, oauthSecret);

    const config = {
      headers: { Authorization: `Bearer ${bToken}` },
    };
    const url = `${serverBaseUrl}/serviceCatalog/Email?$format=json&$filter=personIdExternal eq '${Id}'`;
    const response = await axios.get(url, config);

    // Check if the response is valid and contains data
    if (
      response.status !== 200 ||
      !response.data ||
      response.data.value.length === 0
    ) {
      console.error("Unexpected getEmployeeEmailData response:", response);
      return null;
    }
    // console.log("Photo SUCCESS FACTOR==>", response.data.value);

    return response.data.value;
  } catch (error) {
    console.error("Error fetching data:", error);
    return null;
  }
}

async function getUserData(Id) {
  try {
    const bToken = await fetchJwtToken(oauthUrl, oauthClient, oauthSecret);

    const config = {
      headers: { Authorization: `Bearer ${bToken}` },
    };
    const url = `${serverBaseUrl}/serviceCatalog/User?$format=json&$filter=userId eq '${Id}'`;
    const response = await axios.get(url, config);

    // Check if the response is valid and contains data
    if (
      response.status !== 200 ||
      !response.data ||
      response.data.value.length === 0
    ) {
      console.error("Unexpected getUserData response:", response);
      return null;
    }
    // console.log("getUserData==>", response.data.value);

    return response.data.value;
  } catch (error) {
    console.error("Error fetching data:", error);
    return null;
  }
}

async function getNineBoxRaingData(Id) {
  try {
    const bToken = await fetchJwtToken(oauthUrl, oauthClient, oauthSecret);

    const config = {
      headers: { Authorization: `Bearer ${bToken}` },
    };
    const url = `${serverBaseUrl}/serviceCatalog/NineBoxRating?$format=json&$filter=cust_Nineboxx_worker eq '${Id}'`;
    const response = await axios.get(url, config);

    // Check if the response is valid and contains data
    if (
      response.status !== 200 ||
      !response.data ||
      response.data.value.length === 0
    ) {
      console.error("Unexpected getNineBoxRaitingData response:", response);
      return null;
    }
    // console.log("cust_Nineboxx_worker==>", response.data.value);

    return response.data.value;
  } catch (error) {
    console.error("Error fetching data:", error);
    return null;
  }
}

async function getPicklistLabelData(Id) {
  try {
    const bToken = await fetchJwtToken(oauthUrl, oauthClient, oauthSecret);

    const config = {
      headers: { Authorization: `Bearer ${bToken}` },
    };
    const url = `${serverBaseUrl}/serviceCatalog/PicklistLabel?$format=json&$filter=optionId eq ${Id}`;
    const response = await axios.get(url, config);

    // Check if the response is valid and contains data
    if (
      response.status !== 200 ||
      !response.data ||
      response.data.value.length === 0
    ) {
      console.error("Unexpected getPicklistLabelData response:", response);
      return null;
    }
    // console.log("getPicklistLabelData==>", response.data.value);

    return response.data.value;
  } catch (error) {
    console.error("Error fetching data:", error);
    return null;
  }
}

async function getPicklistValueV2Data(Id) {
  try {
    const bToken = await fetchJwtToken(oauthUrl, oauthClient, oauthSecret);

    const config = {
      headers: { Authorization: `Bearer ${bToken}` },
    };
    const url = `${serverBaseUrl}/serviceCatalog/PickListValueV2?$format=json&$filter=externalCode eq '${Id}'`;
    const response = await axios.get(url, config);

    // Check if the response is valid and contains data
    if (
      response.status !== 200 ||
      !response.data ||
      response.data.value.length === 0
    ) {
      console.error("Unexpected getPicklistLabelData response:", response);
      return null;
    }

    return response.data.value;
  } catch (error) {
    console.error("Error fetching data:", error);
    return null;
  }
}

async function getDependentsData(Id) {
  try {
    const bToken = await fetchJwtToken(oauthUrl, oauthClient, oauthSecret);

    const config = {
      headers: { Authorization: `Bearer ${bToken}` },
    };
    const url = `${serverBaseUrl}/serviceCatalog/Dependents?$format=json&$filter=cust_Dep_Parent_externalCode eq '${Id}'&$expand=cust_RelationshipNav`;
    const response = await axios.get(url, config);

    // Check if the response is valid and contains data
    if (
      response.status !== 200 ||
      !response.data ||
      response.data.value.length === 0
    ) {
      console.error("Unexpected getDependentsData response:", response);
      return null;
    }
    // console.log("getDependentsData==>", response.data.value);

    return response.data.value;
  } catch (error) {
    console.error("Error fetching data:", error);
    return null;
  }
}

async function getAssessmentSurvey(Id) {
  try {
    const bToken = await fetchJwtToken(oauthUrl, oauthClient, oauthSecret);

    const config = {
      headers: { Authorization: `Bearer ${bToken}` },
    };
    const url = `${serverBaseUrl}/serviceCatalog/AssessmentRating?$format=json&$filter=cust_Competencyassessmentrat_Worker eq '${Id}'&$expand=cust_CompetencyNameNav`;
    const response = await axios.get(url, config);

    // Check if the response is valid and contains data
    if (
      response.status !== 200 ||
      !response.data ||
      response.data.value.length === 0
    ) {
      console.error(
        "Unexpected getPerformanceEvaluationNew response:",
        response
      );
      return null;
    }
    // console.log(`getAssessmentSurvey ${Id}==>`, response.data.value);

    return response.data.value;
  } catch (error) {
    console.error("Error fetching data:", error);
    return null;
  }
}

async function getUserIdsByPersonIdExternal(Id) {
  try {
    const bToken = await fetchJwtToken(oauthUrl, oauthClient, oauthSecret);

    const config = {
      headers: { Authorization: `Bearer ${bToken}` },
    };

    const url = `${serverBaseUrl}/serviceCatalog/EmpEmployment?$format=json&$filter=personIdExternal eq '${Id}'`;

    const response = await axios.get(url, config);

    if (
      response.status !== 200 ||
      !response.data?.value ||
      response.data.value.length === 0
    ) {
      console.warn("No userId found for personIdExternal:", personIdExternal);
      return [];
    }

    return response.data.value.map(entry => entry.userId);

  } catch (error) {
    console.error("Error fetching userIds:", error);
    return [];
  }
}

//*******************FETCHING DATA*******************//
let dataInsideWorkFD,
  dataOutsideWorkFD,
  dataInsideWork,
  dataEducationFD,
  dataNewEducationFD,
  dataPerformaceEvaluationFD,
  dataPerformanceEvaluationFD,
  dataSimpleEmpJobFD,
  dataEmpJobFD,
  dataEmpJobDetailed,
  uniqueInsideWorkData,
  degreeArray,
  majorArray,
  outsideArray,
  dataAssessmentSurveyFD,
  dataPerPersonal,
  depen,
  dataUser,
  dataEmpPhone,
  dataEmpEmail,
  photoData,
  perPerson,
  talentData,
  dataLanguageScore,
  dataLanguageOverAllScore
async function fetchAllSFDatas(Id) {
  const userIds = await getUserIdsByPersonIdExternal(Id);
  [
    dataSimpleEmpJobFD,
    dataEmpJobFD,
    dataEmpJobDetailed,
    dataOutsideWorkFD,
    dataNewEducationFD,
    dataPerformanceEvaluationFD,
    dataAssessmentSurveyFD,
    dataPerPersonal,
    depen,
    dataUser,
    dataEmpPhone,
    dataEmpEmail,
    photoData,
    perPerson,
    talentData,
    dataLanguageScore,
    dataLanguageOverAllScore
  ] = await Promise.all([
    getSimpleEmpJob(Id),
    getEmpJob(userIds),
    getEmpJobDetailed(Id),
    getOutsideWorkExperienceData(Id),
    getEducationQualificationData(Id),
    getPerformanceEvaluationNew(Id),
    getAssessmentSurvey(Id),
    getSFPerPersonalData(Id),
    getDependentsData(Id),
    getUserData(Id),
    getEmployeePhoneData(Id),
    getEmployeeEmailData(Id),
    getEmployeePhotoData(Id),
    getSFPerPersonData(Id),
    getNineBoxRaingData(Id),
    getLanguageScore(Id),
    getLanguageOverAllScore(Id)
  ]);
  //***********INSIDE WORK & PROMOTION HISTORY*********************//
  let dataInsideWorkF;
  if (dataEmpJobFD && dataEmpJobFD.length !== 0) {
    dataInsideWorkF = dataEmpJobFD;
    dataInsideWork = dataInsideWorkF.filter((item) => item.event !== "29498");
    dataInsideWorkF.sort(
      (a, b) =>
        new Date(convertToDateString(b.startDate)) -
        new Date(convertToDateString(a.startDate))
    );

    const uniqueInsideWorkData1 = dataInsideWork.filter(
      (item, index, self) =>
        index ===
        self.findIndex(
          (t) => t.positionNav?.code === item.positionNav?.code
        )
    );

    uniqueInsideWorkData = dataInsideWorkF.reduce((acc, current) => {
      const isDuplicate = acc.some(
        (item) =>
          item.departmentNav.externalCode ===
          current.departmentNav.externalCode &&
          item.positionNav.code === current.positionNav.code &&
          item.eventReason === current.eventReason
      );
      if (isDuplicate) {
        if (current.eventReasonNav.externalCode === 'HIRENEW') {
          acc.push(current);
        }
      } else {
        acc.push(current);
      }
      return acc;
    }, []);

  } else {
    console.error("Error: Current Work Experience Data Not Available.");
  }

  //***********OUTSIDE WORK*********************//
  outsideArray = [];
  // if (dataOutsideWorkFD && dataOutsideWorkFD.length !== 0) {
  //   dataOutsideWorkFD.forEach(async (data) => {
  //     const data3 = await getPicklistLabelData(data.businessTypeNav.id);
  //     if (data3) {
  //       outsideArray.push(data3);
  //     }
  //   });
  // } else {
  //   console.error("Error: Outside Work Experience Data is not available.");
  // }

  if (!dataOutsideWorkFD || dataOutsideWorkFD.length === 0) {
    console.error("Error: Outside Work Experience Data is not available.");
    return [];
  }

  // try {
  //   const labelPromises = dataOutsideWorkFD.map(async (data) => {
  //     const data3 = await getPicklistLabelData(data.businessTypeNav.id);
  //     return data3;
  //   });

  //   const results = await Promise.all(labelPromises);
  //   return results.filter((item) => item);
  // } catch (error) {
  //   console.error("Error fetching picklist labels:", error);
  //   return [];
  // }
  try {
    const results = dataOutsideWorkFD
      .map((data) => data.employer)
      .filter((item) => !!item);

    return results;
  } catch (error) {
    console.error("Error processing employer data:", error);
    return [];
  } 
}

async function fetchLocalData() {
  try {
    const localTranslEng = await fetch("./model/i18nEnglish1.json");
    const localTranslationEnglish = await localTranslEng.json();
    const localTranslArab = await fetch("./model/i18nArabic1.json");
    const localTranslationArabic = await localTranslArab.json();

    let dat;
    if (currentLanguage === "ar_SA") {
      dat = localTranslationArabic;
    } else {
      dat = localTranslationEnglish;
    }

    return dat;
  } catch (error) {
    console.error("Error fetching Local Translation Data.", error);
    throw error;
  }
}

//************************HELPER FUNCTIONS******************************//
async function getCurrentLabel(array, currentLanguage) {
  for (const item of array) {
    if (item.locale === currentLanguage) {
      return item.label;
    }
  }
  return null;
}

async function getDangerOptionLabel(array) {
  for (const item of array) {
    if (item.locale == 'en_US' && item.label == 'Yes') {
      return true;
    }
  }
  return false; // or any default value you want to return if the locale is not found
}

function getMonthName(month) {
  const monthNamesEn = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];

  const monthNamesAr = [
    "يناير",
    "فبراير",
    "مارس",
    "أبريل",
    "مايو",
    "يونيو",
    "يوليو",
    "أغسطس",
    "سبتمبر",
    "أكتوبر",
    "نوفمبر",
    "ديسمبر",
  ];

  // Select the month name array based on the current language
  let monthNames;
  if (currentLanguage === "ar_SA") {
    monthNames = monthNamesAr;
  } else {
    monthNames = monthNamesEn;
  }

  let monthName = monthNames[month];

  return monthName;
}

// function convertToDateString(dateString) {
//   // Extracting the timestamp in milliseconds from the string
//   const timestamp = parseInt(dateString.match(/\d+/)[0]);
//   // Create a new Date object from the timestamp
//   const date = new Date(timestamp);
//   // Format the date to YYYY-MM-DD
//   const year = date.getFullYear();
//   const month = String(date.getMonth() + 1).padStart(2, "0"); // Months are zero-indexed, so we add 1
//   const day = String(date.getDate()).padStart(2, "0");

//   return `${year}-${month}-${day}`;
// }
function convertToDateString(dateStr) {
  if (!dateStr) return null;
  // SAP format: "/Date(1536969600000)/"
  const match = /\/Date\((\d+)\)\//.exec(dateStr);
  if (match) {
    return new Date(parseInt(match[1], 10)).toISOString().split("T")[0];
  }
  // ISO format: "2024-07-26"
  const isoDate = new Date(dateStr);
  if (!isNaN(isoDate)) {
    return isoDate.toISOString().split("T")[0];
  }
  return null;
}

function calculateYearsBetweenDates(startDate, endDate) {
  // Parsing the dates
  const start = new Date(startDate);
  const end = new Date(endDate);

  // Calculating the difference in milliseconds
  const diffTime = Math.abs(end - start);

  // Converting milliseconds to years (1 year = 365.25 days)
  const diffYears = diffTime / (1000 * 60 * 60 * 24 * 365.25);

  // Round to one digit after the decimal
  const roundedYears = diffYears.toFixed(1);

  return roundedYears;
}

//***************Generating Sections Dynamically***************************//
let payPayGradeUnique;
async function generatePromotionBoxes(subIndex) {
  const promotionHeading = document.querySelector(`.promHeading`);
  const talentHeading = document.querySelector(`.talentHeading`);
  const subDetailMain5 = document.querySelector(`.sub-detail${subIndex}-0`);
  subDetailMain5.innerHTML = "";

  let dataPerformanceHistory;
  if (dataEmpJobFD && dataEmpJobFD.length !== 0) {
    dataPerformanceHistory = dataEmpJobFD;
  } else {
    console.error("Error: Emp Job(Promotion History) Data is not available.");
  }

  let payGradeNavArray;
  // Initialize the HTML content
  let htmlContent = '<div class="box">';
  if (dataPerformanceHistory && dataPerformanceHistory.length !== 0) {
    const payGradeNavArray = dataPerformanceHistory
      .filter(
        (item) =>
          item.event === "29498" &&
          item.startDate &&
          item.payGradeNav &&
          item.eventReasonNav
      )
      .map((item) => ({
        positionEntryDate: item.startDate,
        payGradeNav: item.payGradeNav,
        eventReasonNav: item.eventReasonNav,
      }));

    var uniquePayGrades = (payGradeNavArray || []).reduce((acc, current) => {
      // Checking if the externalCode already exists in the accumulator
      if (
        !acc.some(
          (item) =>
            item.payGradeNav.externalCode === current.payGradeNav.externalCode
        )
      ) {
        acc.push(current); // If not, adding it to the accumulator
      }
      return acc;
    }, []);

    uniquePayGrades.sort(
      (a, b) =>
        new Date(convertToDateString(b.positionEntryDate)) -
        new Date(convertToDateString(a.positionEntryDate))
    );
    payPayGradeUnique = uniquePayGrades;

    if (uniquePayGrades && uniquePayGrades.length !== 0) {
      promotionHeading.classList.remove("displayNone");
      subDetailMain5.classList.remove("displayNone");
      let countBoxes = 0;
      uniquePayGrades = uniquePayGrades.reverse();
      uniquePayGrades.forEach((detail, index) => {
        if (
          //countBoxes <= 3 &&
          detail.positionEntryDate &&
          detail.payGradeNav.customString1 &&
          detail.eventReasonNav.nameTranslationNav.value_ar_SA &&
          detail.payGradeNav.name &&
          detail.eventReasonNav.nameTranslationNav.value_en_US
        ) {
          let formattedDate = convertToDateString(detail.positionEntryDate);
          let date = new Date(formattedDate);
          let year = date.getFullYear();
          let gradeTitle, promotionType;
          if (currentLanguage === "ar_SA") {
            gradeTitle = detail.payGradeNav.customString1;
            promotionType =
              detail.eventReasonNav.nameTranslationNav.value_ar_SA;
          } else {
            gradeTitle = detail.payGradeNav.name;
            promotionType =
              detail.eventReasonNav.nameTranslationNav.value_en_US;
          }
          htmlContent += `
            <div class="pentagon pen${countBoxes + 1}">
              <div class="rectangle rectangle${countBoxes + 1}">
                <span>${year}</span>
                <span>${gradeTitle}</span>
                <span>${promotionType}</span>
              </div>
              <div class="triangle2 triangle2${countBoxes + 1}"></div>
            </div>`;

          countBoxes++;
        }
      });
    } else {
      console.error("uniquePayGrades Data Not Available");
    }
  } else {
    console.error("Performance History Data Not Available");
  }
  // Close the HTML content
  htmlContent += "</div>";
  // Setting the generated HTML to the subDetailMain5 element
  subDetailMain5.innerHTML = htmlContent;
}

function updatePromotionBoxesStyles() {

  for (let i = 0; i < payPayGradeUnique.length; i++) {
    var pen = document.querySelector(".pen" + (i + 1));
    if (pen) {
      pen.classList.add("pen" + (i + 1) + "1");
    } else {
      console.warn("Element not found: .pen" + (i + 1));
    }
  }

  /*
  const pen1 = document.querySelector(".pen1");

  const pen2 = document.querySelector(".pen2");

  const pen3 = document.querySelector(".pen3");

  // Apply styles based on array length
  if (payPayGradeUnique.length >= 3) {
    pen1.classList.add("pen33");
    pen2.classList.add("pen32");
    pen3.classList.add("pen31");
  } else if (payPayGradeUnique.length === 2) {
    pen1.classList.add("pen22");
    pen2.classList.add("pen21");
  } else if (payPayGradeUnique.length === 1) {
    pen1.classList.add("pen11");
  }
    */
}

function parseSAPDate(sapDateString) {
  const timestampMatch = sapDateString.match(/\/Date\((\d+)\)\//);
  return timestampMatch ? new Date(parseInt(timestampMatch[1], 10)) : null;
}

function toSAPDateString(dateObj) {
  if (!(dateObj instanceof Date)) return null;
  return `/Date(${dateObj.getTime()})/`;
}

function mergeConsecutiveSameRolesPerUser(data) {
  const groupedByUser = {};

  data.forEach(item => {
    const userId = item.userId;
    if (!groupedByUser[userId]) {
      groupedByUser[userId] = [];
    }
    groupedByUser[userId].push(item);
  });

  const mergedAll = [];
  for (const userId in groupedByUser) {
    const sortedByDate = groupedByUser[userId].sort((a, b) =>
      parseSAPDate(b.startDate) - parseSAPDate(a.startDate)
    );

    const merged = mergeConsecutiveSameRoles(sortedByDate);
    mergedAll.push(...merged);
  }

  return mergeConsecutiveSameRoles(mergedAll);
}

function mergeConsecutiveSameRoles(data) {
  const merged = [];

  for (let i = 0; i < data.length; i++) {
    const item = data[i];

    const position = item.position;
    const department = item.department;
    const jobTitle = item.positionNav?.jobTitle || '';
    const description_en_US = item.departmentNav?.description_en_US || '';
    const externalName_ar_SA = item.positionNav?.externalName_ar_SA || '';
    const description_ar_SA = item.departmentNav?.description_ar_SA || '';

    const itemStartDate = parseSAPDate(item.startDate);
    const itemEndDate = parseSAPDate(item.endDate);

    const existing = merged.find(entry =>
      (entry.position === position && entry.department === department) ||
      (
        (entry.positionNav?.jobTitle || '') === jobTitle &&
        (entry.departmentNav?.description_en_US || '') === description_en_US
      ) ||
      (
        (entry.positionNav?.externalName_ar_SA || '') === externalName_ar_SA &&
        (entry.departmentNav?.description_ar_SA || '') === description_ar_SA
      )
    );

    if (existing) {
      const existingStart = parseSAPDate(existing.startDate);
      const existingEnd = parseSAPDate(existing.endDate);

      const minStart = new Date(Math.min(existingStart, itemStartDate));
      const maxEnd = new Date(Math.max(existingEnd, itemEndDate));

      existing.startDate = toSAPDateString(minStart);
      existing.endDate = toSAPDateString(maxEnd);

      if (itemEndDate >= existingEnd) {
        existing.emplStatus = item.emplStatus;
      }

      if (existing.userIds) {
        if (!existing.userIds.includes(item.userId)) {
          existing.userIds.push(item.userId);
        }
      } else {
        existing.userIds = [existing.userId, item.userId].filter(Boolean);
      }

    } else {
      const newItem = { ...item };
      newItem.userIds = [item.userId];
      merged.push(newItem);
    }
  }
  return merged;
}


// function mergeConsecutiveSameRoles(data) {
//   const merged = [];
//   let current = null;

//   for (let i = 0; i < data.length; i++) {
//     const item = data[i];

//     const position = item.position;
//     const department = item.department;
//     const jobTitle = item.positionNav?.jobTitle || '';
//     const description_en_US = item.departmentNav?.description_en_US || '';
//     const externalName_ar_SA = item.positionNav?.externalName_ar_SA || '';
//     const description_ar_SA = item.departmentNav?.description_ar_SA || '';

//     const itemStartDate = parseSAPDate(item.startDate);
//     const itemEndDate = parseSAPDate(item.endDate);

//     const isSameRole =
//       current &&
//       (
//         (position === current.position && department === current.department) ||
//         (jobTitle === (current.positionNav?.jobTitle || '') &&
//           description_en_US === (current.departmentNav?.description_en_US || '')) ||
//         (externalName_ar_SA === (current.positionNav?.externalName_ar_SA || '') &&
//           description_ar_SA === (current.departmentNav?.description_ar_SA || ''))
//       );

//     if (isSameRole) {
//       const currentStartDate = parseSAPDate(current.startDate);
//       const currentEndDate = parseSAPDate(current.endDate);

//       const minStart = new Date(Math.min(currentStartDate, itemStartDate));
//       const maxEnd = new Date(Math.max(currentEndDate, itemEndDate));

//       current.startDate = toSAPDateString(minStart);
//       current.endDate = toSAPDateString(maxEnd);

//       if (itemEndDate >= currentEndDate) {
//         current.emplStatus = item.emplStatus;
//       }

//     } else {
//       if (current) {
//         merged.push(current);
//       }
//       current = { ...item };
//     }
//   }

//   if (current) {
//     merged.push(current);
//   }

//   return merged;
// }


// function mergeConsecutiveSameRoles(data) {

//   const merged = [];
//   let current = null;

//   for (let i = 0; i < data.length; i++) {
//     const item = data[i];

//     const position = item.position;
//     const department = item.department;
//     const jobTitle = item.positionNav?.jobTitle || '';
//     const description_en_US = item.departmentNav?.description_en_US || '';
//     const externalName_ar_SA = item.positionNav?.externalName_ar_SA || '';
//     const description_ar_SA = item.departmentNav?.description_ar_SA || '';

//     // if (item.eventReasonNav.externalCode === "TRAS10") {
//     //   if (current) {
//     //     merged.push(current);
//     //     current = null;
//     //   }
//     //   merged.push(item); 
//     //   continue;
//     // }

//     var currentStartDate,
//       currentEndDate;
//     if (current !== null) {
//       currentStartDate = parseSAPDate(current.startDate),
//         currentEndDate = parseSAPDate(current.endDate);
//     }

//     if (
//       current &&
//       ((position === current.position && department === current.department) ||
//         (jobTitle === (current.positionNav?.jobTitle || '') &&
//           description_en_US === (current.departmentNav?.description_en_US || '')) ||
//         (externalName_ar_SA === (current.positionNav?.externalName_ar_SA || '') &&
//           description_ar_SA === (current.departmentNav?.description_ar_SA || '')))
//     ) {
//       //Same date - update endDate(last one)
//       // current.endDate = item.endDate;
//       const minStart = new Date(Math.min(parseSAPDate(current.startDate), parseSAPDate(item.startDate)));
//       const maxEnd = new Date(Math.max(parseSAPDate(current.endDate), parseSAPDate(item.endDate)));
//       current.endDate = toSAPDateString(maxEnd);
//       current.startDate = toSAPDateString(minStart);
//     } else {
//       if (current) {
//         merged.push(current);
//       }
//       current = { ...item };
//     }
//   }

//   if (current) {
//     merged.push(current);
//   }

//   return merged;
// }

function safeDateString(date) {
  const d = new Date(date);
  return isNaN(d) ? null : d;
}

async function generatePage1() {
  try {
    const locali18nData = await fetchLocalData();

    let data;
    if (locali18nData && locali18nData.headers1) {
      data = locali18nData.headers1;
    } else {
      console.error(
        "Error: locali18nData is not available or headers1 is undefined."
      );
      return;
    }

    //OUTSIDE EXPERIENCE DATA
    let dataOutsideWork, outArray;
    const outsideArray = await fetchAllSFDatas(currentUserId);
    if (
      dataOutsideWorkFD &&
      dataOutsideWorkFD.length &&
      outsideArray &&
      outsideArray.length
    ) {
      dataOutsideWork = dataOutsideWorkFD;
      dataOutsideWork.sort(
        (a, b) => new Date(b.startDate) - new Date(a.startDate)
      );
      outArray = outsideArray;
    } else {
      console.error("Error: Outside Experience Data is not available.");
    }
    //EDUCATION QUALIFICATIONS DATA
    let dataNewEducation;

    if (dataNewEducationFD && dataNewEducationFD.length !== 0) {
      dataNewEducation = dataNewEducationFD[0].cust_toQualificationDetails;
      dataNewEducation.sort(
        (a, b) => new Date(b.cust_AwardedDate) - new Date(a.cust_AwardedDate)
      );
    } else {
      console.error("Error: Education Data is not available.");
    }

    //PERFORMANCE EVALUATION DATA
    let dataPerformaceEvaluation;
    if (
      dataPerformanceEvaluationFD &&
      dataPerformanceEvaluationFD.length !== 0
    ) {
      dataPerformaceEvaluation =
        dataPerformanceEvaluationFD[0].cust_PerformanceRatingHistory;

      dataPerformaceEvaluation.sort(
        (a, b) => new Date(b.cust_RatingYear) - new Date(a.cust_RatingYear)
      );
    } else {
      console.error("Error: Performance Evaluation Data is not available.");
    }

    const leftContainer1 = document.querySelector(".left-div11");
    leftContainer1.innerHTML = "";

    if (data && data.length !== 0) {
      //DATA-HEADINGS
      data.reverse();
      for (const [hindex, header] of data.entries()) {
        var imgSrc1 = "";
        let htmlSubHeading1 = "";
        let htmlHeading1, subDetailMain1;
        if (
          hindex === 4 &&
          uniqueInsideWorkData &&
          uniqueInsideWorkData.length !== 0
        ) {
          imgSrc1 = workExpImg;
          htmlHeading1 = `
          <div class="first-part index-${hindex}">
            <div dir="rtl" lang="ar" class="heading">
            <span class="section1-heading-${hindex}"> ${header.headerTitle} 
            </span>
            </div>
            <div class="circle">
              <img
                class="imgStyle"
                src="${imgSrc1}"
                style="position: absolute; z-index: 2; right: 6px; top: 7px"
              />
            </div>
          </div>
          <div class="sub-detail1-${hindex}">
          </div>`;

          leftContainer1.insertAdjacentHTML("afterbegin", htmlHeading1);
          subDetailMain1 = document.querySelector(`.sub-detail1-${hindex}`);
          let countInsideWork = 0;

          const filteredWorkData = uniqueInsideWorkData.filter(detail =>
            !['PROM02', 'PROM04', 'PROM06'].includes(detail.eventReason)
          );
          const TO_DATE_TIMESTAMP = 253402214400000;

          const groupedDataSorted = mergeConsecutiveSameRolesPerUser(filteredWorkData);

          const uniqueUserIds = [...new Set(filteredWorkData.map(item => item.userId))];
          const hasMultipleUserIds = uniqueUserIds.length > 1;

          const firstEmplStatusIsT = groupedDataSorted.length > 0 && groupedDataSorted[0].emplStatus === '29459';

          if (hasMultipleUserIds && firstEmplStatusIsT) {
            const primaryRecord = dataEmpJobDetailed.find(item => item.isPrimary);

            if (primaryRecord) {
              groupedDataSorted.unshift(primaryRecord.jobInfoNav[0]);
            }
          }

          let htmlSubHeading1 = '';
          let previousUserId = null;
          let userSubIndex = 0;

          groupedDataSorted.forEach((detail, subindex) => {
            countInsideWork++;

            if (previousUserId !== detail.userId) {
              userSubIndex = 0;
            }

            const formattedStartDate = convertToDateString(detail.startDate);
            const dateStart = new Date(formattedStartDate);
            const yearStart = dateStart.getFullYear();

            let yearEnd;
            const isToDate = parseSAPDate(detail.positionNav?.effectiveEndDate) >= TO_DATE_TIMESTAMP;

            if (userSubIndex === 0 && countInsideWork === 1 || isToDate) {
              // yearEnd = isToDate
              //   ? (currentLanguage === "ar_SA" ? "حتى تاريخه" : "To Date")
              //   : new Date(parseSAPDate(detail.positionNav?.effectiveEndDate)).getFullYear();
              yearEnd = currentLanguage === "ar_SA" ? "حتى تاريخه" : "To Date";
            } else {
              const previous = [...groupedDataSorted]
                .slice(0, subindex)
                .filter(item => item.userId === detail.userId)
                .pop();

              if (previous?.startDate) {
                const rawEndDate = previous.startDate;
                const parsedDate = safeDateString(convertToDateString(rawEndDate));
                yearEnd = parsedDate ? parsedDate.getFullYear() : new Date().getFullYear();
              } else {
                yearEnd = new Date(parseSAPDate(detail.positionNav?.effectiveEndDate)).getFullYear();
              }

              // const rawEndDate = previous?.startDate;
              // const parsedDate = safeDateString(convertToDateString(rawEndDate));
              // yearEnd = parsedDate ? parsedDate.getFullYear() : new Date().getFullYear();
            }

            if (yearEnd === 9999) {
              yearEnd = currentLanguage === "ar_SA" ? "حتى تاريخه" : "To Date";
            }

            let department, position;
            if (currentLanguage === "ar_SA") {
              department = detail.departmentNav?.description_ar_SA || "";
              position = detail.positionNav?.externalName_ar_SA || "";
            } else {
              department = detail.departmentNav?.description_en_US || "";
              position = detail.positionNav?.jobTitle || "";
            }

            htmlSubHeading1 += `
                <div dir="rtl" class="details details-insidework">
                  <span class="yr">${yearStart}</span>
                  <span>-</span>
                  <span class="yr">${yearEnd}</span>
                  <span style="color: #c8b789;">|</span>
                  <span class="detail-name">${position} - ${department}</span>
                </div>
              `;

            previousUserId = detail.userId;
            userSubIndex++;
          });

          // htmlSubHeading1 += `<hr>`;
          subDetailMain1.innerHTML = htmlSubHeading1;

        } else if (
          hindex === 3 &&
          dataOutsideWork &&
          dataOutsideWork.length !== 0
        ) {
          imgSrc1 = workExpImg;
          htmlHeading1 = `
          <div class="first-part index-${hindex}">
            <div dir="rtl" lang="ar" class="heading">
            <span class="section1-heading-${hindex}"> ${header.headerTitle} 
            </span>
            </div>
            <div class="circle">
              <img
                class="imgStyle"
                src="${imgSrc1}"
                style="position: absolute; z-index: 2; right: 6px; top: 7px"
              />
            </div>
          </div>
          <div class="sub-detail1-${hindex}">
          </div>`;

          leftContainer1.insertAdjacentHTML("afterbegin", htmlHeading1);
          subDetailMain1 = document.querySelector(`.sub-detail1-${hindex}`);

          dataOutsideWork.forEach(async (detail, subindex) => {
            if (subindex <= 3) {

              let ot;
              // if (
              //   outArray[subindex][0].locale === "ar_SA" &&
              //   currentLanguage === "ar_SA"
              // ) {
              //   ot = outArray[subindex][0].label;
              // } else if (outArray[subindex][1].label !== null) {
              //   ot = outArray[subindex][1].label;
              // } else {
              //   ot = "";
              // }
              ot = outArray[subindex] || "";

              let date = new Date(detail.startDate);
              let year = date.getFullYear();
              let date2 = new Date(detail.endDate);
              let year2 = date2.getFullYear();
              htmlSubHeading1 += `
              <div dir="rtl" class="details details-outsidework">
                <span class="yr">${year}</span>
                <span>-</span>
                <span class="yr">${year2}</span>
                <span style="color: #c8b789;">|</span>
                <span class="detail-name">${ot}</span>
              </div>`;
            }
          });

          subDetailMain1.innerHTML = htmlSubHeading1;


        } else if (
          hindex === 2 &&
          dataNewEducation &&
          dataNewEducation.length !== 0
        ) {
          imgSrc1 = certificateImg;
          htmlHeading1 = `
          <div class="first-part index-${hindex}">
            <div dir="rtl" lang="ar" class="heading">
            <span class="section1-heading-${hindex}"> ${header.headerTitle} 
            </span>
            </div>
            <div class="circle">
              <img
                class="imgStyle"
                src="${imgSrc1}"
                style="position: absolute; z-index: 2; right: 6px; top: 7px"
              />
            </div>
          </div>
          <div class="sub-detail1-${hindex}">
          </div>`;

          leftContainer1.insertAdjacentHTML("afterbegin", htmlHeading1);
          subDetailMain1 = document.querySelector(`.sub-detail1-${hindex}`);

          // let reversedEducationData = [...dataNewEducation].reverse();
          let reversedEducationData = dataNewEducation;

          //DATA-SUBDETAILS
          for (const [subindex, detail] of reversedEducationData.entries()) {
            let eduNav = await getnewEducationData(
              detail.externalCode,
              detail.cust_Qualification1_effectiveStartDate
            );

            let leng = eduNav.length;

            if (subindex <= 3) {
              let degree, specialization, universityName, countryOfUniversity;
              if (currentLanguage === "ar_SA") {
                if (
                  eduNav[leng - 1].cust_AcademicDegreeNav[0].label_ar_SA !==
                  null
                ) {
                  degree =
                    eduNav[leng - 1].cust_AcademicDegreeNav[0].label_ar_SA;
                } else {
                  degree = "";
                }

                if (
                  eduNav[leng - 1].cust_SpecializationNav[0].label_ar_SA !==
                  null
                ) {
                  specialization =
                    eduNav[leng - 1].cust_SpecializationNav[0].label_ar_SA;
                } else {
                  specialization = "";
                }

                if (eduNav[leng - 1].cust_UniverisytName !== null) {
                  universityName = eduNav[leng - 1].cust_UniverisytName;
                } else {
                  universityName = "";
                }

                // if (
                //   eduNav[leng - 1].cust_CountryofUniversityNav[0]
                //     .externalName_ar_SA !== null
                // ) {
                //   countryOfUniversity =
                //     eduNav[leng - 1].cust_CountryofUniversityNav[0]
                //       .externalName_ar_SA;
                // } else {
                //   countryOfUniversity = "";
                // }
              } else {
                if (
                  eduNav[leng - 1].cust_AcademicDegreeNav[0].label_en_US !==
                  null
                ) {
                  degree =
                    eduNav[leng - 1].cust_AcademicDegreeNav[0].label_en_US;
                } else {
                  degree = "";
                }

                if (
                  eduNav[leng - 1].cust_SpecializationNav[0].label_en_US !==
                  null
                ) {
                  specialization =
                    eduNav[leng - 1].cust_SpecializationNav[0].label_en_US;
                } else {
                  specialization = "";
                }

                if (eduNav[leng - 1].cust_UniverisytName !== null) {
                  universityName = eduNav[leng - 1].cust_UniverisytName;
                } else {
                  universityName = "";
                }

                // if (
                //   eduNav[leng - 1].cust_CountryofUniversityNav[0]
                //     .externalName_en_US !== null
                // ) {
                //   countryOfUniversity =
                //     eduNav[leng - 1].cust_CountryofUniversityNav[0]
                //       .externalName_en_US;
                // } else {
                //   countryOfUniversity = "";
                // }
              }

              // let date = new Date(
              //   eduNav[leng - 1].cust_Qualification1_effectiveStartDate
              // );
              // let year = date.getFullYear();
              let date1 = new Date(eduNav[leng - 1].cust_AwardedDate);
              let year1 = date1.getFullYear();
              // Get the current month
              let month = date1.getMonth(); // returns a number from 0 to 11
              let monthName;
              // monthName = getMonthName(month);
              // if (month) {
              //   monthName = getMonthName(month);
              // }
              if (month !== null && month !== undefined) {
                console.log("month==>", month);
                monthName = getMonthName(month);
              }

              htmlSubHeading1 += `
               <div dir="rtl" class="details details-education">
                 <span class="yr">${year1}</span>
                 <span>-</span>
                 <span class="detail-name">${monthName}</span>
                 <span style="color: #c8b789;">|</span>
                 <text class="detail-description">${degree}/${specialization}/${universityName}</text>
                 </div>
               </div>`;
            }
          }

          subDetailMain1.innerHTML = htmlSubHeading1;
        } else if (
          hindex === 0 &&
          dataPerformaceEvaluation &&
          dataPerformaceEvaluation.length !== 0
        ) {
          imgSrc1 = certificateImg;
          htmlHeading1 = `
          <div class="first-part index-${hindex}">
            <div dir="rtl" lang="ar" class="heading">
            <span class="section1-heading-${hindex}"> ${header.headerTitle} 
            </span>
            </div>
            <div class="circle">
              <img
                class="imgStyle"
                src="${imgSrc1}"
                style="position: absolute; z-index: 2; right: 6px; top: 7px"
              />
            </div>
          </div>
          <div class="sub-detail1-${hindex}">
          </div>`;

          leftContainer1.insertAdjacentHTML("afterbegin", htmlHeading1);
          subDetailMain1 = document.querySelector(`.sub-detail1-${hindex}`);

          dataPerformaceEvaluation.forEach((detail, subindex) => {
            if (subindex <= 3) {
              let evaluationLabel;
              if (currentLanguage === "ar_SA") {
                evaluationLabel = detail.cust_ScoreinwordsNav[0].label_ar_SA;
              } else {
                evaluationLabel = detail.cust_ScoreinwordsNav[0].label_en_US;
              }
              // if (detail.cust_Score === "1") {
              //   evaluationLabel = "Poor";
              // } else if (detail.cust_Score === "2") {
              //   evaluationLabel = "Need Improvement";
              // } else if (detail.cust_Score === "3") {
              //   evaluationLabel = "Meet Expectation";
              // } else if (detail.cust_Score === "4") {
              //   evaluationLabel = "Above Expectation";
              // } else if (detail.cust_Score === "5") {
              //   evaluationLabel = "Significantly Exceeds Expectations";
              // } else {
              //   evaluationLabel = "Exempted";
              // }
              let date = new Date(detail.cust_RatingYear);
              let year = date.getFullYear();

              htmlSubHeading1 += `
              <div dir="rtl" class="details details-performanceEvaluation">
                <span class="yr">${year}</span>
                <span style="color: #c8b789;">|</span>
                <span class="detail-name">${evaluationLabel}</span>
              </div>`;
            }
          });

          subDetailMain1.innerHTML = htmlSubHeading1;
        }
      }
    }
  } catch (error) {
    console.error("Error generating sections:", error);
  }
}

async function generatePage2() {
  await generatePromotionBoxes(2);
  updatePromotionBoxesStyles();
}

//*******************PDF GENERATION**********************//
async function convertToPdf() {
  try {
    const { jsPDF } = window.jspdf;

    // Define PDF dimensions (A4 dimensions)
    const pdf = new jsPDF({
      unit: "in",
      format: [12.27, 16.2], // Width and height in inches
      orientation: "portrait",
    });

    const containers = document.querySelectorAll(".container");
    const totalWidth = 12.27; // Page width in inches
    const totalHeight = 16.2; // Page height in inches
    const leftMargin = 0.2; // Left margin in inches
    const imgWidth = totalWidth - leftMargin; // Image width stays the same as page width minus left margin
    const imgHeight = totalHeight; // Image height remains unchanged

    for (let i = 0; i < containers.length; i++) {
      const container = containers[i];

      // Render container to canvas
      const canvas = await html2canvas(container, {
        scale: 3, // High resolution for better quality
        useCORS: true, // Handle cross-origin images
      });

      // Convert canvas to image data
      const imgData = canvas.toDataURL("image/jpeg", 0.98);

      // Add image to PDF
      pdf.addImage(imgData, "JPEG", leftMargin, 0, imgWidth, imgHeight); // Left margin applied as x-coordinate

      // Add a new page unless it's the last container
      if (i < containers.length - 1) {
        pdf.addPage();
      }
    }

    // Generate Blob URL for the PDF
    const pdfBlob = pdf.output("blob");
    const url = URL.createObjectURL(pdfBlob);

    // Open the PDF in a new tab
    const newTab = window.open();
    if (newTab) {
      const iframe = newTab.document.createElement("iframe");
      iframe.src = url;
      iframe.width = "100%";
      iframe.height = "100%";
      iframe.style.border = "none";
      newTab.document.body.appendChild(iframe);

      // Revoke the Blob URL when the tab is closed
      newTab.addEventListener("beforeunload", () => {
        URL.revokeObjectURL(url);
      });
    } else {
      alert("Failed to open new tab. Please allow popups for this site.");
    }
  } catch (error) {
    console.error("Error generating PDF:", error);
    alert("Error generating PDF: " + error.message);
  }
}

//***************REPLACING PLACE HOLDERS*******************//
async function replacePlaceholdersWithLocalData() {
  const locali18nData = await fetchLocalData();

  if (locali18nData) {
    const sec3PromoHis1 = document.querySelector(".promotion2");
    if (sec3PromoHis1 && locali18nData.promotionHistory) {
      sec3PromoHis1.innerText = locali18nData.promotionHistory;
    }

    const sec3Title1 = document.querySelector(".talent2");
    if (sec3Title1 && locali18nData.talent) {
      sec3Title1.innerText = locali18nData.talent;
    }

    const sec3Summary1 = document.querySelector(".assmnt-summary2");
    if (sec3Summary1 && locali18nData.assmntSummary) {
      sec3Summary1.innerText = locali18nData.assmntSummary;
    }

    const NOY = document.querySelectorAll(".headingYow1");
    if (NOY && NOY.length !== 0 && locali18nData.headingYow) {
      NOY.forEach((element) => {
        element.innerText = locali18nData.headingYow;
      });
    }

    const DOB = document.querySelectorAll(".headingDob1");
    if (DOB && DOB.length !== 0 && locali18nData.headingDob) {
      DOB.forEach((element) => {
        element.innerText = locali18nData.headingDob;
      });
    }

    const maritalStatus = document.querySelectorAll(".headingMs1");
    if (
      maritalStatus &&
      maritalStatus.length !== 0 &&
      locali18nData.headingMs
    ) {
      maritalStatus.forEach((element) => {
        element.innerText = locali18nData.headingMs;
      });
    }

    const empRegion = document.querySelectorAll(".headingRegion");
    if (empRegion && empRegion.length !== 0 && locali18nData.headingRegion) {
      empRegion.forEach((element) => {
        element.innerText = locali18nData.headingRegion;
      });
    }

    const empClass = document.querySelectorAll(".headingGP1");
    if (empClass && empClass.length !== 0 && locali18nData.headingGP) {
      empClass.forEach((element) => {
        element.innerText = locali18nData.headingGP;
      });
    }

    const empContact = document.querySelectorAll(".headingCntct1");
    if (empContact && empContact.length !== 0 && locali18nData.headingCntct) {
      empContact.forEach((element) => {
        element.innerText = locali18nData.headingCntct;
      });
    }

    const languageText = document.querySelectorAll(".langg");
    if (languageText && languageText.length !== 0 && locali18nData.langg) {
      languageText.forEach((element) => {
        element.innerText = locali18nData.langg;
      });
    }

    const motherToungeLabelElements = document.querySelectorAll(
      ".mother-tounge-label"
    );
    if (
      motherToungeLabelElements &&
      motherToungeLabelElements.length !== 0 &&
      locali18nData.motherToungeLabel
    ) {
      motherToungeLabelElements.forEach((element) => {
        if (currentLanguage === "en_US") {
          element.setAttribute("dir", "ltr");
        } else {
          element.setAttribute("dir", "rtl");
        }
        element.innerText = locali18nData.motherToungeLabel;
      });
    }

    const englishLabelElements = document.querySelectorAll(".engLanguage");
    if (
      englishLabelElements &&
      englishLabelElements.length !== 0 &&
      locali18nData.engLanguage
    ) {
      englishLabelElements.forEach((element) => {
        if (currentLanguage === "en_US") {
          element.setAttribute("dir", "ltr");
        } else {
          element.setAttribute("dir", "rtl");
        }

        element.innerText = locali18nData.engLanguage;
      });
    }
  } else {
    console.error(
      "Error: locali18nData is not available or headers6 is undefined."
    );
  }
}

//Assessment Graph Percentage Circle
const circleFill = document.querySelector(".circle-fill");
const radius = 25;
const circumference = 2 * Math.PI * radius;

circleFill.style.strokeDasharray = circumference; // Setting the total length
circleFill.style.strokeDashoffset = circumference; // Starting with full length hidden

function updateCircle(percent) {
  const percentageInput = percent;

  let percentage = Math.max(0, Math.min(100, percentageInput)); // Clamping the value between 0 and 100
  percentageText.textContent = `${percentage}%`;

  // Calculating the stroke offset based on percentage
  const offset = circumference - (percentage / 100) * circumference;
  circleFill.style.strokeDashoffset = offset; // Setting the stroke offset to reveal the fill
}

async function replacePlaceholdersWithSFData(userId) {
  try {
    const locali18nData = await fetchLocalData();
    if (locali18nData) {
      //*******************PERPERSONAL DATA*************************//
      let countryName,
        nameInArabic,
        nameInEnglish,
        currentMaritalStatus,
        maritalStatusLabel,
        motherToungeLabel,
        motherToungeTag,
        maritalStatusString,
        martlSts;
      if (dataPerPersonal && dataPerPersonal.length !== 0) {
        //NAME
        let salutationNavArray, salutation;
        //SALUTATION
        if (dataPerPersonal[0].salutationNav !== null) {
          if (dataPerPersonal[0].salutationNav.id !== null) {
            salutationNavArray = await getPicklistLabelData(
              dataPerPersonal[0].salutationNav.id
            );

            if (salutationNavArray && salutationNavArray.length !== 0) {
              salutation = await getCurrentLabel(
                salutationNavArray,
                currentLanguage
              );
              if (salutation === null) {
                salutation = "";
              }
            } else {
              salutation = "";
              console.error("Salutation Data Not Available from PickListLabel");
            }
          } else {
            salutation = "";
            console.error("Salutation Data Not Available from PickListLabel");
          }
        } else {
          salutation = "";
          console.error("Salutation Data Not Available from PickListLabel");
        }
        //NAME IN ARABIC
        if (dataPerPersonal[0].displayName !== null) {
          nameInArabic =
            salutation + "/" + " " + dataPerPersonal[0].displayName;
        } else {
          nameInArabic = "";
        }
        //NAME IN ENGLISH
        if (dataPerPersonal[0].customString2 !== null) {
          nameInEnglish =
            salutation + "/" + " " + dataPerPersonal[0].customString2;
        } else {
          nameInEnglish = "";
        }

        //Marital Status
        let currentMaritalStatusArray, maritalStatusCode;
        if (
          dataPerPersonal[0].maritalStatus !== null &&
          dataPerPersonal[0].maritalStatusNav.mdfExternalCode !== null
        ) {
          currentMaritalStatusArray = await getPicklistLabelData(
            dataPerPersonal[0].maritalStatus
          );
          maritalStatusCode =
            dataPerPersonal[0].maritalStatusNav.mdfExternalCode;

          if (
            currentMaritalStatusArray &&
            currentMaritalStatusArray.length !== 0
          ) {
            maritalStatusLabel = await getCurrentLabel(
              currentMaritalStatusArray,
              currentLanguage
            );
            if (maritalStatusLabel === null) {
              maritalStatusLabel = "";
            }
          } else {
            maritalStatusLabel = "";
            console.error(
              "Marital Status Data Not Available from PickListLabel"
            );
          }
        } else {
          maritalStatusLabel = "";
          console.error("Marital Status Data Not Available from PickListLabel");
        }

        let count = 0;
        if (depen && depen.length !== 0) {
          // Step 1: Find the latest lastModifiedDateTime
          /*
          const latestDate = depen.reduce(
            (max, item) =>
              new Date(item.lastModifiedDateTime) > new Date(max)
                ? item.lastModifiedDateTime
                : max,
            depen[0].lastModifiedDateTime
          );
          // Step 2: Filter the array for items with the latest lastModifiedDateTime
          
          const filteredDependentData = depen.filter(
            (item) => item.lastModifiedDateTime === latestDate
          );
          */
          let uniqueDepenData = depen.reduce((acc, current) => {
            const isDpl = acc.some(
              (item) =>
                item.externalCode ===
                current.externalCode
            );
            if (!isDpl) {
              acc.push(current);
            }
            return acc;
          }, []);

          const filteredDependentData = uniqueDepenData;
          filteredDependentData.forEach((dependent) => {
            if (
              dependent.cust_RelationshipNav[0].label_en_US === "Son" ||
              dependent.cust_RelationshipNav[0].label_en_US === "Daughter"
            ) {
              count++;
            }
          });
        } else {
          console.error("Error: Dependent Data is not available.");
        }
        //Replacing Marital Status Data
        const elements = document.querySelectorAll(".maritalStatusPlaceHolder");
        if (
          elements &&
          elements.length !== 0 &&
          currentLanguage === "ar_SA" &&
          maritalStatusCode === "S"
        ) {
          elements.forEach((element) => {
            element.setAttribute("dir", "rtl");
          });
          maritalStatusString = `${maritalStatusLabel} `;
        } else if (
          elements &&
          elements.length !== 0 &&
          currentLanguage === "en_US" &&
          maritalStatusCode === "S"
        ) {
          elements.forEach((element) => {
            element.setAttribute("dir", "ltr");
          });
          maritalStatusString = `${maritalStatusLabel} `;
        } else if (
          elements &&
          elements.length !== 0 &&
          currentLanguage === "ar_SA" &&
          maritalStatusCode !== "S" &&
          count === 0
        ) {
          elements.forEach((element) => {
            element.setAttribute("dir", "rtl");
          });
          maritalStatusString = `${maritalStatusLabel} `;
        } else if (
          elements &&
          elements.length !== 0 &&
          currentLanguage === "en_US" &&
          maritalStatusCode !== "S" &&
          count === 0
        ) {
          elements.forEach((element) => {
            element.setAttribute("dir", "ltr");
          });
          maritalStatusString = `${maritalStatusLabel} `;
        } else if (
          elements &&
          elements.length !== 0 &&
          currentLanguage === "ar_SA" &&
          maritalStatusCode !== "S" &&
          count !== 0
        ) {
          elements.forEach((element) => {
            element.setAttribute("dir", "rtl");
          });
          maritalStatusString = `${maritalStatusLabel} (${count} أبناء)`;
        } else if (
          elements &&
          elements.length !== 0 &&
          currentLanguage === "en_US" &&
          maritalStatusCode !== "S" &&
          count !== 0
        ) {
          elements.forEach((element) => {
            element.setAttribute("dir", "ltr");
          });
          const childText = count === 1 ? "child" : "children";
          maritalStatusString = `${maritalStatusLabel} (${count} ${childText})`
        } else {
          maritalStatusString = "";
        }

        //Mother Tounge
        if (dataPerPersonal[0].nativePreferredLangNav !== null) {
          if (dataPerPersonal[0].nativePreferredLangNav.localeLabel !== null) {
            if (
              dataPerPersonal[0].nativePreferredLangNav.localeLabel ===
              "Arabic" &&
              currentLanguage === "ar_SA"
            ) {
              motherToungeLabel = "اللغة العربية";
              motherToungeTag = "AR";
            } else if (
              dataPerPersonal[0].nativePreferredLangNav.localeLabel ===
              "Arabic" &&
              currentLanguage !== "ar_SA"
            ) {
              motherToungeLabel = "Arabic Language";
              motherToungeTag = "AR";
            } else if (
              dataPerPersonal[0].nativePreferredLangNav.localeLabel !==
              "Arabic" &&
              currentLanguage === "ar_SA"
            ) {
              motherToungeLabel = "اللغة الإنجليزية";
              motherToungeTag = "EN";
            } else if (
              dataPerPersonal[0].nativePreferredLangNav.localeLabel !==
              "Arabic" &&
              currentLanguage !== "ar_SA"
            ) {
              motherToungeLabel = "English Language";
              motherToungeTag = "EN";
            }
          } else {
            motherToungeLabel = "";
            motherToungeTag = "AR";
          }
        } else {
          motherToungeLabel = "";
          motherToungeTag = "AR";
        }
      } else {
        countryName = "";
        nameInEnglish = "";
        nameInArabic = "";
        nameInEnglish = "";
        maritalStatusLabel = "";
        maritalStatusString = "";
        motherToungeLabel = "";
        motherToungeTag = "AR";
        martlSts = "";
        console.error("PerPersonal Data Not Available!!");
      }

      //*******************EMPJOB DATA*************************/
      let dataEmppJob,
        regionName,
        regionArray,
        dangerComment,
        dangerArray,
        positionInArabic,
        positionInEnglish,
        empJobInside,
        currentClassLabel;

      if (dataSimpleEmpJobFD && dataSimpleEmpJobFD.length !== 0) {
        //REGION NAME
        if (dataSimpleEmpJobFD[0].customString123 !== null) {
          regionArray = await getPicklistLabelData(
            dataSimpleEmpJobFD[0].customString123
          );

          if (regionArray && regionArray.length !== 0) {
            regionName = await getCurrentLabel(regionArray, currentLanguage);
            if (regionName === null) {
              regionName = "";
            }
          } else {
            regionName = "";
            console.error("Region Data Not Available from PickListLabel");
          }
        } /* else if (dataSimpleEmpJobFD[0].locationNav.customString2 !== null) {
          regionArray = await getPicklistLabelData(
            dataSimpleEmpJobFD[0].locationNav.customString2
          );

          if (regionArray && regionArray.length !== 0) {
            regionName = await getCurrentLabel(regionArray, currentLanguage);
            if (regionName === null) {
              regionName = "";
            }
          } else {
            regionName = "";
            console.error("Region Data Not Available from PickListLabel");
          }
        } */ else {
          regionName = "*Unspecified*";
          console.error("Region Data Not Available from PickListLabel");
        }

        //REGION DANGER COMMENT(regionPlaceHolder3)
        let customStrVal = '';
        for (let i = 0; i < uniqueInsideWorkData.length; i++) {
          let customStr = uniqueInsideWorkData[i].locationNav.customString3;
          let dangerArr = await getPicklistLabelData(
            customStr
          );
          let dangerOptionCheck = await getDangerOptionLabel(dangerArr);
          if (dangerOptionCheck == true) {
            customStrVal = true;
          }
        }
        if (customStrVal == true) {
          // dangerCommentYesOrNo = 'Yes';
          // dangerComment = `${locali18nData.regionPlaceHolder3} ${dangerCommentYesOrNo}`;
          dangerComment = `${locali18nData.regionPlaceHolder3Yes}`;
        } else {
          if (dataSimpleEmpJobFD[0].locationNav.customString3 !== null) {
            dangerArray = await getPicklistLabelData(
              dataSimpleEmpJobFD[0].locationNav.customString3
            );
            let dangerCommentYesOrNo = null;
            if (dangerArray && dangerArray.length !== 0) {
              dangerCommentYesOrNo = await getCurrentLabel(
                dangerArray,
                currentLanguage
              );
            }
            if (locali18nData.regionPlaceHolder3 && dangerCommentYesOrNo !== null) {
              dangerComment = `${locali18nData.regionPlaceHolder3} ${dangerCommentYesOrNo}`;
            } else {
              dangerComment = "";
              console.error("Danger Comment Not Available from PickListLabel");
            }
          } else {
            dangerComment = "";
            console.error("Danger Comment Not Available from PickListLabel");
          }
        }

        //Employee Class
        const classElements = document.querySelectorAll(".classPlaceHolder");
        if (
          classElements &&
          classElements.length !== 0 &&
          dataSimpleEmpJobFD[0].payGradeNav.externalCode !== null
        ) {
          if (
            currentLanguage === "ar_SA" &&
            dataSimpleEmpJobFD[0].payGradeNav.customString1 !== null
          ) {
            classElements.forEach((element) => {
              element.setAttribute("dir", "rtl");
            });
            currentClassLabel = `${dataSimpleEmpJobFD[0].payGradeNav.customString1}`;
          } else if (
            currentLanguage !== "ar_SA" &&
            dataSimpleEmpJobFD[0].payGradeNav.name !== null
          ) {
            classElements.forEach((element) => {
              element.setAttribute("dir", "ltr");
            });
            currentClassLabel = `${dataSimpleEmpJobFD[0].payGradeNav.name}`;
          } else {
            currentClassLabel = "";
          }
        } else {
          currentClassLabel = "";
        }
      } else {
        regionName = "";
        dangerComment = "";
        currentClassLabel = "";
      }

      if (dataEmpJobFD && dataEmpJobFD.length !== 0) {
        dataEmppJob = dataEmpJobFD;
        dataEmppJob.sort(
          (a, b) =>
            new Date(convertToDateString(b.startDate)) -
            new Date(convertToDateString(a.startDate))
        );

        // //POSITION
        // if (dataEmppJob[0].positionNav !== null) {
        //   if (dataEmppJob[0].positionNav.externalName_ar_SA !== null) {
        //     positionInArabic = dataEmppJob[0].positionNav.externalName_ar_SA;
        //   } else {
        //     positionInArabic = "";
        //   }
        //   if (dataEmppJob[0].positionNav.jobTitle !== null) {
        //     positionInEnglish = dataEmppJob[0].positionNav.jobTitle;
        //   } else {
        //     positionInEnglish = "";
        //   }
        // } else {
        //   positionInArabic = "";
        //   positionInEnglish = "";
        // }
      } else {
        console.error("Error: Emp Job Data is not available.");
        positionInArabic = "";
        positionInEnglish = "";
      }

      //Position

      const primaryItem = dataEmpJobDetailed.find(item => item.isPrimary);

      if (primaryItem) {
        const validJob = primaryItem.jobInfoNav.find(job => job.emplStatus !== '29459');

        if (validJob && validJob.positionNav) {
          positionInArabic = validJob.positionNav.externalName_ar_SA || "";
          positionInEnglish = validJob.positionNav.jobTitle || "";
        }
      }

      // const positionTitles = [];

      // dataEmpJobDetailed.forEach(item => {
      //   const isPrimary = item.isPrimary;

      //   item.jobInfoNav.forEach(job => {
      //     if (job.emplStatus !== '29459') {
      //       const positionNav = job.positionNav || {};

      //       let positionInArabic = positionNav.externalName_ar_SA || "";
      //       let positionInEnglish = positionNav.jobTitle || "";

      //       if (isPrimary) {
      //         positionInArabic = `*${positionInArabic}`;
      //         positionInEnglish = `*${positionInEnglish}`;
      //       }

      //       positionTitles.push({
      //         positionInArabic,
      //         positionInEnglish
      //       });
      //     }
      //   });
      // });

      // const STAR = "⭐ ";

      // const sortedPositions = [...positionTitles].sort((a, b) => {
      //   const aIsPrimary = a.positionInArabic.startsWith("*") ? -1 : 1;
      //   const bIsPrimary = b.positionInArabic.startsWith("*") ? -1 : 1;
      //   return aIsPrimary - bIsPrimary;
      // });

      // const multiplePositions = sortedPositions.length > 1;

      // positionInArabic = sortedPositions
      //   .map(pos => {
      //     const isPrimary = pos.positionInArabic.startsWith("*");
      //     const cleanTitle = isPrimary ? pos.positionInArabic.substring(1) : pos.positionInArabic;
      //     return isPrimary && multiplePositions ? STAR + cleanTitle : cleanTitle;
      //   })
      //   .filter(Boolean)
      //   .join("\n");

      // positionInEnglish = sortedPositions
      //   .map(pos => {
      //     const isPrimary = pos.positionInEnglish.startsWith("*");
      //     const cleanTitle = isPrimary ? pos.positionInEnglish.substring(1) : pos.positionInEnglish;
      //     return isPrimary && multiplePositions ? STAR + cleanTitle : cleanTitle;
      //   })
      //   .filter(Boolean)
      //   .join("\n");

      let countryNameRegion;
      if (dataUser && dataUser.length !== 0) {
        if (dataUser[0].country !== null) {
          countryNameRegion = dataUser[0].country;
        } else {
          countryNameRegion = "";
          console.error("Country Data Not Available.");
        }
      } else {
        countryNameRegion = "";
        console.error("Country Data Not Available.");
      }

      let regionComment;
      /*
      if (countryNameRegion === "" || regionName === "") {
        regionComment = "";
        console.error("Country Data Not Available.");
      } else if (countryNameRegion === "United Arab Emirates") {
        regionComment = locali18nData.regionPlaceHolder2No;
      } else {
        regionComment = locali18nData.regionPlaceHolder2Yes;
      }
      */

      let outsideVar = '';
      for (let i = 0; i < uniqueInsideWorkData.length; i++) {
        let extCode = uniqueInsideWorkData[i].locationNav.externalCode;
        if (["0101", "0102", "0103", "0104", "0105", "0106", "0107", "0108"].includes(extCode) == false) {
          outsideVar = "Yes";
          break;
        }
      }

      if (outsideVar == 'Yes') {
        regionComment = locali18nData.regionPlaceHolder2Yes;
      } else {
        regionComment = locali18nData.regionPlaceHolder2No;
      }

      const regionPlaceHolder2Elements = document.querySelectorAll(
        ".regionPlaceHolder2"
      );
      if (
        regionPlaceHolder2Elements &&
        regionPlaceHolder2Elements.length !== 0
      ) {
        regionPlaceHolder2Elements.forEach((element) => {
          element.innerText = regionComment;
        });
      }

      const regionPlaceHolder3Elements = document.querySelectorAll(
        ".regionPlaceHolder3"
      );
      if (
        regionPlaceHolder3Elements &&
        regionPlaceHolder3Elements.length !== 0
      ) {
        regionPlaceHolder3Elements.forEach((element) => {
          element.innerText = dangerComment;
        });
      }

      //*******************PHONE EMAIL DATA*************************/
      let phoneNumber, email;
      /*
      if (dataEmpPhone && dataEmpPhone.length !== 0) {
        if (
          dataEmpPhone[0].countryCode !== null &&
          dataEmpPhone[0].phoneNumber !== null
        ) {
          phoneNumber = `(${dataEmpPhone[0].countryCode}) ${dataEmpPhone[0].phoneNumber}`;
        } else if (
          dataEmpPhone[0].countryCode === null &&
          dataEmpPhone[0].phoneNumber !== null
        ) {
          phoneNumber = `${dataEmpPhone[0].phoneNumber}`;
        } else {
          phoneNumber = "";
          console.error("Phone Data Not Available");
        }
      } else {
        phoneNumber = "";
        console.error("Phone Data Not Available");
      }
        */
      if (dataEmpPhone && dataEmpPhone.length !== 0) {
        // Find the object with phoneType 29421
        const phoneData = dataEmpPhone.find(
          (phone) => phone.phoneType === "29421"
        );

        if (phoneData) {
          if (
            phoneData.countryCode !== null &&
            phoneData.phoneNumber !== null
          ) {
            phoneNumber = `(${phoneData.countryCode}) ${phoneData.phoneNumber}`;
          } else if (
            phoneData.countryCode === null &&
            phoneData.phoneNumber !== null
          ) {
            phoneNumber = `${phoneData.phoneNumber}`;
          } else {
            phoneNumber = "";
            console.error("Phone Data Not Available");
          }
        } else {
          phoneNumber = "";
          console.error("Phone Type 29421 Not Found");
        }
      } else {
        phoneNumber = "";
        console.error("Phone Data Not Available");
      }

      if (dataEmpEmail && dataEmpEmail.length !== 0) {
        if (dataEmpEmail[0].emailAddress !== null) {
          email = dataEmpEmail[0].emailAddress;
        } else {
          email = "";
          console.error("Email Data Not Available");
        }
      } else {
        email = "";
        console.error("Email Data Not Available");
      }

      //*******************Number Of Years Working*************************/
      //Number of Years Working
      let numberOfYearsNew;
      if (
        uniqueInsideWorkData &&
        uniqueInsideWorkData.length !== 0 &&
        currentLanguage === "ar_SA"
      ) {
        let len = uniqueInsideWorkData.length;
        let formattedDate1 = convertToDateString(
          uniqueInsideWorkData[len - 1].startDate
        );
        let earliestDate = new Date(formattedDate1);
        let latestDate = new Date();
        if (earliestDate && latestDate) {
          numberOfYearsNew = calculateYearsBetweenDates(
            earliestDate,
            latestDate
          );
          numberOfYearsNew = Math.floor(numberOfYearsNew);
          const elements = document.querySelectorAll(".noOfYearsPlaceHolder");
          elements.forEach((element) => {
            element.setAttribute("dir", "rtl");
          });
          numberOfYearsNew = numberOfYearsNew + " " + "سنوات";
          numberOfYearsNew = `(${numberOfYearsNew})`;
        } else {
          numberOfYearsNew = "";
        }
      } else if (
        uniqueInsideWorkData &&
        uniqueInsideWorkData.length !== 0 &&
        currentLanguage !== "ar_SA"
      ) {
        let len = uniqueInsideWorkData.length;
        let formattedDate1 = convertToDateString(
          uniqueInsideWorkData[len - 1].startDate
        );
        let earliestDate = new Date(formattedDate1);
        let latestDate = new Date();
        if (earliestDate && latestDate) {
          numberOfYearsNew = calculateYearsBetweenDates(
            earliestDate,
            latestDate
          );
          numberOfYearsNew = Math.floor(numberOfYearsNew);
          const elements = document.querySelectorAll(".noOfYearsPlaceHolder");
          elements.forEach((element) => {
            element.setAttribute("dir", "ltr");
          });
          numberOfYearsNew = numberOfYearsNew + " " + "years";
          numberOfYearsNew = `(${numberOfYearsNew})`;
        } else {
          numberOfYearsNew = "";
        }
      } else {
        numberOfYearsNew = "";
      }

      let newStr;
      let imageSr = "";
      if (photoData && photoData.length !== 0) {
        const lenn = photoData.length;
        let targetWidth = 0;
        let photoObj = null;
        for (let i = 0; i < lenn; i++) {
          if (photoData[i].width > targetWidth && photoData[i].photo != null && photoData[i].height < 236) {
            photoObj = photoData[i];
            targetWidth = photoData[i].width;
          }
        }
        if (photoObj !== null) {
          newStr = photoObj.photo.replace(/_/g, "/").replace(/-/g, "+");
          imageSr = `data:${photoObj.mimeType};base64,${newStr.replace(/(?:\\[rn])+/g, "")}`;
        } else if (
          dataPerPersonal &&
          dataPerPersonal[0].gender !== null &&
          dataPerPersonal[0].nationality !== null
        ) {
          if (
            dataPerPersonal[0].gender === "M" &&
            dataPerPersonal[0].nationality === "ARE"
          ) {
            imageSr = "./images/avatar-male-E.webp";
          } else if (
            dataPerPersonal[0].gender === "F" &&
            dataPerPersonal[0].nationality === "ARE"
          ) {
            imageSr = "./images/avatar-female-E.webp";
          } else if (
            dataPerPersonal[0].gender === "M" &&
            dataPerPersonal[0].nationality !== "ARE"
          ) {
            imageSr = "./images/avatar-male-NE.png";
          } else if (
            dataPerPersonal[0].gender === "F" &&
            dataPerPersonal[0].nationality !== "ARE"
          ) {
            imageSr = "./images/avatar-female-NE.png";
          }
          console.error("Employee Photo Not Available");
        }
      } else if (
        dataPerPersonal &&
        dataPerPersonal[0].gender !== null &&
        dataPerPersonal[0].nationality !== null
      ) {
        if (
          dataPerPersonal[0].gender === "M" &&
          dataPerPersonal[0].nationality === "ARE"
        ) {
          imageSr = "./images/avatar-male-E.webp";
        } else if (
          dataPerPersonal[0].gender === "F" &&
          dataPerPersonal[0].nationality === "ARE"
        ) {
          imageSr = "./images/avatar-female-E.webp";
        } else if (
          dataPerPersonal[0].gender === "M" &&
          dataPerPersonal[0].nationality !== "ARE"
        ) {
          imageSr = "./images/avatar-male-NE.png";
        } else if (
          dataPerPersonal[0].gender === "F" &&
          dataPerPersonal[0].nationality !== "ARE"
        ) {
          imageSr = "./images/avatar-female-NE.png";
        }
        console.error("Employee Photo Not Available");
      }

      const imageElements = document.querySelectorAll(".employeeImage");
      if (imageElements && imageElements.length !== 0) {
        imageElements.forEach((element) => {
          element.src = imageSr;
        });
      }

      //Employee Name Replace
      const employeeNameElements = document.querySelectorAll(".employeename");
      if (employeeNameElements && employeeNameElements.length !== 0) {
        employeeNameElements.forEach((element) => {
          element.innerText =
            currentLanguage === "ar_SA" ? nameInArabic : nameInEnglish;
        });
      }

      //
      const positionElements = document.querySelectorAll(".position1");
      if (positionElements && positionElements.length !== 0) {
        positionElements.forEach((element) => {
          element.innerText =
            currentLanguage === "ar_SA" ? positionInArabic : positionInEnglish;
        });
      }

      const noOfYearsElements = document.querySelectorAll(
        ".noOfYearsPlaceHolder"
      );
      if (
        numberOfYearsNew &&
        noOfYearsElements &&
        noOfYearsElements.length !== 0
      ) {
        noOfYearsElements.forEach((element) => {
          element.innerText = numberOfYearsNew;
        });
      }

      //*******************DATE OF BIRTH*************************/
      let dateString;
      if (
        perPerson &&
        Array.isArray(perPerson) &&
        perPerson.length > 0 &&
        perPerson[0].dateOfBirth
      ) {
        try {
          let dob = new Date(perPerson[0].dateOfBirth);
          // Ensuring whether the converted date is valid
          if (isNaN(dob.getTime())) {
            throw new Error("Invalid Date of Birth");
          }

          let latestDate = new Date();
          let age = calculateYearsBetweenDates(dob, latestDate);

          // Checking if age calculation resulted in a valid number
          if (isNaN(age) || age < 0) {
            throw new Error("Invalid Age Calculation");
          }

          // Extracting and validate date parts
          let originalDate = perPerson[0].dateOfBirth;
          let parts = originalDate.split("-");
          if (parts.length !== 3) {
            throw new Error("Invalid Date Format");
          }

          let monthNum = Number(parts[1]);
          if (isNaN(monthNum) || monthNum < 1 || monthNum > 12) {
            throw new Error("Invalid Month in Date");
          }

          let monthStr = getMonthName(monthNum - 1); // Getting month name (0-indexed)
          let formattedDate = `${parts[2]} ${monthStr} ${parts[0]}`;

          const elements = document.querySelectorAll(".dob");
          if (currentLanguage !== "ar_SA") {
            elements.forEach((element) => element.setAttribute("dir", "ltr"));
            dateString = `${formattedDate} (${Math.floor(age)} years)`;
          } else {
            elements.forEach((element) => element.setAttribute("dir", "rtl"));
            dateString = `${formattedDate} (${Math.floor(age)} عام)`;
          }
        } catch (error) {
          console.error("Error processing date of birth:", error.message);
          dateString = "";
        }
      } else {
        dateString = "";
        console.error("PerPerson Data not available.");
      }

      const dobElements = document.querySelectorAll(".dob");
      if (dobElements && dobElements.length !== 0) {
        dobElements.forEach((element) => {
          element.innerText = dateString;
        });
      }

      //*******************MARITAL STATUS*************************/
      const maritalStatusElements = document.querySelectorAll(
        ".maritalStatusPlaceHolder"
      );
      if (maritalStatusElements && maritalStatusElements.length !== 0) {
        maritalStatusElements.forEach((element) => {
          element.innerText = maritalStatusString;
        });
      }
      //regionPlaceHolder1
      const regionElements = document.querySelectorAll(".regionPlaceHolder1");
      if (regionElements && regionElements.length !== 0) {
        regionElements.forEach((element) => {
          element.innerText = regionName;
        });
      }

      const classElements = document.querySelectorAll(".classPlaceHolder");
      if (classElements && classElements.length !== 0) {
        classElements.forEach((element) => {
          element.innerText = currentClassLabel;
        });
      }

      const contactElements = document.querySelectorAll(".phonePlaceHolder");
      if (contactElements && contactElements.length !== 0) {
        contactElements.forEach((element) => {
          element.innerText = phoneNumber;
        });
      }

      const emailElements = document.querySelectorAll(".emailPlaceHolder");
      if (emailElements && emailElements.length !== 0) {
        emailElements.forEach((element) => {
          element.innerText = email;
        });
      }

      const motherToungeElements = document.querySelectorAll(".mother-tounge");
      if (motherToungeElements && motherToungeElements.length !== 0) {
        motherToungeElements.forEach((element) => {
          if (currentLanguage === "en_US") {
            element.setAttribute("dir", "ltr");
          } else {
            element.setAttribute("dir", "rtl");
          }
          element.innerText = motherToungeLabel;
        });
      }
      const motherToungeTagElements =
        document.querySelectorAll(".mother-tounge-tag");
      if (motherToungeTagElements && motherToungeTagElements.length !== 0) {
        motherToungeTagElements.forEach((element) => {
          element.innerText = motherToungeTag;
        });
      }

      //ENGLISH LANGUAGE
      const containers = document.querySelectorAll(".languageContainer");

      for (const container of containers) {
        container.style.display = "grid";
        container.style.gridTemplateColumns = "repeat(3, 1fr)";
        container.style.gap = "16px";
        container.style.padding = "20px";

        let hasEnglish = false;

        if (Array.isArray(dataLanguageScore) && dataLanguageScore.length > 0) {
          for (const lang of dataLanguageScore) {
            const sCode = lang.languageNav.mdfExternalCode.toLowerCase();

            // If mother tounge, remove score
            if (dataPerPersonal[0].nationality.toUpperCase() === 'ARE' && sCode.toLowerCase() === 'ar') {
              continue;
            }
            const nameList = await getPicklistValueV2Data(sCode);
            const nameItem = nameList?.[0];

            const nameTranslated = currentLanguage === "ar_SA"
              ? nameItem?.label_ar_SA || sCode
              : nameItem?.label_en_US || sCode;

            const overallScoreLabelText = currentLanguage === "ar_SA" ? "المجموع الكلي" : "Overall Score";
            const certificateLabel = currentLanguage === "ar_SA" ? "الشهادة" : "Certificate";

            let scoreSection = "";
            let overallScore = "";
            let certificateSection = "";

            if (sCode === "en") {
              hasEnglish = true;

              const langScore = lang.Overall_Score;

              if (dataLanguageOverAllScore[0].cust_tocust_Eng_Lang_Result[0]) {
                overallScore = dataLanguageOverAllScore[0].cust_tocust_Eng_Lang_Result[0].cust_Overall_ScoreNav[0];
              }

              if (langScore) {
                scoreSection += `<div style="font-size:14px;color:#333">${overallScoreLabelText}: ${langScore}</div>`;
              }
              if (overallScore) {
                scoreSection += `<div style="font-size:14px;color:#333">${overallScoreLabelText}: ${overallScore}</div>`;
              }

              const certificate = currentLanguage === "ar_SA"
                ? lang.CertificateNav?.picklistLabels?.find(label => label.locale === "ar_SA")?.label
                : lang.CertificateNav?.picklistLabels?.find(label => label.locale === "en_US")?.label;

              if (certificate) {
                certificateSection = `
            <div style="margin-top:8px; font-size:13px; color:#444;">
              <div><strong>${certificateLabel}:</strong> ${certificate}</div>
            </div>`;
              }
            } else {
              // "Non-English"
              if (lang.Overall_Score) {
                scoreSection = `<div style="font-size:14px;color:#333">${overallScoreLabelText}: ${lang.Overall_Score}</div>`;
              }

            }

            const card = document.createElement("div");
            card.className = "inner-tag1";

            Object.assign(card.style, {
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              border: "1px solid #ccc",
              padding: "10px",
              borderRadius: "8px",
              backgroundColor: "#f9f9f9",
              width: "100%",
              boxSizing: "border-box"
            });

            card.innerHTML = `
        <div class="ilts1 common">
          <div class="engLanguage" style="font-weight:bold;font-size:16px">${nameTranslated}</div>
          ${scoreSection}
          ${certificateSection}
        </div>
        <div class="inner-tag1-image" style="height:40px; display:flex; flex-direction:column; align-items:center;">
          <div class="footer-image1-tag" style="font-weight:bold;margin-bottom:5px;">${sCode.toUpperCase()}</div>
          <img width="45px" src="./images/messageBox.webp" />
        </div>
      `;
            container.appendChild(card);
          }
        }
        if (!hasEnglish && dataLanguageOverAllScore) {
          const sCode = "en";

          if (dataLanguageOverAllScore[0].cust_tocust_Eng_Lang_Result) {
            const overallScore = dataLanguageOverAllScore[0].cust_tocust_Eng_Lang_Result[0].cust_Overall_ScoreNav[0];
          }
          const nameList = await getPicklistValueV2Data(sCode);
          const nameItem = nameList?.[0];

          const nameTranslated = currentLanguage === "ar_SA"
            ? nameItem?.label_ar_SA || sCode
            : nameItem?.label_en_US || sCode;

          const overallScoreLabelText = currentLanguage === "ar_SA" ? "المجموع الكلي" : "Overall Score";
          const certificateLabel = currentLanguage === "ar_SA" ? "الشهادة" : "Certificate";

          const scoreSection = `<div style="font-size:14px;color:#333">${overallScoreLabelText}: ${overallScore}</div>`;

          const certificate = currentLanguage === "ar_SA"
            ? dataLanguageCertificate?.picklistLabels?.find(label => label.locale === "ar_SA")?.label
            : dataLanguageCertificate?.picklistLabels?.find(label => label.locale === "en_US")?.label;

          const certificateSection = certificate ? `
      <div style="margin-top:8px; font-size:13px; color:#444;">
        <div><strong>${certificateLabel}:</strong> ${certificate}</div>
      </div>` : "";

          const card = document.createElement("div");
          card.className = "inner-tag1";

          Object.assign(card.style, {
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            border: "1px solid #ccc",
            padding: "10px",
            borderRadius: "8px",
            backgroundColor: "#f9f9f9",
            width: "100%",
            boxSizing: "border-box"
          });

          card.innerHTML = `
      <div class="ilts1 common">
        <div class="engLanguage" style="font-weight:bold;font-size:16px">${nameTranslated}</div>
        ${scoreSection}
        ${certificateSection}
      </div>
      <div class="inner-tag1-image" style="height:40px; display:flex; flex-direction:column; align-items:center;">
        <div class="footer-image1-tag" style="font-weight:bold;margin-bottom:5px;">${sCode.toUpperCase()}</div>
        <img width="45px" src="./images/messageBox.webp" />
      </div>
    `;
          container.appendChild(card);
        }
      }


      // const engScoreElements = document.querySelectorAll(".engScore");
      // let engScore = null;

      // if (dataLanguageScore) {
      //   engScore = dataLanguageScore[0].cust_Language_Score;
      // }

      // if (engScore !== null) {
      //   engScoreElements.forEach((element) => {
      //     if (currentLanguage === "en_US") {
      //       element.setAttribute("dir", "ltr");
      //       element.innerText = `Score: ${engScore}`;
      //     } else {
      //       element.setAttribute("dir", "rtl");
      //       element.innerText = `النقاط: ${engScore}`;
      //     }
      //   });
      // } else {
      //   engScoreElements.forEach((element) => {
      //     element.innerText = "";
      //   });
      // }

      //*******************Talents Survey*************************/
      console.log(talentData);
      const talentsData = talentData;
      if (talentsData && talentsData.length !== 0) {
        const talentHeading = document.querySelector(".talentHeading");
        const talentArrowTable = document.querySelector(".talentArrowTable");
        const talentArrowHorizontalTable = document.querySelector(
          ".talentArrowHorizontalTable"
        );
        talentHeading.classList.remove("displayNone");
        talentArrowTable.classList.remove("displayNone");
        talentArrowHorizontalTable.classList.remove("displayNone");
        if (talentsData[0].cust_nineboxcategorization == "Potential Performer") {
          document.querySelector('.tl-td1 .circleDot').classList.remove("displayNone");
        } else if (talentsData[0].cust_nineboxcategorization == "Emerging Talent") {
          document.querySelector('.tl-td2 .circleDot').classList.remove("displayNone");
        } else if (talentsData[0].cust_nineboxcategorization == "Top Talent") {
          document.querySelector('.tl-td3 .circleDot').classList.remove("displayNone");
        } else if (talentsData[0].cust_nineboxcategorization == "Inconsistent Performer") {
          document.querySelector('.tl-td4 .circleDot').classList.remove("displayNone");
        } else if (talentsData[0].cust_nineboxcategorization == "Core Performer") {
          document.querySelector('.tl-td5 .circleDot').classList.remove("displayNone");
        } else if (talentsData[0].cust_nineboxcategorization == "Rising Talent") {
          document.querySelector('.tl-td6 .circleDot').classList.remove("displayNone");
        } else if (talentsData[0].cust_nineboxcategorization == "Talent Risk") {
          document.querySelector('.tl-td7 .circleDot').classList.remove("displayNone");
        } else if (talentsData[0].cust_nineboxcategorization == "Effective Performer") {
          document.querySelector('.tl-td8 .circleDot').classList.remove("displayNone");
        } else if (talentsData[0].cust_nineboxcategorization == "Valued Performer") {
          document.querySelector('.tl-td9 .circleDot').classList.remove("displayNone");
        }
      }
      //*******************Assessment Survey*************************/
      let percentageScore = 0;
      const AssessmentSumrHeading = document.querySelector(
        ".AssessmentSumrHeading"
      );
      const AssessmentSumrData = document.querySelector(".AssessmentSumrData");
      const AssessmentCircle = document.querySelector(".AssessmentCircle");

      const dataAssessmentSurvey = dataAssessmentSurveyFD;
      if (dataAssessmentSurvey && dataAssessmentSurvey.length !== 0) {
        AssessmentSumrHeading.classList.remove("displayNone");
        AssessmentSumrData.classList.remove("displayNone");
        AssessmentCircle.classList.remove("displayNone");
        console.log("dataAssessmentSurvey ali==>", dataAssessmentSurvey);

        // Dynamic Graph
        // Example dataset: Labels and corresponding values
        const data = [
          { label: "Label 1  Label 1", value: 5 },
          { label: "Label 2", value: 4 },
          { label: "Label 3", value: 3 },
          { label: "Label 4", value: 2 },
          { label: "Label 5", value: 1 },
          { label: "Label 6", value: 2 },
          { label: "Label 7", value: 3 },
          { label: "Label 8", value: 4 },
        ];
        let divider = 0;
        // Function to generate bars dynamically
        function generateBars(data) {
          const chart = document.getElementById("chart");
          chart.innerHTML = ""; // Clear existing bars if any

          data.forEach((item) => {
            divider = divider + 5;
            let score = item.cust_Rating;
            // let score = item.value;
            percentageScore = percentageScore + Number(score);
            // Create container for each bar
            const barContainer = document.createElement("div");
            barContainer.className = "barr-container";

            // Create label
            const label = document.createElement("span");
            label.className = "labell";
            label.textContent = item.cust_CompetencyNameNav[0].label_en_US;
            // label.textContent = item.label;

            // Create bar
            const barr = document.createElement("div");
            barr.className = "barr";
            barr.style.width = `${item.cust_Rating * 10}%`;
            barr.setAttribute("data-value", `${item.cust_Rating}`);
            // barr.style.width = `${item.value * 20}%`;
            // barr.setAttribute("data-value", `${item.value}`);

            // Append label and bar to container
            barContainer.appendChild(label);
            barContainer.appendChild(barr);

            // Append container to chart
            chart.appendChild(barContainer);
          });
        }

        // Generate bars dynamically
        generateBars(dataAssessmentSurvey);
        // generateBars(data);

        let overAllPercentage = Math.floor((percentageScore / divider) * 100);
        updateCircle(overAllPercentage);
      } else {
        console.error("Error: Assessment Survey Data Not Available.");
      }
      const container2 = document.querySelector(".container2");
      if (
        (payPayGradeUnique && payPayGradeUnique.length > 0) ||
        (dataAssessmentSurvey && dataAssessmentSurvey.length > 0) ||
        (talentsData && talentsData.length > 0)
      ) {

        container2.classList.remove("displayNone");
      } else {
        // Check if the element exists before removing
        if (container2) {
          container2.remove();
          console.log("Element removed from the DOM.");
        } else {
          console.error("Error:Element not found.");
        }
      }
    } else {
      console.error(
        "Error: locali18nData is not available or headers6 is undefined."
      );
    }
  } catch (error) {
    console.error("Error replacing placeholders:", error);
  }
}

//**************************OVERLAY DISPLAY*********************//
const loadingOverlay = document.querySelector("#loadingOverlay");
function showLoadingOverlay(documentType) {
  if (currentLanguage === "ar_SA") {
    loadingOverlay.innerText = `...جارٍ إنشاء ملف ${documentType} برجاء الانتظار`;
  } else {
    loadingOverlay.innerText = `Generating ${documentType}, please wait...`;
  }
  loadingOverlay.style.display = "block";
}

function hideLoadingOverlay() {
  loadingOverlay.style.display = "none";
}

const btnPdf = document.querySelector(".btnPdf");
btnPdf.addEventListener("click", function (e) {
  e.preventDefault();
  showLoadingOverlay("PDF"); // Showing the loading overlay
  convertToPdf().finally(() => {
    hideLoadingOverlay(); // Hiding the loading overlay once PDF is generated
  });
});

//******************LANGUAGE TRANSLATION*************************//
function toggleDirection() {
  const subDetail10 = document.querySelector(".sub-detail1-0");

  if (subDetail10) {
    if (currentLanguage === "en_US") {
      subDetail10.classList.remove("sub-detail1-0-direction-ar");
      subDetail10.classList.add("sub-detail1-0-direction-en");
    } else {
      subDetail10.classList.remove("sub-detail1-0-direction-en");
      subDetail10.classList.add("sub-detail1-0-direction-ar");
    }
  }
}
async function updateLanguageToArabic() {
  const fullPageSpinner = document.querySelector(".spinnerFullpage");
  fullPageSpinner.classList.remove("displayNone");

  await Promise.all([
    await generatePage1(),
    await generatePage2(),
    replacePlaceholdersWithSFData(currentUserId),
    replacePlaceholdersWithLocalData(),
  ]);

  // Selecting all elements with the class "details"
  const elements = document.querySelectorAll(".details");
  elements.forEach((element) => {
    element.setAttribute("dir", "rtl");
  });

  toggleDirection();
  fullPageSpinner.classList.add("displayNone");
}

async function updateLanguageToEnglish() {
  const fullPageSpinner = document.querySelector(".spinnerFullpage");
  fullPageSpinner.classList.remove("displayNone");

  await Promise.all([
    await generatePage1(),
    await generatePage2(),
    replacePlaceholdersWithSFData(currentUserId),
    replacePlaceholdersWithLocalData(),
  ]);

  const elements = document.querySelectorAll(".details");
  elements.forEach((element) => {
    element.setAttribute("dir", "ltr");
  });

  toggleDirection();

  fullPageSpinner.classList.add("displayNone");
}

//*******************PROFILE GENERATION**********************/
let currentUserId;
async function generateProfileMain(userIdd) {
  const pdfDiv = document.querySelector(".pdf-main-container");
  const fullPageSpinner = document.querySelector(".spinnerFullpage");

  const dat = await getSimpleEmpJob(userIdd);

  if (dat === undefined) {
    alert("Could Not Establish Connection to Backend Server!!");
    return;
  }

  if (dat && dat.length !== 0) {
    fullPageSpinner.classList.remove("displayNone");
    currentUserId = dat[0].userId;

    if (currentUserId) {
      await fetchAllSFDatas(currentUserId);
    } else {
      alert(
        `Data for Employee with Employee-ID: ${userIdd} not found! Please update data`
      );
      window.location.href = `index.html`;
    }

    if (currentLanguage === "en_US") {
      await updateLanguageToEnglish();
    } else if (currentLanguage === "ar_SA") {
      await updateLanguageToArabic();
    }
    fullPageSpinner.classList.add("displayNone");
    pdfDiv.classList.remove("displayNone");
  } else {
    alert(
      "Either Employee with this Employee-ID does not exist or data for this Employee is not available! Please Enter A correct Employee-Id or Update data"
    );
    window.location.href = `indexAdmin.html`;
  }
}

const empData = JSON.parse(window.name);

let currentEmployeeID = empData.employeeProfileCurrentEmployeeID;
console.log("currentEmployee==>", currentEmployeeID);
if (currentEmployeeID) {
  generateProfileMain(currentEmployeeID);
} else {
  console.error("Employee ID Not Found!!!");
  alert("Employee ID Not Found!!! Not allowed to access this Page directly");
  window.location.href = `indexAdmin.html`;
}

const backBtn = document.querySelector(".back");
backBtn.addEventListener("click", async function (event) {
  event.preventDefault();

  window.location.href = `indexAdmin.html`;
});

document.addEventListener("contextmenu", (e) => {
  e.preventDefault();
  return false;
});

document.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.keyCode === 123) {
    e.stopPropagation();
    e.preventDefault();
  }
});
