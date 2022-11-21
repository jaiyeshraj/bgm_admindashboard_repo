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

// create Department
export const createDepartmentRequest = payload => ({
  type: AuthActionTypes.CREATE_DEPARTMENT_REQUEST,
  payload: payload,
});

export const createDepartmentSuccess = user => ({
  type: AuthActionTypes.CREATE_DEPARTMENT_SUCCESS,
  payload: user,
});

export const createDepartmentFailure = error => ({
  type: AuthActionTypes.CREATE_DEPARTMENT_FAILURE,
  payload: error,
});

// list Department
export const listDepartmentRequest = payload => ({
  type: AuthActionTypes.LIST_DEPARTMENT_REQUEST,
  payload: payload,
});

export const listDepartmentSuccess = user => ({
  type: AuthActionTypes.LIST_DEPARTMENT_SUCCESS,
  payload: user,
});

export const listDepartmentFailure = error => ({
  type: AuthActionTypes.LIST_DEPARTMENT_FAILURE,
  payload: error,
});

// create Company
export const createCompanyRequest = payload => ({
  type: AuthActionTypes.CREATE_COMPANY_REQUEST,
  payload: payload,
});

export const createCompanySuccess = user => ({
  type: AuthActionTypes.CREATE_COMPANY_SUCCESS,
  payload: user,
});

export const createCompanyFailure = error => ({
  type: AuthActionTypes.CREATE_COMPANY_FAILURE,
  payload: error,
});

// list Company
export const listCompanyRequest = payload => ({
  type: AuthActionTypes.LIST_COMPANY_REQUEST,
  payload: payload,
});

export const listCompanySuccess = user => ({
  type: AuthActionTypes.LIST_COMPANY_SUCCESS,
  payload: user,
});

export const listCompanyFailure = error => ({
  type: AuthActionTypes.LIST_COMPANY_FAILURE,
  payload: error,
});

// create contact
export const createContactRequest = payload => ({
  type: AuthActionTypes.CREATE_CONTACT_REQUEST,
  payload: payload,
});

export const createContactSuccess = user => ({
  type: AuthActionTypes.CREATE_CONTACT_SUCCESS,
  payload: user,
});

export const createContactFailure = error => ({
  type: AuthActionTypes.CREATE_CONTACT_FAILURE,
  payload: error,
});

// list Contact
export const listContactRequest = payload => ({
  type: AuthActionTypes.LIST_CONTACT_REQUEST,
  payload: payload,
});

export const listContactSuccess = user => ({
  type: AuthActionTypes.LIST_CONTACT_SUCCESS,
  payload: user,
});

export const listContactFailure = error => ({
  type: AuthActionTypes.LIST_CONTACT_FAILURE,
  payload: error,
});

// getone Contact
export const getOneContactRequest = payload => ({
  type: AuthActionTypes.GETONE_CONTACT_REQUEST,
  payload: payload,
});

export const getOneContactSuccess = user => ({
  type: AuthActionTypes.GETONE_CONTACT_SUCCESS,
  payload: user,
});

export const getOneContactFailure = error => ({
  type: AuthActionTypes.GETONE_CONTACT_FAILURE,
  payload: error,
});

// edit Contact
export const editContactRequest = payload => ({
  type: AuthActionTypes.EDIT_CONTACT_REQUEST,
  payload: payload,
});

export const editContactSuccess = user => ({
  type: AuthActionTypes.EDIT_CONTACT_SUCCESS,
  payload: user,
});

export const editContactFailure = error => ({
  type: AuthActionTypes.EDIT_CONTACT_FAILURE,
  payload: error,
});

// DELETE Contact
export const deleteContactRequest = payload => ({
  type: AuthActionTypes.DELETE_CONTACT_REQUEST,
  payload: payload,
});

export const deleteContactSuccess = user => ({
  type: AuthActionTypes.DELETE_CONTACT_SUCCESS,
  payload: user,
});

export const deleteContactFailure = error => ({
  type: AuthActionTypes.DELETE_CONTACT_FAILURE,
  payload: error,
});

// create admin
export const createAdminRequest = payload => ({
  type: AuthActionTypes.CREATE_ADMIN_REQUEST,
  payload: payload,
});

export const createAdminSuccess = user => ({
  type: AuthActionTypes.CREATE_ADMIN_SUCCESS,
  payload: user,
});

export const createAdminFailure = error => ({
  type: AuthActionTypes.CREATE_ADMIN_FAILURE,
  payload: error,
});

//REFRESH TOKEN
export const refreshTokenRequest = () => ({
  type: AuthActionTypes.REFRESH_TOKEN_REQUEST,
  payload: null,
});
export const refreshTokenSuccess = () => ({
  type: AuthActionTypes.REFRESH_TOKEN_SUCCESS,
  payload: null,
});
export const refreshTokenFailure = () => ({
  type: AuthActionTypes.REFRESH_TOKEN_FAILURE,
  payload: null,
});

// Toggle
export const setToggle = () => ({
  type: AuthActionTypes.SET_TOGGLE,
});
