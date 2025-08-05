const userInfo = async (req) => {
    console.log("inside user Info")
    const oPayload = {};
    oPayload.fName = req.req.authInfo.getGivenName();
    oPayload.lName = req.req.authInfo.getFamilyName();
  
    if (req.user.is("employeeProfileHR")) {
      oPayload.isEmployeeProfileHR = true;
    } else {
      oPayload.isEmployeeProfileHR = false;
    }
  
    oPayload.id = req.user.id;
    oPayload.email = req.req.authInfo.getEmail();
    // oPayload.roles = req.user.roles;
  
    return oPayload;
  };
  
  module.exports = { userInfo };
  