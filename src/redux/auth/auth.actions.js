import AuthActionTypes from 'redux/auth/auth.types';

// Registration Data
export const setAuthData = data => ({
  type: AuthActionTypes.SET_AUTH_DATA,
  payload: data,
});

// Loading
export const loadingStart = () => ({
  type: AuthActionTypes.LOADING_START,
});

export const loadingStop = () => ({
  type: AuthActionTypes.LOADING_STOP,
});

// Sign In
export const signInRequest = payload => ({
  type: AuthActionTypes.SIGN_IN_REQUEST,
  payload: payload,
});

export const signInSuccess = user => ({
  type: AuthActionTypes.SIGN_IN_SUCCESS,
  payload: user,
});

export const signInFailure = error => ({
  type: AuthActionTypes.SIGN_IN_FAILURE,
  payload: error,
});

// Sign Verify
export const signInVerifyRequest = payload => ({
  type: AuthActionTypes.SIGN_IN_VERIFY_REQ,
  payload: payload,
});

export const signInVerifySuccess = user => ({
  type: AuthActionTypes.SIGN_IN_VERIFY_SUC,
  payload: user,
});

export const signInVerifyFailure = error => ({
  type: AuthActionTypes.SIGN_IN_VERIFY_FAI,
  payload: error,
});

// Sign OUT
export const signOutRequest = payload => ({
  type: AuthActionTypes.SIGN_OUT_REQUEST,
  payload: payload,
});

export const signOutSuccess = user => ({
  type: AuthActionTypes.SIGN_OUT_SUCCESS,
  payload: user,
});

export const signOutFailure = error => ({
  type: AuthActionTypes.SIGN_OUT_FAILURE,
  payload: error,
});

// create Department
export const createDepartmentRequest = payload => ({
  type: AuthActionTypes.CREATE_DEPT_REQ,
  payload: payload,
});

export const createDepartmentSuccess = user => ({
  type: AuthActionTypes.CREATE_DEPT_SUC,
  payload: user,
});

export const createDepartmentFailure = error => ({
  type: AuthActionTypes.CREATE_DEPT_FAIL,
  payload: error,
});

// list Department
export const listDepartmentRequest = payload => ({
  type: AuthActionTypes.LIST_DEPT_REQ,
  payload: payload,
});

export const listDepartmentSuccess = user => ({
  type: AuthActionTypes.LIST_DEPT_SUC,
  payload: user,
});

export const listDepartmentFailure = error => ({
  type: AuthActionTypes.LIST_DEPT_FAIL,
  payload: error,
});

// getone Department
export const getOneDepartmentRequest = payload => ({
  type: AuthActionTypes.GETONE_DEPT_REQ,
  payload: payload,
});

export const getOneDepartmentSuccess = user => ({
  type: AuthActionTypes.GETONE_DEPT_SUC,
  payload: user,
});

export const getOneDepartmentFailure = error => ({
  type: AuthActionTypes.GTONE_DEPT_FAIL,
  payload: error,
});

// edit Department
export const editDepartmentRequest = payload => ({
  type: AuthActionTypes.EDIT_DEPT_REQ,
  payload: payload,
});

export const editDepartmentSuccess = user => ({
  type: AuthActionTypes.EDIT_DEPT_SUC,
  payload: user,
});

export const editDepartmentFailure = error => ({
  type: AuthActionTypes.EDIT_DEPT_FAIL,
  payload: error,
});

// DELETE Department
export const deleteDepartmentRequest = payload => ({
  type: AuthActionTypes.DELETE_DEPT_REQ,
  payload: payload,
});

export const deleteDepartmentSuccess = user => ({
  type: AuthActionTypes.DELETE_DEPT_SUC,
  payload: user,
});

export const deleteDepartmentFailure = error => ({
  type: AuthActionTypes.DELETE_DEPT_FAIL,
  payload: error,
});

// LIST ALL DEPARTMENT
export const listAllDepartmentRequest = payload => ({
  type: AuthActionTypes.LIST_AllDPT_REQ,
  payload: payload,
});

export const listAllDepartmentSuccess = user => ({
  type: AuthActionTypes.LIST_AllDPT_SUC,
  payload: user,
});

export const listAllDepartmentFailure = error => ({
  type: AuthActionTypes.LIST_AllDPT_FAIL,
  payload: error,
});

