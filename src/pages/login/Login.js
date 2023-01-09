import React, { useState } from 'react';
import { Formik } from 'formik';
import * as Yup from 'yup';
import * as S from './login.styles';
import { useIntl } from 'react-intl';
import { useSelector, useDispatch } from 'react-redux';
import { useHistory } from 'react-router-dom';
import OtpInput from 'react-otp-input';

import { ROOT } from '../../routes/routes';
// Components
import Input from 'components/formComponents/input/Input';
import TranslationMessage from 'configs/translations/TranslationMessage';
import * as AuthActions from 'redux/auth/auth.actions';

import Loader from 'components/loader/Loader';

// Images
import Logo from 'assets/images/logo.svg';

const Login = () => {
  const intl = useIntl();

  const history = useHistory();
  const dispatch = useDispatch();
  const loading = useSelector(state => state.auth.loading);

  const [otp, setOtp] = useState(null);
  const [showOTP, setShowOTP] = useState(null);

  const token = useSelector(state => state.auth.token);
  const authenticated = token?.token;

  if (authenticated) history.push(ROOT);

  const loginRedirection = data => {
    console.log(data, 'data122');
    if (data === 3) {
      history.push('/');
    } else if (data === 2) {
      history.push('/users');
    } else {
      history.push('/login');
    }
  };

  React.useEffect(() => {
    const isLoggedInLocal = window.localStorage.getItem('token');

    console.log(isLoggedInLocal, 'isLoggedIn');

    if (isLoggedInLocal) {
      history.push('/');
    }
    if (!isLoggedInLocal) {
      history.push('/login');
    }
  }, []);

  const initialValues = {
    email: '',
    password: '',
  };
  const validationSchema = Yup.object({
    email: Yup.string()
      .required(intl.formatMessage({ id: 'required_email' }))
      .email(intl.formatMessage({ id: 'valid_email' })),
    password: Yup.string()
      .required(intl.formatMessage({ id: 'required_password' }))
      .min(8, intl.formatMessage({ id: 'valid_pwd_length' })),
  });

  // const onFormSubmit = (values, { resetForm }) => {
  //   dispatch(
  //     AuthActions.signInRequest({
  //       formValues: { email: values.email, password: values.password },
  //       func: loginRedirection,
  //     })
  //   );
  //   resetForm();
  // };

  const onFormSubmit = (values, { resetForm }) => {
    if (!showOTP) {
      dispatch(
        AuthActions.signInRequest({
          formValues: { email: values.email, password: values.password },
          func: () => {
            setShowOTP(true);
            setEmail(values.email);
          },
        })
      );
      setShowOTP(true);
    } else {
      if (otp.length === 6) {
        dispatch(
          AuthActions.signInVerifyRequest({
            formValues: {
              email: values.email,
              verificationCode: +otp,
            },
            func: loginRedirection,
          })
        );
      } else {
        Swal.fire({
          icon: 'error',
          title: 'Error',
          text: `${intl.formatMessage({ id: 'msg.otp' })}`,
          timer: 5000,
        });
      }
    }
  };

  const handleClick = data => {
    console.log(data.email, 'values.email22');
    dispatch(
      AuthActions.forgetPassRequest({
        formValues: { email: data.email },
      })
    );
  };

  const handleOtpChange = otpVal => setOtp(otpVal);
  // const handleResendOtp = () => {
  //   console.log(email, 'valuessss');
  //   dispatch(
  //     AuthActions.resentOtpRequest({
  //       formValues: {
  //         email: values.email,
  //         password: values.password,
  //       },
  //     })
  //   );
  // };

  return (
    <S.LoginContainer>
      <S.LoginInnerContainer>
        <S.LoginImage>
          <img src={Logo} type="image/svg+xml" aria-label="BGM Logo" />
        </S.LoginImage>
        <S.TitleText>
          <TranslationMessage id="welcome_login" />
        </S.TitleText>
        <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={onFormSubmit}>
          {({ handleSubmit, handleChange, values, errors }) => (
            <form noValidate autoComplete="off" onSubmit={handleSubmit}>
              <S.InputField>
                <Input
                  filled
                  type="text"
                  name="email"
                  maxLength={30}
                  value={values.email}
                  error={errors.email}
                  onChange={handleChange}
                  placeholder={intl.formatMessage({ id: 'placeholder.userId' })}
                />
              </S.InputField>
              <S.InputField>
                <Input
                  filled
                  type="password"
                  name="password"
                  minLength={8}
                  maxLength={20}
                  value={values.password}
                  error={errors.password}
                  onChange={handleChange}
                  placeholder={intl.formatMessage({ id: 'placeholder.pwd' })}
                />
                {showOTP && (
                  <div style={{ marginBottom: '16px', marginTop: '30px' }}>
                    <OtpInput
                      value={otp}
                      onChange={handleOtpChange}
                      numInputs={6}
                      containerStyle={{
                        justifyContent: 'center',
                      }}
                      inputStyle={{
                        width: '50px',
                        height: '50px',
                        marginRight: '10px',
                        backgroundColor: '#ccc',
                        border: 'none',
                        borderRadius: '18px',
                        color: 'white',
                        fontFamily: 'DMSansBold',
                        fontSize: '20px',
                      }}
                      isInputNum
                      separator={<span></span>}
                    />
                    {/* <S.ResentOtp onClick={handleResendOtp}>
                      <TranslationMessage id="resend_otp" />
                    </S.ResentOtp> */}
                  </div>
                )}
              </S.InputField>

              <S.forgetPassword onClick={() => handleClick(values)}>
                <TranslationMessage id="forget_pass" />
              </S.forgetPassword>

              <S.Button type="submit">
                <TranslationMessage id="button.login" />
              </S.Button>
              <Loader loading={loading} top="-135px" />
            </form>
          )}
        </Formik>
      </S.LoginInnerContainer>
    </S.LoginContainer>
  );
};

export default Login;
