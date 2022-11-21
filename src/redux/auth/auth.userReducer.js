import AuthActionTypes from 'redux/auth/auth.types';

/*************************************************/

const INITIAL_STATE = {
  token: localStorage.getItem('token'),
  error: '',
  loading: false,
  toggle: false,
  departmentList: [],
  getDeptList: [],
  companyList: [],
  contactList: [],
  getcompanyList: [],
  getContactList: [],
  getOneContact: [],
  editContact: [],
  deleteContact: [],
  adminList: [],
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
    case AuthActionTypes.CREATE_DEPARTMENT_SUCCESS:
      return {
        ...state,
        departmentList: action.payload,
      };

    case AuthActionTypes.LIST_DEPARTMENT_SUCCESS:
      return {
        ...state,
        getDeptList: action.payload,
      };
    case AuthActionTypes.CREATE_COMPANY_SUCCESS:
      return {
        ...state,
        companyList: action.payload,
      };
    case AuthActionTypes.LIST_COMPANY_SUCCESS:
      return {
        ...state,
        getcompanyList: action.payload,
      };
    case AuthActionTypes.CREATE_CONTACT_SUCCESS:
      return {
        ...state,
        contactList: action.payload,
      };
    case AuthActionTypes.LIST_CONTACT_SUCCESS:
      return {
        ...state,
        getContactList: action.payload,
      };
    case AuthActionTypes.GETONE_CONTACT_SUCCESS:
      return {
        ...state,
        getOneContact: action.payload,
      };
    case AuthActionTypes.EDIT_CONTACT_SUCCESS:
      return {
        ...state,
        editContact: action.payload,
      };
    case AuthActionTypes.DELETE_CONTACT_SUCCESS:
      return {
        ...state,
        deleteContact: action.payload,
      };
    case AuthActionTypes.CREATE_ADMIN_SUCCESS:
      return {
        ...state,
        adminList: action.payload,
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