// LIST ALL COMPANY
export const listAllCompanyRequest = payload => ({
  type: AuthActionTypes.LIST_AllCOMP_REQ,
  payload: payload,
});

export const listAllCompanySuccess = user => ({
  type: AuthActionTypes.LIST_AllCOMP_SUC,
  payload: user,
});

export const listAllCompanyFailure = error => ({
  type: AuthActionTypes.LIST_AllCOMP_FAIL,
  payload: error,
});

// create Company
export const createCompanyRequest = payload => ({
  type: AuthActionTypes.CREATE_COMPANY_REQ,
  payload: payload,
});

export const createCompanySuccess = user => ({
  type: AuthActionTypes.CREATE_COMPANY_SUC,
  payload: user,
});

export const createCompanyFailure = error => ({
  type: AuthActionTypes.CREATE_COMPANY_FAIL,
  payload: error,
});

// UPLOAD IMAGE COMPANY
export const uploadCompImgRequest = payload => ({
  type: AuthActionTypes.COMP_IMGUPLOAD_REQ,
  payload: payload,
});

export const uploadCompImgSuccess = user => ({
  type: AuthActionTypes.COMP_IMGUPLOAD_SUC,
  payload: user,
});

export const uploadCompImgFailure = error => ({
  type: AuthActionTypes.COMP_IMGUPLOAD_FAIL,
  payload: error,
});

// list Company
export const listCompanyRequest = payload => ({
  type: AuthActionTypes.LIST_COMPANY_REQ,
  payload: payload,
});

export const listCompanySuccess = user => ({
  type: AuthActionTypes.LIST_COMPANY_SUC,
  payload: user,
});

export const listCompanyFailure = error => ({
  type: AuthActionTypes.LIST_COMPANY_FAIL,
  payload: error,
});

// getone Company
export const getOneCompanyRequest = payload => ({
  type: AuthActionTypes.GETONE_COMPANY_REQ,
  payload: payload,
});

export const getOneCompanySuccess = user => ({
  type: AuthActionTypes.GETONE_COMPANY_SUC,
  payload: user,
});

export const getOneCompanyFailure = error => ({
  type: AuthActionTypes.GTONE_COMPANY_FAIL,
  payload: error,
});

// edit Company
export const editCompanyRequest = payload => ({
  type: AuthActionTypes.EDIT_COMPANY_REQ,
  payload: payload,
});

export const editCompanySuccess = user => ({
  type: AuthActionTypes.EDIT_COMPANY_SUC,
  payload: user,
});

export const editCompanyFailure = error => ({
  type: AuthActionTypes.EDIT_COMPANY_FAIL,
  payload: error,
});

// DELETE Company
export const deleteCompanyRequest = payload => ({
  type: AuthActionTypes.DELETE_COMPANY_REQ,
  payload: payload,
});

export const deleteCompanySuccess = user => ({
  type: AuthActionTypes.DELETE_COMPANY_SUC,
  payload: user,
});

export const deleteCompanyFailure = error => ({
  type: AuthActionTypes.DELETE_COMPANY_FAIL,
  payload: error,
});

// create contact
export const createContactRequest = payload => ({
  type: AuthActionTypes.CREATE_CONTACT_REQ,
  payload: payload,
});

export const createContactSuccess = user => ({
  type: AuthActionTypes.CREATE_CONTACT_SUC,
  payload: user,
});

export const createContactFailure = error => ({
  type: AuthActionTypes.CREATE_CONTACT_FAIL,
  payload: error,
});

// list Contact
export const listContactRequest = payload => ({
  type: AuthActionTypes.LIST_CONTACT_REQ,
  payload: payload,
});

export const listContactSuccess = user => ({
  type: AuthActionTypes.LIST_CONTACT_SUC,
  payload: user,
});

export const listContactFailure = error => ({
  type: AuthActionTypes.LIST_CONTACT_FAIL,
  payload: error,
});

// getone Contact
export const getOneContactRequest = payload => ({
  type: AuthActionTypes.GETONE_CONTACT_REQ,
  payload: payload,
});

export const getOneContactSuccess = user => ({
  type: AuthActionTypes.GETONE_CONTACT_SUC,
  payload: user,
});

