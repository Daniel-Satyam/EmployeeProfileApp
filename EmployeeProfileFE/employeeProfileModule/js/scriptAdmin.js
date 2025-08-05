//TEST
const serverBaseUrl =
  "https://ministry-of-foreign-affairs-and-international-cooperati24fa163e.cfapps.eu10-004.hana.ondemand.com";
let oauthUrl =
  "https://sap-successfactors-workzone-t1-se7r5qlo.authentication.eu10.hana.ondemand.com";

let oauthClient = "sb-employeeProfile-xsuaa!t287521";
let oauthSecret = "82e314b2-73c1-474d-abfb-fb2e826b9a48$X-KeMLVqUBluBs-EfbZ9U2Hy20eSEmT_HLsztkFTGx8=";

let bearerToken; // Global variable to store the token
// Function to fetch the JWT token
async function fetchJwtToken(oauthUrl, oauthClient, oauthSecret) {
  const tokenUrl = `${oauthUrl}/oauth/token?grant_type=client_credentials&response_type=token`;
  const config = {
    headers: {
      Authorization: "Basic " + btoa(`${oauthClient}:${oauthSecret}`),
    },
  };

  try {
    const response = await axios.get(tokenUrl, config);
    // console.log("JWT Token fetched successfully:", response.data.access_token);
    return response.data.access_token;
  } catch (error) {
    console.error("Error fetching JWT token:", error);
    throw error;
  }
}

//*********************Language Changer***************************//
// Detect browser language
let currentLanguage =
  localStorage.getItem("currentSelectedLanguageForEmployeeProfile") ||
  navigator.language ||
  "ar";
let firstTwoChars = currentLanguage.substring(0, 2);
currentLanguage = firstTwoChars === "en" ? "en_US" : "ar_SA";
localStorage.setItem(
  "currentSelectedLanguageForEmployeeProfile",
  currentLanguage
);


const backBtn = document.querySelector(".backBtn");
const loginPageName = document.querySelector(".loginPageName");
const central = document.querySelector(".central");
const submitBtn = document.querySelector(".submitBtn");
const radio1 = document.querySelector(".radio1");
const radio2 = document.querySelector(".radio2");
const radio3 = document.querySelector(".radio3");
const radio4 = document.querySelector(".radio4");
const empHeading = document.querySelector(".empHead");
const employeeIdI = document.querySelector(".employeeIdI");
const inputPlaceHolder = document.querySelector(".input-form");
const employeeIdInput = document.querySelector(".employeeIdInput");
const empIdInput = document.querySelector(".empIdInput");

function updatePageContent(lang) {
  if (lang === "ar") {
    loginPageName.innerText = "الملف الشخصي للموظف";
    empHeading.innerText = "الرجاء تحديد خيار:";
    submitBtn.innerText = "تقديم";
    radio1.innerHTML =
      '<input type="radio" name="options" value="1" /> ملف شامل';
    radio2.innerHTML =
      '<input type="radio" name="options" value="2" /> الملف الشخصي دون خبرة سابقة';
    radio3.innerHTML =
      '<input type="radio" name="options" value="3" /> الملف الشخصي بدون خبرة سابقة وبدون كفاءات وتقييم مركزي';
    radio4.innerHTML =
      '<input type="radio" name="options" value="4" checked /> الملف الأساسي';
    central.classList.replace("centralInputEng", "centralInputArb");
    empHeading.classList.replace("empHeadingEng", "empHeadingArb");
    backBtn.classList.replace("langChangerEng", "langChangerArb");

    loginPageName.innerText = "الملف الشخصي للموظف";
    empHeading.innerText = "تفاصيل الموظف";
    employeeIdI.innerText = "رقم الموظف";
    inputPlaceHolder.placeholder = "أدخل رقم الموظف...";
    // formBtn.innerText = "تقديم";
    // employeeIdInput.setAttribute("dir", "rtl");

    central.classList.remove("centralInputEng");
    central.classList.add("centralInputArb");
    empHeading.classList.remove("empHeadingEng");
    empHeading.classList.add("empHeadingArb");
    empIdInput.classList.remove("employeeIdInputEng");
    empIdInput.classList.add("employeeIdInputArb");
    // langChange.classList.remove("langChangerEng");
    // langChange.classList.add("langChangerArb");
  } else {
    loginPageName.innerText = "Employee Profile";
    empHeading.innerText = "Please select an option:";
    submitBtn.innerText = "Submit";
    radio1.innerHTML =
      '<input type="radio" name="options" value="1" /> Comprehensive Profile';
    radio2.innerHTML =
      '<input type="radio" name="options" value="2" /> Profile Without Previous Experience';
    radio3.innerHTML =
      '<input type="radio" name="options" value="3" /> Profile Without Previous Experience and Without Competencies and Central Appraisal';
    radio4.innerHTML =
      '<input type="radio" name="options" value="4" checked /> Basic Profile';
    central.classList.replace("centralInputArb", "centralInputEng");
    empHeading.classList.replace("empHeadingArb", "empHeadingEng");
    backBtn.classList.replace("langChangerArb", "langChangerEng");
    loginPageName.innerText = "Employee Profile";
    empHeading.innerText = "Employee Profiles";
    employeeIdI.innerText = "Employee ID";
    inputPlaceHolder.placeholder = "Enter Employee ID...";
  }
}

