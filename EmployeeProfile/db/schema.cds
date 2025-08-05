namespace interviewSchedule.db;

using {sf_api_service} from '../srv/external/sf-api-service';

entity PicklistLabel               as
    projection on sf_api_service.PicklistLabel {
        id,
        optionId,
        locale,
        label
    }

entity PickListValueV2             as
    projection on sf_api_service.PickListValueV2 {
        optionId,
        externalCode,
        label_en_US,
        label_ar_SA
    }

entity PicklistOption              as
    projection on sf_api_service.PicklistOption {
        id,
        mdfExternalCode,
        optionValue,
        status,
        localeLabel,
        picklistLabels,

    }

entity User                        as
    projection on sf_api_service.User {
        userId,
        defaultFullName,
        country,
        email
    }

entity PerPerson                   as
    projection on sf_api_service.PerPerson {
        dateOfBirth,
        countryOfBirth,
        personIdExternal,
        placeOfBirth,
        customDouble1
    }

entity PerPersonal                 as
    projection on sf_api_service.PerPersonal {
        displayName,
        gender,
        customString2,
        personIdExternal,
        maritalStatus,
        maritalStatusNav,
        salutationNav,
        nativePreferredLang,
        nativePreferredLangNav,
        nationality,
        personNav : Association to PerPerson on personNav.personIdExternal = personIdExternal
    }

entity InsideWorkExperience        as
    projection on sf_api_service.Background_InsideWorkExperience {
        userId,
        startDate,
        endDate,
        title
    }


entity OutsideWorkExperience       as
    projection on sf_api_service.Background_OutsideWorkExperience {
        userId,
        endDate,
        employer,
        startTitle,
        startDate,
        businessTypeNav
    }

entity Photo                       as
    projection on sf_api_service.Photo {
        userId,
        photo,
        lastModifiedDateTime,
        mimeType,
        width,
        height
    }


entity Position                    as
    projection on sf_api_service.Position {
        code,
        positionTitle,
        jobTitle,
        employeeClass,
        externalName_ar_SA,
        externalName_defaultValue,
        effectiveStartDate,
        effectiveEndDate,
    }

entity nameTranslation             as
    projection on sf_api_service.FoTranslation {
        foObjectID,
        value_ar_SA,
        value_en_US,
    }

entity EventReasonNav              as
    projection on sf_api_service.FOEventReason {
        externalCode,
        name,
        event,
        objectId,
        nameTranslationNav : Association to nameTranslation on nameTranslationNav.foObjectID = objectId,
    }

entity FOPayGrade                  as
    projection on sf_api_service.FOPayGrade {
        externalCode,
        internalCode,
        startDate,
        endDate,
        customString1,
        name
    }

entity FODepartment                as
    projection on sf_api_service.FODepartment {
        externalCode,
        description_ar_SA,
        description_en_US
    }

entity FOLocation                  as
    projection on sf_api_service.FOLocation {
        externalCode,
        customString2,
        customString3
    }

entity EmpJob                      as
    projection on sf_api_service.EmpJob {
        userId,
        startDate,
        endDate,
        positionEntryDate,
        event,
        position,
        positionNav,
        employeeClass,
        employeeClassNav,
        payGrade,
        payGradeNav    : Association to FOPayGrade on payGradeNav.externalCode = payGrade,
        department,
        departmentNav  : Association to FODepartment on departmentNav.externalCode = payGrade,
        eventReason,
        eventReasonNav : Association to EventReasonNav on eventReasonNav.externalCode = eventReason,
        location,
        locationNav    : Association to FOLocation on locationNav.externalCode = location,
        jobTitle,
        emplStatus
    }

entity SimpleEmpJob                as
    projection on sf_api_service.EmpJob {
        userId,
        startDate,
        endDate,
        positionEntryDate,
        position,
        positionNav,
        employeeClass,
        employeeClassNav,
        payGrade,
        customString123,
        payGradeNav    : Association to FOPayGrade on payGradeNav.externalCode = payGrade,
        department,
        departmentNav  : Association to FODepartment on departmentNav.externalCode = payGrade,
        eventReason,
        eventReasonNav : Association to EventReasonNav on eventReasonNav.externalCode = eventReason,
        location,
        locationNav    : Association to FOLocation on locationNav.externalCode = location,
        jobTitle,
    }