export const getOneContactFailure = error => ({
  type: AuthActionTypes.GTONE_CONTACT_FAIL,
  payload: error,
});

// edit Contact
export const editContactRequest = payload => ({
  type: AuthActionTypes.EDIT_CONTACT_REQ,
  payload: payload,
});

export const editContactSuccess = user => ({
  type: AuthActionTypes.EDIT_CONTACT_SUC,
  payload: user,
});

export const editContactFailure = error => ({
  type: AuthActionTypes.EDIT_CONTACT_FAIL,
  payload: error,
});

// DELETE Contact
export const deleteContactRequest = payload => ({
  type: AuthActionTypes.DELETE_CONTACT_REQ,
  payload: payload,
});

export const deleteContactSuccess = user => ({
  type: AuthActionTypes.DELETE_CONTACT_SUC,
  payload: user,
});

export const deleteContactFailure = error => ({
  type: AuthActionTypes.DELETE_CONTACT_FAIL,
  payload: error,
});

// create admin
export const createAdminRequest = payload => ({
  type: AuthActionTypes.CREATE_ADMIN_REQ,
  payload: payload,
});

export const createAdminSuccess = user => ({
  type: AuthActionTypes.CREATE_ADMIN_SUC,
  payload: user,
});

export const createAdminFailure = error => ({
  type: AuthActionTypes.CREATE_ADMIN_FAIL,
  payload: error,
});

// list Admin
export const listAdminRequest = payload => ({
  type: AuthActionTypes.LIST_ADMIN_REQ,
  payload: payload,
});

export const listAdminSuccess = user => ({
  type: AuthActionTypes.LIST_ADMIN_SUC,
  payload: user,
});

export const listAdminFailure = error => ({
  type: AuthActionTypes.LIST_ADMIN_FAIL,
  payload: error,
});

// getone Admin
export const getOneAdminRequest = payload => ({
  type: AuthActionTypes.GETONE_ADMIN_REQ,
  payload: payload,
});

export const getOneAdminSuccess = user => ({
  type: AuthActionTypes.GETONE_ADMIN_SUC,
  payload: user,
});

export const getOneAdminFailure = error => ({
  type: AuthActionTypes.GTONE_ADMIN_FAIL,
  payload: error,
});

// edit Admin
export const editAdminRequest = payload => ({
  type: AuthActionTypes.EDIT_ADMIN_REQ,
  payload: payload,
});

export const editAdminSuccess = user => ({
  type: AuthActionTypes.EDIT_ADMIN_SUC,
  payload: user,
});

export const editAdminFailure = error => ({
  type: AuthActionTypes.EDIT_ADMIN_FAIL,
  payload: error,
});

// DELETE ADMIN
export const deleteAdminRequest = payload => ({
  type: AuthActionTypes.DELETE_ADMIN_REQ,
  payload: payload,
});

export const deleteAdminSuccess = user => ({
  type: AuthActionTypes.DELETE_ADMIN_SUC,
  payload: user,
});

export const deleteAdminFailure = error => ({
  type: AuthActionTypes.DELETE_ADMIN_FAIL,
  payload: error,
});

// upload video
export const createUploadVideoRequest = payload => ({
  type: AuthActionTypes.CREATE_UPVIDEO_REQ,
  payload: payload,
});

export const createUploadVideoSuccess = user => ({
  type: AuthActionTypes.CREATE_UPVIDEO_SUC,
  payload: user,
});

export const createUploadVideoFailure = error => ({
  type: AuthActionTypes.CREATE_UPVIDEO_FAIL,
  payload: error,
});

// create Video
export const createVideoRequest = payload => ({
  type: AuthActionTypes.CREATE_VIDEO_REQ,
  payload: payload,
});

export const createVideoSuccess = user => ({
  type: AuthActionTypes.CREATE_VIDEO_SUC,
  payload: user,
});

export const createVideoFailure = error => ({
  type: AuthActionTypes.CREATE_VIDEO_FAIL,
  payload: error,
});

// list Video
export const listVideoRequest = payload => ({
  type: AuthActionTypes.LIST_VIDEO_REQ,
  payload: payload,
});

export const listVideoSuccess = user => ({
  type: AuthActionTypes.LIST_VIDEO_SUC,
  payload: user,
});

