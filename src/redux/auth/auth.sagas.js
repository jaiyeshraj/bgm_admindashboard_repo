import { takeLatest, put, all, call, delay } from 'redux-saga/effects';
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
    yield put(AuthActions.loadingStop());
    if (response && response.success) {
      Swal.fire(response.message, 'success');
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Login Failed',
        text: response.message,
      });
    }
  } catch (error) {
    yield put(AuthActions.signInFailure(error));
    yield put(AuthActions.loadingStop());
    if (error?.response?.data?.message) {
      Swal.fire({
        icon: 'error',
        title: 'Login Failed',
        text: error.response.data.message,
      });
    }
  }
}

// /*************************************************/

// export function* signIn({ payload }) {
//   yield put(AuthActions.loadingStart());
//   try {
//     const response = yield call(ApiCollections.login, payload.formValues);
//     console.log(response, 'loginnn');
//     yield put(AuthActions.signInSuccess(response.data));
//     if (response.message) {
//       yield put({
//         isValidUser: response.success,
//       });
//     }
//     yield put(AuthActions.loadingStop());
//     if (response && response.success) {
//       Swal.fire(response.message, 'success');
//     } else {
//       Swal.fire({
//         icon: 'error',
//         title: 'Login Failed',
//         text: response.message,
//       });
//     }
//   } catch (error) {
//     yield put(AuthActions.signInFailure(error));
//     yield put(AuthActions.loadingStop());
//     if (error?.response?.data?.message) {
//       Swal.fire({
//         icon: 'error',
//         title: 'Login Failed',
//         text: error.response.data.message,
//       });
//     }
//   }
// }

/*************************************************/
export function* signInVerify({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    const response = yield call(ApiCollections.signInVerify, payload.formValues);

    yield put(AuthActions.signInVerifySuccess(response.data.accessToken));
    localStorage.setItem('token', response.data.accessToken);
    localStorage.setItem('user_role', response.data.user_role);
    console.log(response.data.user_role, 'user_role');
    payload.func(response.data.user_role);
    yield put(AuthActions.loadingStop());

    if (response && response.success) {
      Swal.fire('Welcome!', 'You have successfully logged in!', 'success');
    } else {
      Swal.fire({
        icon: 'error',
        title: 'Login Failed',
        text: response.message,
      });
    }
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.signInVerifyFailure(error));
      yield put(AuthActions.loadingStop());
      if (error?.response?.data?.message) {
        Swal.fire({
          icon: 'error',
          title: 'Login Failed',
          text: error.response.data.message,
        });
      }
    }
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

