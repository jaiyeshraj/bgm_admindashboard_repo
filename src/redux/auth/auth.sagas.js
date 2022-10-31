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

export function* authSagas() {
  yield all([yield takeLatest(AuthActionTypes.SIGN_IN_REQUEST, signIn)]);
}
/*************************************************/