export const listVideoFailure = error => ({
  type: AuthActionTypes.LIST_VIDEO_FAIL,
  payload: error,
});

// getone Video
export const getOneVideoRequest = payload => ({
  type: AuthActionTypes.GETONE_VIDEO_REQ,
  payload: payload,
});

export const getOneVideoSuccess = user => ({
  type: AuthActionTypes.GETONE_VIDEO_SUC,
  payload: user,
});

export const getOneVideoFailure = error => ({
  type: AuthActionTypes.GTONE_VIDEO_FAIL,
  payload: error,
});

// edit Video
export const editVideoRequest = payload => ({
  type: AuthActionTypes.EDIT_VIDEO_REQ,
  payload: payload,
});

export const editVideoSuccess = user => ({
  type: AuthActionTypes.EDIT_VIDEO_SUC,
  payload: user,
});

export const editVideoFailure = error => ({
  type: AuthActionTypes.EDIT_VIDEO_FAIL,
  payload: error,
});

// DELETE VIDEO
export const deleteVideoRequest = payload => ({
  type: AuthActionTypes.DELETE_VIDEO_REQ,
  payload: payload,
});

export const deleteVideoSuccess = user => ({
  type: AuthActionTypes.DELETE_VIDEO_SUC,
  payload: user,
});

export const deleteVideoFailure = error => ({
  type: AuthActionTypes.DELETE_VIDEO_FAIL,
  payload: error,
});

// getAll Report
export const getAllReportRequest = payload => ({
  type: AuthActionTypes.GETALL_REPORT_REQ,
  payload: payload,
});

export const getAllReportSuccess = user => ({
  type: AuthActionTypes.GETALL_REPORT_SUC,
  payload: user,
});

export const getAllReportFailure = error => ({
  type: AuthActionTypes.GETALL_REPORT_FAIL,
  payload: error,
});

// create Access
export const createAccessRequest = payload => ({
  type: AuthActionTypes.CREATE_ACCESS_REQ,
  payload: payload,
});

export const createAccessSuccess = user => ({
  type: AuthActionTypes.CREATE_ACCESS_SUC,
  payload: user,
});

export const createAccessFailure = error => ({
  type: AuthActionTypes.CREATE_ACCESS_FAIL,
  payload: error,
});

// list Acesscodes
export const listAccessRequest = payload => ({
  type: AuthActionTypes.LIST_ACCESS_REQ,
  payload: payload,
});

export const listAccessSuccess = user => ({
  type: AuthActionTypes.LIST_ACCESS_SUC,
  payload: user,
});

export const listAccessFailure = error => ({
  type: AuthActionTypes.LIST_ACCESS_FAIL,
  payload: error,
});

// getone ACESSCODES
export const getOneAccessRequest = payload => ({
  type: AuthActionTypes.GETONE_ACCESS_REQ,
  payload: payload,
});

export const getOneAccessSuccess = user => ({
  type: AuthActionTypes.GETONE_ACCESS_SUC,
  payload: user,
});

export const getOneAccessFailure = error => ({
  type: AuthActionTypes.GETONE_ACCESS_FAIL,
  payload: error,
});

// edit Accesscode
export const editAccessRequest = payload => ({
  type: AuthActionTypes.EDIT_ACCESS_REQ,
  payload: payload,
});

export const editAccessSuccess = user => ({
  type: AuthActionTypes.EDIT_ACCESS_SUC,
  payload: user,
});

export const editAccessFailure = error => ({
  type: AuthActionTypes.EDIT_ACCESS_FAIL,
  payload: error,
});

// upload file Article
export const UpArticleRequest = payload => ({
  type: AuthActionTypes.CREATE_UPFILE_REQ,
  payload: payload,
});

export const UpArticleSuccess = user => ({
  type: AuthActionTypes.CREATE_UPFILE_SUC,
  payload: user,
});

export const UpArticleFailure = error => ({
  type: AuthActionTypes.CREATE_UPFILE_FAIL,
  payload: error,
});

// create Article
export const createArticleRequest = payload => ({
  type: AuthActionTypes.CREATE_ARTICLE_REQ,
  payload: payload,
});

export const createArticleSuccess = user => ({
  type: AuthActionTypes.CREATE_ARTICLE_SUC,
  payload: user,
});

