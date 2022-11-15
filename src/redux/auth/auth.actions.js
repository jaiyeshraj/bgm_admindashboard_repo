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

// create Company
export const createCompanyRequest = payload => ({
  type: AuthActionTypes.CREATE_DEPARTMENT_REQUEST,
  payload: payload,
});

export const createCompanySuccess = user => ({
  type: AuthActionTypes.CREATE_DEPARTMENT_SUCCESS,
  payload: user,
});

export const createCompanyFailure = error => ({
  type: AuthActionTypes.CREATE_DEPARTMENT_FAILURE,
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
