import { takeLatest, put, all, call } from 'redux-saga/effects';

import ApiCollections from 'configs/services/apiCollections';

import AuthActionTypes from 'redux/auth/auth.types';
import * as AuthActions from './auth.actions';
import { decrypt } from 'configs/utils';
/*************************************************/

export function* signIn({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    const response = yield call(ApiCollections.login, payload.formValues);
    yield put(AuthActions.signInSuccess(response.data.token));
    localStorage.setItem('token', response.data.token);
    payload.func();
    yield put(AuthActions.loadingStop());
    if (response && response.success) {
      Swal.fire('Welcome!', response.message, 'success');
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Login Failed',
        text: response.error,
      });
    }
  } catch (error) {
    // const decryptedValue = JSON.parse(decrypt(error.response.data));
    // yield put(AuthActions.signInFailure(decryptedValue.message));
    yield put(AuthActions.signInFailure(error));

    yield put(AuthActions.loadingStop());
  }
}

/*************************************************/

export function* signOut() {
  try {
    localStorage.clear();
    yield put(AuthActions.signOutSuccess());
  } catch (error) {
    yield put(AuthActions.signOutFailure('SignOut Failed'));
  }
}

/*************************************************/

export function* authSagas() {
  yield all([yield takeLatest(AuthActionTypes.SIGN_IN_REQUEST, signIn), yield takeLatest(AuthActionTypes.SIGN_OUT_REQUEST, signOut)]);
}

/*************************************************/