export const createArticleFailure = error => ({
  type: AuthActionTypes.CREATE_ARTICLE_FAIL,
  payload: error,
});

// list Article
export const listArticleRequest = payload => ({
  type: AuthActionTypes.LIST_ARTICLE_REQ,
  payload: payload,
});

export const listArticleSuccess = user => ({
  type: AuthActionTypes.LIST_ARTICLE_SUC,
  payload: user,
});

export const listArticleFailure = error => ({
  type: AuthActionTypes.LIST_ARTICLE_FAIL,
  payload: error,
});

// getone Article
export const getOneArticleRequest = payload => ({
  type: AuthActionTypes.GETONE_ARTICLE_REQ,
  payload: payload,
});

export const getOneArticleSuccess = user => ({
  type: AuthActionTypes.GETONE_ARTICLE_SUC,
  payload: user,
});

export const getOneArticleFailure = error => ({
  type: AuthActionTypes.GTONE_ARTICLE_FAIL,
  payload: error,
});

// edit Article
export const editArticleRequest = payload => ({
  type: AuthActionTypes.EDIT_ARTICLE_REQ,
  payload: payload,
});

export const editArticleSuccess = user => ({
  type: AuthActionTypes.EDIT_ARTICLE_SUC,
  payload: user,
});

export const editArticleFailure = error => ({
  type: AuthActionTypes.EDIT_ARTICLE_FAIL,
  payload: error,
});

// DELETE VIDEO
export const deleteArticleRequest = payload => ({
  type: AuthActionTypes.DELETE_ARTICLE_REQ,
  payload: payload,
});

export const deleteArticleSuccess = user => ({
  type: AuthActionTypes.DELETE_ARTICLE_SUC,
  payload: user,
});

export const deleteArticleFailure = error => ({
  type: AuthActionTypes.DELETE_ARTICLE_FAIL,
  payload: error,
});

// create WEBINAR
export const createWebinarRequest = payload => ({
  type: AuthActionTypes.CREATE_WEB_REQ,
  payload: payload,
});

export const createWebinarSuccess = user => ({
  type: AuthActionTypes.CREATE_WEB_SUC,
  payload: user,
});

export const createWebinarFailure = error => ({
  type: AuthActionTypes.CREATE_WEB_FAIL,
  payload: error,
});

// list Webinar
export const listWebinarRequest = payload => ({
  type: AuthActionTypes.LIST_WEBINAR_REQ,
  payload: payload,
});

export const listWebinarSuccess = user => ({
  type: AuthActionTypes.LIST_WEBINAR_SUC,
  payload: user,
});

export const listWebinarFailure = error => ({
  type: AuthActionTypes.LIST_WEBINAR_FAIL,
  payload: error,
});

// getone WEBINAR
export const getOneWebinarRequest = payload => ({
  type: AuthActionTypes.GETONE_WEB_REQ,
  payload: payload,
});

export const getOneWebinarSuccess = user => ({
  type: AuthActionTypes.GETONE_WEB_SUC,
  payload: user,
});

export const getOneWebinarFailure = error => ({
  type: AuthActionTypes.GTONE_WEB_FAIL,
  payload: error,
});

// edit Webinar
export const editWebinarRequest = payload => ({
  type: AuthActionTypes.EDIT_WEB_REQ,
  payload: payload,
});

export const editWebinarSuccess = user => ({
  type: AuthActionTypes.EDIT_WEB_SUC,
  payload: user,
});

export const editWebinarFailure = error => ({
  type: AuthActionTypes.EDIT_WEB_FAIL,
  payload: error,
});

// DELETE Webinar
export const deleteWebinarRequest = payload => ({
  type: AuthActionTypes.DELETE_WEBINAR_REQ,
  payload: payload,
});

export const deleteWebinarSuccess = user => ({
  type: AuthActionTypes.DELETE_WEBINAR_SUC,
  payload: user,
});

export const deleteWebinarFailure = error => ({
  type: AuthActionTypes.DELETE_WEBINAR_FAIL,
  payload: error,
});

// upload Image webinar
export const UpImageWebRequest = payload => ({
  type: AuthActionTypes.CREATE_UPIMAGE_REQ,
  payload: payload,
});

