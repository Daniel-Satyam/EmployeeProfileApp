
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
    console.log("JWT Token fetched successfully:", response.data.access_token);
    return response.data.access_token;
  } catch (error) {
    console.error("Error fetching JWT token:", error);
    throw error;
  }
}



async function getUserEmailData(email) {
  try {
    const bToken = await fetchJwtToken(oauthUrl, oauthClient, oauthSecret);
    // console.log("Bearer token getUserEmailData==>", bToken);

    const config = {
      headers: { Authorization: `Bearer ${bToken}` },
    };
    const url = `${serverBaseUrl}/serviceCatalog/User?$format=json&$filter=email eq '${email}'`;
    const response = await axios.get(url, config);
   
    if (
      response.data.value &&
      response.data.value.length !== 0 &&
      response.data.value[0].userId !== null
    ) {
      // localStorage.setItem(
      //   "comprehensiveEmployeeProfileCurrentEmployeeID",
      //   response.data.value[0].userId
      // );
      return response.data.value[0].userId;
    }

    return null;
  } catch (error) {
    console.error("Error fetching data:", error);
  }
}

async function getCurrentUserData() {
  let myPath = window.location.pathname;
  let myPathWithoutFile = myPath.substring(0, myPath.lastIndexOf("/"));
  try {
    const res = await fetch(myPathWithoutFile + "/user-api/currentUser");
    const user = await res.json();
    console.log(`First Name:- ${user.firstname}`);
    console.log(`Last Name:- ${user.lastname}`);
    console.log(`Email:- ${user.email}`);
    console.log(`Scopes:- ${user.scopes}`);
    // Use JSON.stringify to see the entire user object as a string
    // console.log(`User: ${JSON.stringify(user, null, 2)}`);
    return [user.email, user.scopes];
  } catch (error) {
    console.error("Error fetching user data:", error);
  }
}

//****************************Language Selection************************//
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

function updatePageContent(lang) {
  if (lang === "ar") {
    loginPageName.innerText = "الملف الشخصي للموظف";
    empHead.innerText = "الرجاء تحديد خيار:";
    radioBtn.innerText = "تقديم";
    radio1.innerHTML =
      '<input type="radio" name="options" value="1" /> ملف شامل';
    radio2.innerHTML =
      '<input type="radio" name="options" value="2" /> الملف الشخصي دون خبرة سابقة';
    radio3.innerHTML =
      '<input type="radio" name="options" value="3" /> الملف الشخصي بدون خبرة سابقة وبدون كفاءات وتقييم مركزي';
    central.classList.replace("centralInputEng", "centralInputArb");
    empHead.classList.replace("empHeadingEng", "empHeadingArb");
    langChange.classList.replace("langChangerEng", "langChangerArb");
  } else {
    loginPageName.innerText = "Employee Profile";
    empHead.innerText = "Please select an option:";
    radioBtn.innerText = "Submit";
    radio1.innerHTML =
      '<input type="radio" name="options" value="1" /> Comprehensive Profile';
    radio2.innerHTML =
      '<input type="radio" name="options" value="2" /> Profile Without Previous Experience';
    radio3.innerHTML =
      '<input type="radio" name="options" value="3" /> Profile Without Previous Experience and Without Competencies and Central Appraisal';
    central.classList.replace("centralInputArb", "centralInputEng");
    empHead.classList.replace("empHeadingArb", "empHeadingEng");
    langChange.classList.replace("langChangerArb", "langChangerEng");
  }
}

function arabicBtnClicked() {
  currentLanguage = "ar_SA";
  localStorage.setItem(
    "currentSelectedLanguageForEmployeeProfile",
    currentLanguage
  );
  // updatePageContent("ar");
}

function englishBtnClicked() {
  currentLanguage = "en_US";
  localStorage.setItem(
    "currentSelectedLanguageForEmployeeProfile",
    currentLanguage
  );
  // updatePageContent("en");
}

async function renderPage(scope) {
  
  // TEST(Check for scope permissions based on option value)
  if (!scope.includes("employeeprofilehr!t287521.employeeProfileAdmin")) {
    //Redirect to his/her own Comprehensive Employee Profile page if the Employee does not have Admin Role.
    window.location.href = `indexEmployee1.html`;
    return;
  }
  
  // Redirect to the ADMIN page if the user has "Admin Role".
  window.location.href = `indexAdmin.html`;
  return;
}

async function initializePage() {
  try {
    
    let [email, scope] = await getCurrentUserData();
    let globalScope = "NotAllowed";
    //TEST
    if (scope.includes("employeeprofilehr!t287521.employeeProfileAdmin")) {
      globalScope = "Allowed";
    } else {
      globalScope = "NotAllowed";
    }
    
    if (email) {
      const userId = await getUserEmailData(email);
      console.log("user id==>", userId);
      window.name = JSON.stringify({
        comprehensiveEmployeeProfileCurrentEmployeeID: userId,
        scope: globalScope,
      });
    
      renderPage(scope);
    } else {
      alert("Unable to Find Data For Current Logged in Employee.");
    }
  } catch (error) {
    console.error("Initialization failed:", error);
  }
}

const btnEng = document.querySelector(".btnEng");
const btnArb = document.querySelector(".btnArb");
btnArb.addEventListener("click", (e) => {
  e.preventDefault();
  arabicBtnClicked();
  initializePage();
});

btnEng.addEventListener("click", (e) => {
  e.preventDefault();
  englishBtnClicked();
  initializePage();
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