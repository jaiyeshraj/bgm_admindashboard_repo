import { takeLatest, put, all, call } from 'redux-saga/effects';

import ApiCollections from 'configs/services/apiCollections';

import AuthActionTypes from 'redux/auth/auth.types';
import * as AuthActions from './auth.actions';
import Swal from 'sweetalert2';

/*************************************************/

export function* signIn({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    const response = yield call(ApiCollections.login, payload.formValues);
    console.log(response, 'loginnn');
    yield put(AuthActions.signInSuccess(response.data));
    localStorage.setItem('token', response.data.accessToken);
    payload.func();
    yield put(AuthActions.loadingStop());
    if (response && response.success) {
      Swal.fire('Welcome!', 'You have successfully logged in!', 'success');
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Login Failed',
        allowOutsideClick: false,
        text: response.message,
      });
    }
  } catch (error) {
    yield put(AuthActions.signInFailure(error));
    yield put(AuthActions.loadingStop());
  }
}

/*************************************************/

export function* createDepartment({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.createDepartment, payload.formData);
    yield put(AuthActions.createDepartmentSuccess(response));
    yield put(AuthActions.loadingStop());
    Swal.fire({
      icon: 'success',
      title: '',
      allowOutsideClick: false,
      text: response.message,
    }).then(result => {
      if (result.isConfirmed) {
        payload.redirect();
      }
    });
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.createDepartmentFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* listDepartment({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.listDepartment, payload);
    console.log(response, 'tytttyttydsutd');
    yield put(AuthActions.listDepartmentSuccess(response?.data));
    yield put(AuthActions.loadingStop());
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.listDepartmentFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* createCompany({ payload }) {
  console.log(payload, 'payloadCreate');

  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.createCompany, payload.formData);
    yield put(AuthActions.createCompanySuccess(response));
    yield put(AuthActions.loadingStop());
    Swal.fire({
      icon: 'success',
      title: '',
      allowOutsideClick: false,
      text: response.message,
    }).then(result => {
      if (result.isConfirmed) {
        payload.redirect();
      }
    });
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.createCompanyFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* listCompany({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.listCompany, payload);
    console.log(response, 'rexxxsss');
    yield put(AuthActions.listCompanySuccess(response?.data));
    yield put(AuthActions.loadingStop());
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.listCompanyFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* createContact({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.createContact, payload.formData);
    yield put(AuthActions.createContactSuccess(response));
    yield put(AuthActions.loadingStop());
    Swal.fire({
      icon: 'success',
      title: '',
      allowOutsideClick: false,
      text: response.message,
    }).then(result => {
      if (result.isConfirmed) {
        payload.redirect();
      }
    });
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.createContactFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* listContact({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.listContact, payload);
    console.log(response, 'rexxxsss');
    yield put(AuthActions.listContactSuccess(response?.data));
    yield put(AuthActions.loadingStop());
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.listContactFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* getOneContact({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.getOneContact, payload);
    console.log(response, 'rexxxsss');
    yield put(AuthActions.getOneContactSuccess(response?.data));
    yield put(AuthActions.loadingStop());
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.getOneContactFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* editContact({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.editContact, payload);
    console.log(response, 'rexxxsss');
    yield put(AuthActions.editContactSuccess(response?.data));
    yield put(AuthActions.loadingStop());
    Swal.fire({
      icon: 'success',
      title: '',
      allowOutsideClick: false,
      text: response.message,
    });
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.editContactFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* deleteContact({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.deleteContact, payload);
    console.log(response, 'rexxxsss');
    yield put(AuthActions.deleteContactSuccess(response?.data));
    yield put(AuthActions.loadingStop());
    Swal.fire({
      icon: 'success',
      title: '',
      allowOutsideClick: false,
      text: response.message,
    });
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.deleteContactFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* createAdmin({ payload }) {
  console.log(payload, 'payloadCreate');

  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.createAdmin, payload.formData);
    yield put(AuthActions.createAdminSuccess(response));
    yield put(AuthActions.loadingStop());
    Swal.fire({
      icon: 'success',
      title: '',
      allowOutsideClick: false,
      text: response.message,
    }).then(result => {
      if (result.isConfirmed) {
        payload.redirect();
      }
    });
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.createAdminFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/**************************************************/
export function* refreshToken() {
  yield put(AuthActions.loadingStart());
  try {
    const response = yield call(ApiCollections.refreshToken);
    yield put(AuthActions.refreshTokenSuccess(response.data));
    localStorage.setItem('token', response.data.token);
    window.location.reload();
    yield put(AuthActions.loadingStop());
  } catch (error) {
    yield put(AuthActions.refreshTokenFailure(error));
    yield put(AuthActions.loadingStop());
  }
}

/*************************************************/

export function* authSagas() {
  yield all([
    yield takeLatest(AuthActionTypes.SIGN_IN_REQUEST, signIn),
    yield takeLatest(AuthActionTypes.CREATE_DEPARTMENT_REQUEST, createDepartment),
    yield takeLatest(AuthActionTypes.CREATE_COMPANY_REQUEST, createCompany),
    yield takeLatest(AuthActionTypes.LIST_COMPANY_REQUEST, listCompany),
    yield takeLatest(AuthActionTypes.LIST_DEPARTMENT_REQUEST, listDepartment),
    yield takeLatest(AuthActionTypes.CREATE_CONTACT_REQUEST, createContact),
    yield takeLatest(AuthActionTypes.LIST_CONTACT_REQUEST, listContact),
    yield takeLatest(AuthActionTypes.GETONE_CONTACT_REQUEST, getOneContact),
    yield takeLatest(AuthActionTypes.EDIT_CONTACT_REQUEST, editContact),
    yield takeLatest(AuthActionTypes.DELETE_CONTACT_REQUEST, deleteContact),
    yield takeLatest(AuthActionTypes.CREATE_ADMIN_REQUEST, createAdmin),
    yield takeLatest(AuthActionTypes.REFRESH_TOKEN_REQUEST, refreshToken),
  ]);
}
/*************************************************/