export function* createDepartment({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.createDepartment, payload.dataToSave.formData);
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

export function* getOneDepartment({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.getOneDepartment, payload);
    console.log(response, 'rexxxsss');
    yield put(AuthActions.getOneDepartmentSuccess(response?.data));
    yield put(AuthActions.loadingStop());
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.getOneDepartmentFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* editDepartment({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.editDepartment, payload.dataToSave);
    console.log(response, 'rexxxsss');
    yield put(AuthActions.editDepartmentSuccess(response?.data));
    yield put(AuthActions.loadingStop());
    Swal.fire({
      icon: 'success',
      title: '',
      allowOutsideClick: false,
      text: response.message,
    });
    if (payload.nextFunc) {
      payload.nextFunc();
    }
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.editDepartmentFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* deleteDepartment({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.deleteDepartment, payload.data);

    if (response && response.success) {
      payload.functionStateUpdate();
    }

    console.log(response, 'rexxxsss');
    yield put(AuthActions.deleteDepartmentSuccess(response?.data));

    yield put(AuthActions.loadingStop());
    Swal.fire({
      icon: 'success',
      title: '',
      allowOutsideClick: false,
      text: response.message,
    });
    yield delay(500);
    window.location.reload();
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.deleteDepartmentFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* listAllDepartment({ payload }) {
  console.log(payload, 'fryjhedfyjndfx');
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.listAllDepartment, payload);
    console.log(response, 'tytttyttydsutd');
    yield put(AuthActions.listAllDepartmentSuccess(response?.data));
    yield put(AuthActions.loadingStop());
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.listAllDepartmentFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* listAllCompany({ payload }) {
  console.log(payload, 'lkjbkjh');
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.listAllCompany, payload);
    console.log(response, 'tytttyttydsutd');
    yield put(AuthActions.listAllCompanySuccess(response?.data));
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

export function* createCompany({ payload }) {
  console.log(payload, 'payloadCreate');

  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.createCompany, payload.dataToSave.formData);
    yield put(AuthActions.createCompanySuccess(response));
    yield put(AuthActions.uploadCompImgSuccess({}));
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

export function* uploadCompImg({ payload }) {
  console.log(payload, 'payloadCreate');

  yield put(AuthActions.loadingStart());
  try {
    const response = yield call(ApiCollections.uploadCompImg, payload.formData);
    yield put(AuthActions.uploadCompImgSuccess(response));
    yield put(AuthActions.loadingStop());
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.uploadCompImgFailure(error));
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

export function* getOneCompany({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.getOneCompany, payload);
    console.log(response, 'rexxxsss');
    yield put(AuthActions.getOneCompanySuccess(response?.data));
    yield put(AuthActions.loadingStop());
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.getOneCompanyFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* editCompany({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.editCompany, payload.dataToSave);
    console.log(response, 'rexxxsss');
    yield put(AuthActions.editCompanySuccess(response?.data));
    yield put(AuthActions.uploadCompImgSuccess({}));
    yield put(AuthActions.loadingStop());
    Swal.fire({
      icon: 'success',
      title: '',
      allowOutsideClick: false,
      text: response.message,
    });
    if (payload.nextFunc) {
      payload.nextFunc();
    }
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.editCompanyFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* deleteCompany({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.deleteCompany, payload.data);

    if (response && response.success) {
      payload.functionStateUpdate();
    }

    console.log(response, 'rexxxsss');
    yield put(AuthActions.deleteCompanySuccess(response?.data));

    yield put(AuthActions.loadingStop());
    Swal.fire({
      icon: 'success',
      title: '',
      allowOutsideClick: false,
      text: response.message,
    });
    yield delay(500);
    window.location.reload();
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.deleteCompanyFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* createContact({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.createContact, payload.dataToSave.formData);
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
    const response = yield call(ApiCollections.editContact, payload.dataToSave);
    console.log(response, 'rexxxsss');
    yield put(AuthActions.editContactSuccess(response?.data));
    yield put(AuthActions.loadingStop());
    Swal.fire({
      icon: 'success',
      title: '',
      allowOutsideClick: false,
      text: response.message,
    });
    if (payload.nextFunc) {
      payload.nextFunc();
    }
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
    if (response && response.success) {
      payload.functionStateUpdate();
    }
    console.log(response, 'rexxxsss');
    yield put(AuthActions.deleteContactSuccess(response?.data));
    yield put(AuthActions.loadingStop());
    Swal.fire({
      icon: 'success',
      title: '',
      allowOutsideClick: false,
      text: response.message,
    });
    yield delay(500);
    window.location.reload();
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
    const response = yield call(ApiCollections.createAdmin, payload.dataToSave.formData);
    yield put(AuthActions.createAdminSuccess(response));
    yield put(AuthActions.loadingStop());
    if (response && response.success) {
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
    } else {
      Swal.fire({
        icon: 'error',
        timer: 5000,
        text: response.error,
      });
    }
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.createAdminFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* listAdmin({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.listAdmin, payload);
    console.log(response, 'rexxxsss');
    yield put(AuthActions.listAdminSuccess(response?.data));
    yield put(AuthActions.loadingStop());
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.listAdminFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* getOneAdmin({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.getOneAdmin, payload);
    console.log(response, 'rexxxsss');
    yield put(AuthActions.getOneAdminSuccess(response?.data));
    yield put(AuthActions.loadingStop());
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.getOneAdminFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* editAdmin({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.editAdmin, payload.dataToSave);
    console.log(response, 'rexxxsss');
    yield put(AuthActions.editAdminSuccess(response?.data));
    yield put(AuthActions.listAdminRequest());
    yield put(AuthActions.loadingStop());
    if (response && response.success) {
      Swal.fire({
        icon: 'success',
        title: '',
        allowOutsideClick: false,
        text: response.message,
      });
    } else {
      Swal.fire({
        text: response.error,
        timer: 5000,
        icon: 'error',
      });
    }
    if (payload.nextFunc) {
      payload.nextFunc();
    }
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.editAdminFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* deleteAdmin({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.deleteAdmin, payload.data);
    if (response && response.success) {
      payload.functionStateUpdate();
    }
    console.log(response, 'rexxxsss');
    yield put(AuthActions.deleteAdminSuccess(response?.data));
    yield put(AuthActions.loadingStop());
    Swal.fire({
      icon: 'success',
      title: '',
      allowOutsideClick: false,
      text: response.message,
    });
    yield delay(500);
    window.location.reload();
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.deleteAdminFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* uploadVideo({ payload }) {
  console.log(payload, 'payloadCreate');

  yield put(AuthActions.loadingStart());
  try {
    const response = yield call(ApiCollections.uploadVideo, payload);
    yield put(AuthActions.createUploadVideoSuccess(response));
    yield put(AuthActions.loadingStop());
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.createUploadVideoFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* createVideo({ payload }) {
  console.log(payload, 'payloadCreate');
  yield put(AuthActions.loadingStart());
  try {
    const response = yield call(ApiCollections.createVideo, payload.dataToSave.formData);
    yield put(AuthActions.createVideoSuccess(response));
    yield put(AuthActions.createUploadVideoSuccess({}));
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
      yield put(AuthActions.createVideoFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* listVideo({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    const response = yield call(ApiCollections.listVideo, payload);
    yield put(AuthActions.listVideoSuccess(response?.data));
    yield put(AuthActions.loadingStop());
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.listVideoFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* getOneVideo({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.getOneVideo, payload);
    console.log(response, 'rexxxsss');
    yield put(AuthActions.getOneVideoSuccess(response?.data));
    yield put(AuthActions.loadingStop());
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.getOneVideoFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* editVideo({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.editVideo, payload.dataToSave);
    console.log(response, 'rexxxsss');
    yield put(AuthActions.editVideoSuccess(response?.data));
    yield put(AuthActions.createUploadVideoSuccess({}));
    yield put(AuthActions.loadingStop());
    Swal.fire({
      icon: 'success',
      title: '',
      allowOutsideClick: false,
      text: response.message,
    });
    if (payload.nextFunc) {
      payload.nextFunc();
    }
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.editVideoFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* deleteVideo({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.deleteVideo, payload.data);
    if (response && response.success) {
      payload.functionStateUpdate();
    }
    console.log(response, 'rexxxsss');
    yield put(AuthActions.deleteVideoSuccess(response?.data));
    yield put(AuthActions.loadingStop());
    Swal.fire({
      icon: 'success',
      title: '',
      allowOutsideClick: false,
      text: response.message,
    });
    yield delay(500);
    window.location.reload();
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.deleteVideoFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* getAllReport({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    const response = yield call(ApiCollections.getAllReport, payload);
    yield put(AuthActions.getAllReportSuccess(response?.data));
    yield put(AuthActions.loadingStop());
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.getAllReportFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* createAccess({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    const response = yield call(ApiCollections.createAccess, payload.dataToSave.formData);
    yield put(AuthActions.createAccessSuccess(response));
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
      yield put(AuthActions.createAccessFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* listAccess({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.listAccess, payload);
    console.log(response, 'tytttyttydsutd');
    yield put(AuthActions.listAccessSuccess(response?.data));
    yield put(AuthActions.loadingStop());
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.listAccessFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* getOneAccess({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.getOneAccess, payload);
    console.log(response, 'rexxxsss');
    yield put(AuthActions.getOneAccessSuccess(response?.data));
    yield put(AuthActions.loadingStop());
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.getOneAccessFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* editAccess({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.editAccess, payload.dataToSave);
    console.log(response, 'rexxxsss');
    yield put(AuthActions.editAccessSuccess(response?.data));
    yield put(AuthActions.loadingStop());
    Swal.fire({
      icon: 'success',
      title: '',
      allowOutsideClick: false,
      text: response.message,
    });
    if (payload.nextFunc) {
      payload.nextFunc();
    }
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.editAccessFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* uploadFileArticle({ payload }) {
  console.log(payload, 'payloadCreate');

  yield put(AuthActions.loadingStart());
  try {
    const response = yield call(ApiCollections.uploadFileArticle, payload.formData);
    yield put(AuthActions.UpArticleSuccess(response));
    yield put(AuthActions.loadingStop());
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.UpArticleFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* createArticle({ payload }) {
  console.log(payload, 'payloadCreate');
  yield put(AuthActions.loadingStart());
  try {
    const response = yield call(ApiCollections.createArticle, payload.dataToSave.formData);
    yield put(AuthActions.createArticleSuccess(response));
    yield put(AuthActions.UpArticleSuccess({}));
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
      yield put(AuthActions.createArticleFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* listArticle({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.listArticle, payload);
    console.log(response, 'tytttyttydsutd');
    yield put(AuthActions.listArticleSuccess(response?.data));
    yield put(AuthActions.loadingStop());
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.listArticleFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* getOneArticle({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.getOneArticle, payload);
    console.log(response, 'rexxxsss');
    yield put(AuthActions.getOneArticleSuccess(response?.data));
    yield put(AuthActions.loadingStop());
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.getOneArticleFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* editArticle({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.editArticle, payload.dataToSave);
    console.log(response, 'rexxxsss');
    yield put(AuthActions.editArticleSuccess(response?.data));
    yield put(AuthActions.UpArticleSuccess({}));
    yield put(AuthActions.loadingStop());
    Swal.fire({
      icon: 'success',
      title: '',
      allowOutsideClick: false,
      text: response.message,
    });
    if (payload.nextFunc) {
      payload.nextFunc();
    }
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.editArticleFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* deleteArticle({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.deleteArticle, payload.data);
    console.log(response, 'rexxxsss');
    if (response && response.success) {
      payload.functionStateUpdate();
    }

    yield put(AuthActions.deleteArticleSuccess(response?.data));
    yield put(AuthActions.loadingStop());
    Swal.fire({
      icon: 'success',
      title: '',
      allowOutsideClick: false,
      text: response.message,
    });
    yield delay(500);
    window.location.reload();
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.deleteArticleFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* createWebinar({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.createWebinar, payload.dataToSave.formData);
    yield put(AuthActions.createWebinarSuccess(response));
    yield put(AuthActions.UpImageWebSuccess({}));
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
      yield put(AuthActions.createWebinarFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* listWebinar({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.listWebinar, payload);
    console.log(response, 'tytttyttydsutd');
    yield put(AuthActions.listWebinarSuccess(response?.data));
    yield put(AuthActions.loadingStop());
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.listWebinarFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* getOneWebinar({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.getOneWebinar, payload);
    console.log(response, 'rexxxsss');
    yield put(AuthActions.getOneWebinarSuccess(response?.data));
    yield put(AuthActions.loadingStop());
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.getOneWebinarFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* editWebinar({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.editWebinar, payload.dataToSave);
    console.log(response, 'rexxxsss');
    yield put(AuthActions.editWebinarSuccess(response?.data));
    yield put(AuthActions.UpImageWebSuccess({}));
    yield put(AuthActions.loadingStop());
    Swal.fire({
      icon: 'success',
      title: '',
      allowOutsideClick: false,
      text: response.message,
    });
    if (payload.nextFunc) {
      payload.nextFunc();
    }
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.editWebinarFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* deleteWebinar({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.deleteWebinar, payload.data);
    if (response && response.success) {
      payload.functionStateUpdate();
    }
    console.log(response, 'rexxxsss');
    yield put(AuthActions.deleteWebinarSuccess(response?.data));
    yield put(AuthActions.loadingStop());
    Swal.fire({
      icon: 'success',
      title: '',
      allowOutsideClick: false,
      text: response.message,
    });
    yield delay(500);
    window.location.reload();
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.deleteWebinarFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* uploadImgWeb({ payload }) {
  console.log(payload, 'payloadCreate');

  yield put(AuthActions.loadingStart());
  try {
    const response = yield call(ApiCollections.uploadImgWeb, payload.formData);
    yield put(AuthActions.UpImageWebSuccess(response));
    yield put(AuthActions.loadingStop());
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.UpImageWebFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* listAllUsersDept({ payload }) {
  console.log(payload, 'fryjhedfyjndfx');
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.listAllUsersDept, payload);
    console.log(response, 'tytttyttydsutd');
    yield put(AuthActions.ListAllDeptUsersSuccess(response?.data));
    yield put(AuthActions.loadingStop());
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.ListAllDeptUsersFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* createUser({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.createUser, payload.dataToSave.formData);
    yield put(AuthActions.createUserSuccess(response));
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
      yield put(AuthActions.createUserFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* listUser({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.listUser, payload);
    console.log(response, 'tytttyttydsutd');
    yield put(AuthActions.listUserSuccess(response?.data));
    yield put(AuthActions.loadingStop());
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.listUserFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* getOneUser({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.getOneUser, payload);
    console.log(response, 'rexxxsss');
    yield put(AuthActions.getOneUserSuccess(response?.data));
    yield put(AuthActions.loadingStop());
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.getOneUserFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* editUser({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.editUser, payload.dataToSave);
    console.log(response, 'rexxxsss');
    yield put(AuthActions.editUserSuccess(response?.data));
    yield put(AuthActions.loadingStop());
    Swal.fire({
      icon: 'success',
      title: '',
      allowOutsideClick: false,
      text: response.message,
    });
    if (payload.nextFunc) {
      payload.nextFunc();
    }
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.editUserFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* deleteUser({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.deleteUser, payload.data);
    if (response && response.success) {
      payload.functionStateUpdate();
    }
    console.log(response, 'rexxxsss');
    yield put(AuthActions.deleteUserSuccess(response?.data));
    yield put(AuthActions.loadingStop());
    Swal.fire({
      icon: 'success',
      title: '',
      allowOutsideClick: false,
      text: response.message,
    });
    yield delay(500);
    window.location.reload();
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.deleteUserFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* logoutUser({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.logoutUser, payload.data);
    if (response && response.success) {
      setTimeout(() => {
        payload.functionStateUpdate();
      }, '3000');
    }
    console.log(response, 'rexxxsss');
    yield put(AuthActions.logoutUserSuccess(response?.data));
    yield put(AuthActions.loadingStop());

    Swal.fire({
      icon: 'success',
      title: '',
      allowOutsideClick: false,
      text: response.message,
    });
    setTimeout(() => {
      window.location.reload();
    }, '2000');
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.logoutUserFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* createChallenge({ payload }) {
  console.log(payload, 'payloadCreate');

  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.createChallenge, payload.dataToSave.formData);
    yield put(AuthActions.createChallengeSuccess(response));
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
      yield put(AuthActions.createChallengeFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* getChallengeslist({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.getChallengeslist, payload);
    console.log(response, 'rexxxsss');
    yield put(AuthActions.listChallengesSuccess(response?.data));
    yield put(AuthActions.loadingStop());
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.listChallengesFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* getOneChallenge({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.getOneChallenge, payload);
    console.log(response, 'rexxxsss');
    yield put(AuthActions.getOneChallengesSuccess(response?.data));
    yield put(AuthActions.loadingStop());
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.getOneChallengesFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* editChallenge({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.editChallenge, payload.dataToSave);
    console.log(response, 'rexxxsss');
    yield put(AuthActions.editChallengesSuccess(response?.data));
    yield put(AuthActions.loadingStop());
    Swal.fire({
      icon: 'success',
      title: '',
      allowOutsideClick: false,
      text: response.message,
    });
    if (payload.nextFunc) {
      payload.nextFunc();
    }
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.editChallengesFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* likeWeblist({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.likeWeblist, payload);
    console.log(response, 'rexxxsss');
    yield put(AuthActions.likeWebSuccess(response?.data));
    yield put(AuthActions.loadingStop());
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.likeWebFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* getActiveCodelist({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.getActiveCodelist, payload);
    console.log(response, 'rexxxsss');
    yield put(AuthActions.activeCodeSuccess(response?.data));
    yield put(AuthActions.loadingStop());
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.activeCodeFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* getVideoViewlist({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.getVideoViewlist, payload);
    console.log(response, 'rexxxsss');
    yield put(AuthActions.videoViewSuccess(response?.data));
    yield put(AuthActions.loadingStop());
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.videoViewFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* exportCodes({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.exportCodes, payload.data);
    console.log(response, 'tytttyttydsutd');
    yield put(AuthActions.exportCodesSuccess(response?.data));
    yield put(AuthActions.loadingStop());
    Swal.fire('', 'Data exported Successfully!', 'success');
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.exportCodesFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* importCodes({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.importCodes, payload);
    console.log(response, 'tytttyttydsutd');
    yield put(AuthActions.importCodesSuccess(response?.data));
    yield put(AuthActions.loadingStop());
    setTimeout(() => {
      window.location.reload();
    }, '1000');
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.importCodesFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* forgetPassword({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload777', payload);
    const response = yield call(ApiCollections.forgetPassword, payload.formValues);
    console.log(response, 'tytttyttydsutd');
    yield put(AuthActions.forgetPassSuccess(response?.data));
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
      yield put(AuthActions.forgetPassFailure(error));
      yield put(AuthActions.loadingStop());
    }
  }
}

/*************************************************/

export function* getOverviewlist({ payload }) {
  yield put(AuthActions.loadingStart());
  try {
    console.log('payload.data', payload);
    const response = yield call(ApiCollections.getOverviewlist, payload);
    console.log(response, 'rexxxsss');
    yield put(AuthActions.listOverviewSuccess(response?.data));
    yield put(AuthActions.loadingStop());
  } catch (error) {
    if (error?.response?.status === 401) {
      yield put(AuthActions.refreshTokenRequest());
    } else {
      yield put(AuthActions.listOverviewFailure(error));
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
    yield takeLatest(AuthActionTypes.SIGN_IN_VERIFY_REQ, signInVerify),
    yield takeLatest(AuthActionTypes.SIGN_OUT_REQUEST, signOut),
    yield takeLatest(AuthActionTypes.CREATE_DEPT_REQ, createDepartment),
    yield takeLatest(AuthActionTypes.LIST_DEPT_REQ, listDepartment),
    yield takeLatest(AuthActionTypes.GETONE_DEPT_REQ, getOneDepartment),
    yield takeLatest(AuthActionTypes.EDIT_DEPT_REQ, editDepartment),
    yield takeLatest(AuthActionTypes.DELETE_DEPT_REQ, deleteDepartment),
    yield takeLatest(AuthActionTypes.LIST_AllDPT_REQ, listAllDepartment),
    yield takeLatest(AuthActionTypes.LIST_AllCOMP_REQ, listAllCompany),
    yield takeLatest(AuthActionTypes.CREATE_COMPANY_REQ, createCompany),
    yield takeLatest(AuthActionTypes.COMP_IMGUPLOAD_REQ, uploadCompImg),
    yield takeLatest(AuthActionTypes.LIST_COMPANY_REQ, listCompany),
    yield takeLatest(AuthActionTypes.GETONE_COMPANY_REQ, getOneCompany),
    yield takeLatest(AuthActionTypes.EDIT_COMPANY_REQ, editCompany),
    yield takeLatest(AuthActionTypes.DELETE_COMPANY_REQ, deleteCompany),
    yield takeLatest(AuthActionTypes.CREATE_CONTACT_REQ, createContact),
    yield takeLatest(AuthActionTypes.LIST_CONTACT_REQ, listContact),
    yield takeLatest(AuthActionTypes.GETONE_CONTACT_REQ, getOneContact),
    yield takeLatest(AuthActionTypes.EDIT_CONTACT_REQ, editContact),
    yield takeLatest(AuthActionTypes.DELETE_CONTACT_REQ, deleteContact),
    yield takeLatest(AuthActionTypes.CREATE_ADMIN_REQ, createAdmin),
    yield takeLatest(AuthActionTypes.LIST_ADMIN_REQ, listAdmin),
    yield takeLatest(AuthActionTypes.GETONE_ADMIN_REQ, getOneAdmin),
    yield takeLatest(AuthActionTypes.EDIT_ADMIN_REQ, editAdmin),
    yield takeLatest(AuthActionTypes.DELETE_ADMIN_REQ, deleteAdmin),
    yield takeLatest(AuthActionTypes.CREATE_UPVIDEO_REQ, uploadVideo),
    yield takeLatest(AuthActionTypes.CREATE_VIDEO_REQ, createVideo),
    yield takeLatest(AuthActionTypes.LIST_VIDEO_REQ, listVideo),
    yield takeLatest(AuthActionTypes.GETONE_VIDEO_REQ, getOneVideo),
    yield takeLatest(AuthActionTypes.EDIT_VIDEO_REQ, editVideo),
    yield takeLatest(AuthActionTypes.DELETE_VIDEO_REQ, deleteVideo),
    yield takeLatest(AuthActionTypes.GETALL_REPORT_REQ, getAllReport),
    yield takeLatest(AuthActionTypes.CREATE_ACCESS_REQ, createAccess),
    yield takeLatest(AuthActionTypes.LIST_ACCESS_REQ, listAccess),
    yield takeLatest(AuthActionTypes.GETONE_ACCESS_REQ, getOneAccess),
    yield takeLatest(AuthActionTypes.EDIT_ACCESS_REQ, editAccess),
    yield takeLatest(AuthActionTypes.CREATE_UPFILE_REQ, uploadFileArticle),
    yield takeLatest(AuthActionTypes.CREATE_ARTICLE_REQ, createArticle),
    yield takeLatest(AuthActionTypes.LIST_ARTICLE_REQ, listArticle),
    yield takeLatest(AuthActionTypes.GETONE_ARTICLE_REQ, getOneArticle),
    yield takeLatest(AuthActionTypes.EDIT_ARTICLE_REQ, editArticle),
    yield takeLatest(AuthActionTypes.DELETE_ARTICLE_REQ, deleteArticle),
    yield takeLatest(AuthActionTypes.CREATE_WEB_REQ, createWebinar),
    yield takeLatest(AuthActionTypes.LIST_WEBINAR_REQ, listWebinar),
    yield takeLatest(AuthActionTypes.GETONE_WEB_REQ, getOneWebinar),
    yield takeLatest(AuthActionTypes.EDIT_WEB_REQ, editWebinar),
    yield takeLatest(AuthActionTypes.DELETE_WEBINAR_REQ, deleteWebinar),
    yield takeLatest(AuthActionTypes.CREATE_UPIMAGE_REQ, uploadImgWeb),
    yield takeLatest(AuthActionTypes.LIST_USERDEPT_REQ, listAllUsersDept),
    yield takeLatest(AuthActionTypes.CREATE_USER_REQ, createUser),
    yield takeLatest(AuthActionTypes.LIST_USER_REQ, listUser),
    yield takeLatest(AuthActionTypes.GETONE_USER_REQ, getOneUser),
    yield takeLatest(AuthActionTypes.EDIT_USER_REQ, editUser),
    yield takeLatest(AuthActionTypes.DELETE_USER_REQ, deleteUser),
    yield takeLatest(AuthActionTypes.LOGOUT_USER_REQ, logoutUser),
    yield takeLatest(AuthActionTypes.CREATE_CHLG_REQ, createChallenge),
    yield takeLatest(AuthActionTypes.LIST_CHLG_REQ, getChallengeslist),
    yield takeLatest(AuthActionTypes.GETONE_CHLG_REQ, getOneChallenge),
    yield takeLatest(AuthActionTypes.EDIT_CHLG_REQ, editChallenge),
    yield takeLatest(AuthActionTypes.LIKE_WEB_REQ, likeWeblist),
    yield takeLatest(AuthActionTypes.ACTIVE_CODE_REQ, getActiveCodelist),
    yield takeLatest(AuthActionTypes.VIDEO_VIEW_REQ, getVideoViewlist),
    yield takeLatest(AuthActionTypes.EXPORT_CODES_REQ, exportCodes),
    yield takeLatest(AuthActionTypes.IMPORT_CODES_REQ, importCodes),
    yield takeLatest(AuthActionTypes.FORGET_PASS_REQ, forgetPassword),
    yield takeLatest(AuthActionTypes.OVERVIEW_REQ, getOverviewlist),
    yield takeLatest(AuthActionTypes.REFRESH_TOKEN_REQ, refreshToken),
  ]);
}
/*************************************************/
