import AuthActionTypes from 'redux/auth/auth.types';

/*************************************************/

const INITIAL_STATE = {
  token: localStorage.getItem('token'),
  error: '',
  loading: false,
  toggle: false,
  departmentList: [],
  getDeptList: [],
  getOneDepartment: [],
  editDepartment: [],
  deleteDepartment: [],
  allCompanyList: [],
  contactList: [],
  companyList: [],
  getCompanyList: [],
  allDepartmentList: [],
  editCompany: [],
  deleteCompany: [],
  getOneCompany: [],
  getContactList: [],
  getOneContact: [],
  editContact: [],
  deleteContact: [],
  adminList: [],
  getAdminList: [],
  getOneAdmin: [],
  editAdmin: [],
  deleteAdmin: [],
  uploadListVideo: [],
  listVideo: [],
  getVideoList: [],
  getOneVideo: [],
  editVideo: [],
  deleteVideo: [],
  allReportList: [],
  accessList: [],
  DeptUsersList: [],
  uploadListImg: [],
  uploadCompImg: [],
  articleList: [],
  uploadListFile: [],
  getArticleList: [],
  deleteArticle: [],
  getWebinarList: [],
  deleteWebinar: [],
  ChallengeList: [],
  getListChallenge: [],
  getOneChallengeList: [],
  editChallengeList: [],
  getUserList: [],
  userList: [],
  getOneUser: [],
  editUser: [],
  webinarList: [],
  getOneArticle: [],
  editArticle: [],
  getOneWebinar: [],
  editWebinar: [],
  deleteUser: [],
  logoutUser: [],
  weblikeList: [],
  activeCodeList: [],
  videoViewist: [],
  listAccess: [],
  getOneAccess: [],
  editAccess: [],
  exportAccessCodes: [],
  importAccessCodes: [],
  forgetPassCodes: [],
  overviewList: [],
};

/*************************************************/