export const UpImageWebSuccess = user => ({
  type: AuthActionTypes.CREATE_UPIMAGE_SUC,
  payload: user,
});

export const UpImageWebFailure = error => ({
  type: AuthActionTypes.CREATE_UPIMAGE_FAIL,
  payload: error,
});

// LIST DEPARTMENT ADMIN USERS
export const ListAllDeptUsersRequest = payload => ({
  type: AuthActionTypes.LIST_USERDEPT_REQ,
  payload: payload,
});

export const ListAllDeptUsersSuccess = user => ({
  type: AuthActionTypes.LIST_USERDEPT_SUC,
  payload: user,
});

export const ListAllDeptUsersFailure = error => ({
  type: AuthActionTypes.LIST_USERDEPT_FAIL,
  payload: error,
});

// create USER
export const createUserRequest = payload => ({
  type: AuthActionTypes.CREATE_USER_REQ,
  payload: payload,
});

export const createUserSuccess = user => ({
  type: AuthActionTypes.CREATE_USER_SUC,
  payload: user,
});

export const createUserFailure = error => ({
  type: AuthActionTypes.CREATE_USER_FAIL,
  payload: error,
});

// list Users
export const listUserRequest = payload => ({
  type: AuthActionTypes.LIST_USER_REQ,
  payload: payload,
});

export const listUserSuccess = user => ({
  type: AuthActionTypes.LIST_USER_SUC,
  payload: user,
});

export const listUserFailure = error => ({
  type: AuthActionTypes.LIST_USER_FAIL,
  payload: error,
});

// getone USER
export const getOneUserRequest = payload => ({
  type: AuthActionTypes.GETONE_USER_REQ,
  payload: payload,
});

export const getOneUserSuccess = user => ({
  type: AuthActionTypes.GETONE_USER_SUC,
  payload: user,
});

export const getOneUserFailure = error => ({
  type: AuthActionTypes.GTONE_USER_FAIL,
  payload: error,
});

// edit USER
export const editUserRequest = payload => ({
  type: AuthActionTypes.EDIT_USER_REQ,
  payload: payload,
});

export const editUserSuccess = user => ({
  type: AuthActionTypes.EDIT_USER_SUC,
  payload: user,
});

export const editUserFailure = error => ({
  type: AuthActionTypes.EDIT_USER_FAIL,
  payload: error,
});

// DELETE USER
export const deleteUserRequest = payload => ({
  type: AuthActionTypes.DELETE_USER_REQ,
  payload: payload,
});

export const deleteUserSuccess = user => ({
  type: AuthActionTypes.DELETE_USER_SUC,
  payload: user,
});

export const deleteUserFailure = error => ({
  type: AuthActionTypes.DELETE_USER_FAIL,
  payload: error,
});

// LOGOUT USER
export const logoutUserRequest = payload => ({
  type: AuthActionTypes.LOGOUT_USER_REQ,
  payload: payload,
});

export const logoutUserSuccess = user => ({
  type: AuthActionTypes.LOGOUT_USER_SUC,
  payload: user,
});

export const logoutUserFailure = error => ({
  type: AuthActionTypes.LOGOUT_USER_FAIL,
  payload: error,
});

// create Challenges
export const createChallengeRequest = payload => ({
  type: AuthActionTypes.CREATE_CHLG_REQ,
  payload: payload,
});

export const createChallengeSuccess = user => ({
  type: AuthActionTypes.CREATE_CHLG_SUC,
  payload: user,
});

export const createChallengeFailure = error => ({
  type: AuthActionTypes.CREATE_CHLG_FAIL,
  payload: error,
});

// list challenges
export const listChallengesRequest = payload => ({
  type: AuthActionTypes.LIST_CHLG_REQ,
  payload: payload,
});

export const listChallengesSuccess = user => ({
  type: AuthActionTypes.LIST_CHLG_SUC,
  payload: user,
});

export const listChallengesFailure = error => ({
  type: AuthActionTypes.LIST_CHLG_FAIL,
  payload: error,
});

// getone Challenges
export const getOneChallengesRequest = payload => ({
  type: AuthActionTypes.GETONE_CHLG_REQ,
  payload: payload,
});

export const getOneChallengesSuccess = user => ({
  type: AuthActionTypes.GETONE_CHLG_SUC,
  payload: user,
});