function arabicBtnClicked() {
  currentLanguage = "ar_SA";
  localStorage.setItem(
    "currentSelectedLanguageForEmployeeProfile",
    currentLanguage
  );
  updatePageContent("ar");
}

function englishBtnClicked() {
  currentLanguage = "en_US";
  localStorage.setItem(
    "currentSelectedLanguageForEmployeeProfile",
    currentLanguage
  );
  updatePageContent("en");
}

if (currentLanguage === "en_US") {
  englishBtnClicked();
} else if (currentLanguage === "ar_SA") {
  arabicBtnClicked();
}

async function renderPage() {

  const options = document.getElementsByName("options");
  for (const option of options) {
    if (option.checked) {
      // Redirect to the appropriate page if the user has permission
      window.location.href = `indexAdmin${option.value}.html`;
      return;
    }
  }

  alert("No option selected!! Please Select a Profile Type");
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


    return response.data.value;
  } catch (error) {
    console.error("Error fetching employee job data:", error.message || error);
    return null; // Return null on error so the caller can handle it
  }
}

submitBtn.addEventListener("click", async (e) => {
  e.preventDefault();

  const formInput = document.querySelector("#userId");
  const inputedValue = formInput.value.trim();
  if (inputedValue.length === 0) {
    alert("Please enter Employee ID!!");
    return;
  }

  const dat = await getSimpleEmpJob(inputedValue);

  if (dat === undefined) {
    alert("Could Not Establish Connection to Success Factor!!");
    return;
  }

  if (dat && dat.length !== 0) {
    // Storing a value in localStorage
    window.name = JSON.stringify({
      employeeProfileCurrentEmployeeID: inputedValue,
    });
    renderPage();
  } else {
    alert("Either Employee with this Employee-ID does not exist or data for this Employee is not available! Please Enter A correct Employee-Id or Update data");
  }
  // renderPage();
});

// backBtn.addEventListener("click", (e) => {
//   e.preventDefault();
//   window.location.href = `https://sap-successfactors-workzone-prod-1y4b1r9w.workzonehr.cfapps.eu10.hana.ondemand.com/site#workzone-home&/home`;
// });

backBtn.addEventListener("click", (e) => {
  e.preventDefault();

  const hostname = window.location.hostname;

  if (hostname.includes("t1") || hostname.includes("se7r5qlo")) {
    window.location.href = `https://sap-successfactors-workzone-t1-se7r5qlo.workzonehr.cfapps.eu10.hana.ondemand.com/069ee012-2d4e-40ad-955e-921e21d57960.employeeProfileAppRouter.employeeProfileModule-1.0.0/index.html#usertask-display`;
  } else if (hostname.includes("prod") || hostname.includes("1y4b1r9w")) {
    window.location.href = `https://sap-successfactors-workzone-prod-1y4b1r9w.workzonehr.cfapps.eu10.hana.ondemand.com/5bddb1dc-3d8f-4508-b467-3c6ceec5522e.employeeProfileAppRouter.employeeProfileModule-1.0.0/index.html#display-usertask`;
  }
});

document.addEventListener("contextmenu", (e) => {
  e.preventDefault();
  return false;
});