const userReducer = (state = INITIAL_STATE, action = {}) => {
  switch (action.type) {
    case AuthActionTypes.SET_AUTH_DATA:
      return {
        ...state,
        registrationData: { ...state.registrationData, ...action.payload },
      };
    case AuthActionTypes.SIGN_IN_SUCCESS:
      return {
        ...state,
        trainer_token: action.payload,
      };
    case AuthActionTypes.SIGN_IN_VERIFY_SUC:
      return {
        ...state,
        token: action.payload,
      };
    case AuthActionTypes.SIGN_OUT_SUCCESS:
      return {
        ...state,
        trainer_token: action.payload,
      };
    case AuthActionTypes.LOADING_START:
      return {
        ...state,
        loading: true,
      };
    case AuthActionTypes.LOADING_STOP:
      return {
        ...state,
        loading: false,
      };
    case AuthActionTypes.CREATE_DEPT_SUC:
      return {
        ...state,
        departmentList: action.payload,
      };

    case AuthActionTypes.LIST_DEPT_SUC:
      return {
        ...state,
        getDeptList: action.payload,
      };
    case AuthActionTypes.GETONE_DEPT_SUC:
      return {
        ...state,
        getOneDepartment: action.payload,
      };
    case AuthActionTypes.EDIT_DEPT_SUC:
      return {
        ...state,
        editDepartment: action.payload,
      };
    case AuthActionTypes.DELETE_DEPT_SUC:
      return {
        ...state,
        deleteDepartment: action.payload,
      };
    case AuthActionTypes.LIST_AllDPT_SUC:
      return {
        ...state,
        allDepartmentList: action.payload,
      };
    case AuthActionTypes.LIST_AllCOMP_SUC:
      return {
        ...state,
        allCompanyList: action.payload,
      };
    case AuthActionTypes.CREATE_COMPANY_SUC:
      return {
        ...state,
        companyList: action.payload,
      };
    case AuthActionTypes.COMP_IMGUPLOAD_SUC:
      return {
        ...state,
        uploadCompImg: action.payload,
      };
    case AuthActionTypes.LIST_COMPANY_SUC:
      return {
        ...state,
        getCompanyList: action.payload,
      };
    case AuthActionTypes.GETONE_COMPANY_SUC:
      return {
        ...state,
        getOneCompany: action.payload,
      };
    case AuthActionTypes.EDIT_COMPANY_SUC:
      return {
        ...state,
        editCompany: action.payload,
      };
    case AuthActionTypes.DELETE_COMPANY_SUC:
      return {
        ...state,
        deleteCompany: action.payload,
      };
    case AuthActionTypes.CREATE_CONTACT_SUC:
      return {
        ...state,
        contactList: action.payload,
      };
    case AuthActionTypes.LIST_CONTACT_SUC:
      return {
        ...state,
        getContactList: action.payload,
      };
    case AuthActionTypes.GETONE_CONTACT_SUC:
      return {
        ...state,
        getOneContact: action.payload,
      };
    case AuthActionTypes.EDIT_CONTACT_SUC:
      return {
        ...state,
        editContact: action.payload,
      };
    case AuthActionTypes.DELETE_CONTACT_SUC:
      return {
        ...state,
        deleteContact: action.payload,
      };
    case AuthActionTypes.CREATE_ADMIN_SUC:
      return {
        ...state,
        adminList: action.payload,
      };
    case AuthActionTypes.LIST_ADMIN_SUC:
      return {
        ...state,
        getAdminList: action.payload,
      };
    case AuthActionTypes.GETONE_ADMIN_SUC:
      return {
        ...state,
        getOneAdmin: action.payload,
      };
    case AuthActionTypes.EDIT_ADMIN_SUC:
      return {
        ...state,
        editAdmin: action.payload,
      };
    case AuthActionTypes.DELETE_ADMIN_SUC:
      return {
        ...state,
        deleteAdmin: action.payload,
      };
    case AuthActionTypes.CREATE_UPVIDEO_SUC:
      return {
        ...state,
        uploadListVideo: action.payload,
      };
    case AuthActionTypes.CREATE_VIDEO_SUC:
      return {
        ...state,
        listVideo: action.payload,
      };
    case AuthActionTypes.LIST_VIDEO_SUC:
      return {
        ...state,
        getVideoList: action.payload,
      };
    case AuthActionTypes.GETONE_VIDEO_SUC:
      return {
        ...state,
        getOneVideo: action.payload,
      };
    case AuthActionTypes.EDIT_VIDEO_SUC:
      return {
        ...state,
        editVideo: action.payload,
      };
    case AuthActionTypes.DELETE_VIDEO_SUC:
      return {
        ...state,
        deleteVideo: action.payload,
      };
    case AuthActionTypes.GETALL_REPORT_SUC:
      return {
        ...state,
        allReportList: action.payload,
      };
    case AuthActionTypes.CREATE_ACCESS_SUC:
      return {
        ...state,
        accessList: action.payload,
      };
    case AuthActionTypes.LIST_ACCESS_SUC:
      return {
        ...state,
        listAccess: action.payload,
      };
    case AuthActionTypes.GETONE_ACCESS_SUC:
      return {
        ...state,
        getOneAccess: action.payload,
      };
    case AuthActionTypes.EDIT_ACCESS_SUC:
      return {
        ...state,
        editAccess: action.payload,
      };
    case AuthActionTypes.CREATE_ARTICLE_SUC:
      return {
        ...state,
        articleList: action.payload,
      };
    case AuthActionTypes.LIST_ARTICLE_SUC:
      return {
        ...state,
        getArticleList: action.payload,
      };
    case AuthActionTypes.GETONE_ARTICLE_SUC:
      return {
        ...state,
        getOneArticle: action.payload,
      };
    case AuthActionTypes.EDIT_ARTICLE_SUC:
      return {
        ...state,
        editArticle: action.payload,
      };
    case AuthActionTypes.CREATE_UPFILE_SUC:
      return {
        ...state,
        uploadListFile: action.payload,
      };
    case AuthActionTypes.DELETE_ARTICLE_SUC:
      return {
        ...state,
        deleteArticle: action.payload,
      };
    case AuthActionTypes.CREATE_WEB_SUC:
      return {
        ...state,
        webinarList: action.payload,
      };
    case AuthActionTypes.LIST_WEBINAR_SUC:
      return {
        ...state,
        getWebinarList: action.payload,
      };
    case AuthActionTypes.GETONE_WEB_SUC:
      return {
        ...state,
        getOneWebinar: action.payload,
      };
    case AuthActionTypes.EDIT_WEB_SUC:
      return {
        ...state,
        editWebinar: action.payload,
      };
    case AuthActionTypes.DELETE_WEBINAR_SUC:
      return {
        ...state,
        deleteWebinar: action.payload,
      };
    case AuthActionTypes.CREATE_UPIMAGE_SUC:
      return {
        ...state,
        uploadListImg: action.payload,
      };
    case AuthActionTypes.LIST_USERDEPT_SUC:
      return {
        ...state,
        DeptUsersList: action.payload,
      };
    case AuthActionTypes.CREATE_USER_SUC:
      return {
        ...state,
        userList: action.payload,
      };
    case AuthActionTypes.LIST_USER_SUC:
      return {
        ...state,
        getUserList: action.payload,
      };
    case AuthActionTypes.GETONE_USER_SUC:
      return {
        ...state,
        getOneUser: action.payload,
      };
    case AuthActionTypes.EDIT_USER_SUC:
      return {
        ...state,
        editUser: action.payload,
      };
    case AuthActionTypes.DELETE_USER_SUC:
      return {
        ...state,
        deleteUser: action.payload,
      };
    case AuthActionTypes.LOGOUT_USER_SUC:
      return {
        ...state,
        logoutUser: action.payload,
      };
    case AuthActionTypes.CREATE_CHLG_SUC:
      return {
        ...state,
        ChallengeList: action.payload,
      };
    case AuthActionTypes.LIST_CHLG_SUC:
      return {
        ...state,
        getListChallenge: action.payload,
      };
    case AuthActionTypes.GETONE_CHLG_SUC:
      return {
        ...state,
        getOneChallengeList: action.payload,
      };
    case AuthActionTypes.EDIT_CHLG_SUC:
      return {
        ...state,
        editChallengeList: action.payload,
      };
    case AuthActionTypes.LIKE_WEB_SUC:
      return {
        ...state,
        weblikeList: action.payload,
      };
    case AuthActionTypes.ACTIVE_CODE_SUC:
      return {
        ...state,
        activeCodeList: action.payload,
      };
    case AuthActionTypes.VIDEO_VIEW_SUC:
      return {
        ...state,
        videoViewist: action.payload,
      };
    case AuthActionTypes.EXPORT_CODES_SUC:
      return {
        ...state,
        exportAccessCodes: action.payload,
      };
    case AuthActionTypes.DELETE_CODES_REQ:
      return {
        ...state,
        exportAccessCodes: [],
      };
    case AuthActionTypes.IMPORT_CODES_SUC:
      return {
        ...state,
        importAccessCodes: action.payload,
      };
    case AuthActionTypes.OVERVIEW_SUC:
      return {
        ...state,
        overviewList: action.payload,
      };
    case AuthActionTypes.FORGET_PASS_SUC:
      return {
        ...state,
        forgetPassCodes: action.payload,
      };
    case AuthActionTypes.SET_TOGGLE:
      return {
        ...state,
        toggle: !state.toggle,
      };

    default:
      return state;
  }
};

/*************************************************/

export default userReducer;

/*************************************************/