export const getOneChallengesFailure = error => ({
  type: AuthActionTypes.GETONE_CHLG_FAIL,
  payload: error,
});

// edit challenges
export const editChallengesRequest = payload => ({
  type: AuthActionTypes.EDIT_CHLG_REQ,
  payload: payload,
});

export const editChallengesSuccess = user => ({
  type: AuthActionTypes.EDIT_CHLG_SUC,
  payload: user,
});

export const editChallengesFailure = error => ({
  type: AuthActionTypes.EDIT_CHLG_FAIL,
  payload: error,
});

// LIKE WEBINAR
export const likeWebRequest = payload => ({
  type: AuthActionTypes.LIKE_WEB_REQ,
  payload: payload,
});

export const likeWebSuccess = user => ({
  type: AuthActionTypes.LIKE_WEB_SUC,
  payload: user,
});

export const likeWebFailure = error => ({
  type: AuthActionTypes.LIKE_WEB_FAIL,
  payload: error,
});

// active codes
export const activeCodeRequest = payload => ({
  type: AuthActionTypes.ACTIVE_CODE_REQ,
  payload: payload,
});

export const activeCodeSuccess = user => ({
  type: AuthActionTypes.ACTIVE_CODE_SUC,
  payload: user,
});

export const activeCodeFailure = error => ({
  type: AuthActionTypes.ACTIVE_CODE_FAIL,
  payload: error,
});

// VIDEO VIEWS
export const videoViewRequest = payload => ({
  type: AuthActionTypes.VIDEO_VIEW_REQ,
  payload: payload,
});

export const videoViewSuccess = user => ({
  type: AuthActionTypes.VIDEO_VIEW_SUC,
  payload: user,
});

export const videoViewFailure = error => ({
  type: AuthActionTypes.VIDEO_VIEW_FAIL,
  payload: error,
});

// EXPORT ACCESS CODES
export const exportCodesRequest = payload => ({
  type: AuthActionTypes.EXPORT_CODES_REQ,
  payload: payload,
});

export const exportCodesSuccess = user => ({
  type: AuthActionTypes.EXPORT_CODES_SUC,
  payload: user,
});

export const exportCodesFailure = error => ({
  type: AuthActionTypes.EXPORT_CODES_FAIL,
  payload: error,
});

// delete ACCESS CODES
export const deleteCodesRequest = payload => ({
  type: AuthActionTypes.DELETE_CODES_REQ,
  payload: payload,
});

// IMPORT ACCESS CODES
export const importCodesRequest = payload => ({
  type: AuthActionTypes.IMPORT_CODES_REQ,
  payload: payload,
});

export const importCodesSuccess = user => ({
  type: AuthActionTypes.IMPORT_CODES_SUC,
  payload: user,
});

export const importCodesFailure = error => ({
  type: AuthActionTypes.IMPORT_CODES_FAIL,
  payload: error,
});

// FORGET PASSWORD
export const forgetPassRequest = payload => ({
  type: AuthActionTypes.FORGET_PASS_REQ,
  payload: payload,
});

export const forgetPassSuccess = user => ({
  type: AuthActionTypes.FORGET_PASS_SUC,
  payload: user,
});

export const forgetPassFailure = error => ({
  type: AuthActionTypes.FORGET_PASS_FAIL,
  payload: error,
});

// list OverView
export const listOverviewRequest = payload => ({
  type: AuthActionTypes.OVERVIEW_REQ,
  payload: payload,
});

export const listOverviewSuccess = user => ({
  type: AuthActionTypes.OVERVIEW_SUC,
  payload: user,
});

export const listOverviewFailure = error => ({
  type: AuthActionTypes.OVERVIEW_FAIL,
  payload: error,
});

//REFRESH TOKEN
export const refreshTokenRequest = () => ({
  type: AuthActionTypes.REFRESH_TOKEN_REQ,
  payload: null,
});
export const refreshTokenSuccess = () => ({
  type: AuthActionTypes.REFRESH_TOKEN_SUC,
  payload: null,
});
export const refreshTokenFailure = () => ({
  type: AuthActionTypes.REFRESH_TOKEN_FAIL,
  payload: null,
});

// Toggle
export const setToggle = () => ({
  type: AuthActionTypes.SET_TOGGLE,
});