entity Background_Education        as
    projection on sf_api_service.Background_Education {
        userId,
        startDate,
        school,
        degree,
        major,
        degreeNav,
        majorNav,
    }

entity Country                     as
    projection on sf_api_service.Country {
        code,
        externalName_ar_SA,
        externalName_en_US
    }

entity Education                   as
    projection on sf_api_service.cust_QualificationDetails {
        cust_Qualification1_worker,
        externalCode,
        cust_SpecializationNav,
        cust_AcademicDegreeNav,
        cust_AwardedDate,
        cust_Qualification1_effectiveStartDate,
        cust_UniverisytName,
        cust_CountryofUniversity,
        cust_CountryofUniversityNav : Association to Country on cust_CountryofUniversityNav.code = cust_CountryofUniversity,

    }


entity EducationalQualification    as
    projection on sf_api_service.cust_Qualification1 {
        worker,
        cust_toQualificationDetails : Association to Education on cust_toQualificationDetails.cust_Qualification1_worker = worker

    }


entity TrainingNew                 as
    projection on sf_api_service.cust_TrainingCourses {
        externalCode,
        cust_toTrainingDetails
    }

entity Training                    as
    projection on sf_api_service.cust_TrainingCourseDetails {
        cust_CourseName,
        cust_TrainingCourses_externalCode,
        cust_TrainingCourses_effectiveStartDate,
        externalCode,
        cust_StartDate,
        lastModifiedDateTime
    }

entity PerformanceEvaluation       as
    projection on sf_api_service.TrendData_SysOverallPerformance {
        endDate,
        label,
        userId
    }

entity PerformanceEvaluationRating as
    projection on sf_api_service.cust_PerformanceRatingHistory {
        cust_PerformanceHistory_externalCode,
        cust_RatingYear,
        cust_Score,
        cust_ScoreinwordsNav
    }

entity PerformanceEvaluationNew    as
    projection on sf_api_service.cust_PerformanceHistory {
        externalCode,
        cust_PerformanceRatingHistory
    }

entity Phone                       as
    projection on sf_api_service.PerPhone {
        phoneType,
        personIdExternal,
        countryCode,
        phoneNumber
    }

entity Email                       as
    projection on sf_api_service.PerEmail {
        personIdExternal,
        emailAddress
    }

entity NineBoxRating               as
    projection on sf_api_service.cust_NineBoxxdetails {
        cust_Nineboxx_worker,
        cust_nineboxcategorization
    }

entity dependents                  as
    projection on sf_api_service.cust_Dep_Child {
        externalCode,
        cust_Dep_Parent_externalCode,
        cust_DisplayName,
        lastModifiedDateTime,
        cust_RelationshipNav
    }

entity AssessmentRating            as
    projection on sf_api_service.cust_Competencyassessmentratdetails {
        cust_Competencyassessmentrat_Worker,
        externalCode,
        cust_Rating,
        cust_CompetencyNameNav
    }

entity EmpEmployment               as
    projection on sf_api_service.EmpEmployment {
        personIdExternal,
        userId,
        isPrimary,
        jobInfoNav
    }

entity cust_Language_Skill_Parent  as
    projection on sf_api_service.cust_Language_Skill_Parent {
        key externalCode,
            @odata.navigable
            cust_languages : Association to many cust_languages on cust_languages.cust_Language_Skill_Parent_externalCode = externalCode
    }

entity cust_languages              as
    projection on sf_api_service.cust_languages {
        key externalCode,
            cust_Language_Skill_Parent_externalCode,
            cust_Score,
            cust_language,
            cust_Mother_Tongue,
            cust_English_CertificateNav
    }

entity cust_capabilityrate         as
    projection on sf_api_service.cust_capabilityrate {
        key Worker,
            cust_tocust_Eng_Lang_Result : Association to many cust_tocust_Eng_Lang_Result on cust_tocust_Eng_Lang_Result.cust_capabilityrate_Worker = Worker
    }

entity cust_tocust_Eng_Lang_Result as
    projection on sf_api_service.cust_Eng_Lang_Result {
            cust_capabilityrate_Worker,
            cust_Overall_Score,
            cust_Overall_ScoreNav
    }
