import React, { useState } from 'react';
import { Formik } from 'formik';
import * as Yup from 'yup';
import * as S from './login.styles';
import { useIntl } from 'react-intl';
import { useSelector, useDispatch } from 'react-redux';
import { useHistory } from 'react-router-dom';
import OtpInput from 'react-otp-input';
import { Button, Modal } from 'antd';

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
  const [passEmail, setPassEmail] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [tempPass, setTempPass] = useState('');

  const token = useSelector(state => state.auth.token);
  const authenticated = token?.token;

  if (authenticated) history.push(ROOT);

  const [isModalOpen, setIsModalOpen] = useState(false);

  const showModal = () => {
    setIsModalOpen(true);
  };

  const handleOk = () => {
    setIsModalOpen(false);
  };

  const handleCancel = () => {
    setIsModalOpen(false);
  };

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
    } else {
      if (otp.length === 5) {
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

  const handleClick = () => {
    console.log(passEmail, 'email22');
    dispatch(
      AuthActions.forgetPassRequest({
        formValues: { email: passEmail },
      })
    );
    setShowPass(true);
  };

  const handleOtpChange = otpVal => setOtp(otpVal);
  const handleResendOtp = dt => {
    console.log(dt.email, 'valuessss123553');
    dispatch(
      AuthActions.signInRequest({
        formValues: {
          email: dt.email,
          password: dt.password,
        },
      })
    );
  };

  return (
    <>
      {/* <Modal title="Basic Modal" open={isModalOpen} onOk={handleOk} onCancel={handleCancel}>
        <div>
          <input
            style={{ borderRadius: '6px', width: '90%', padding: '6px 6px', border: '1px solid grey', fontSize: '16px' }}
            type="email"
            name="title"
            placeholder=""
            required
            onChange={e => setPassEmail(e.target.value)}
          />
          <button style={{ marginTop: '6px' }} onClick={handleClick}>
            Forgot Password
          </button>

          {false && (
            <input
              style={{ borderRadius: '8px', width: '70%', padding: '12px 12px', border: '1px solid grey', fontSize: '16px' }}
              type="password"
              name="title"
              placeholder="Temporary password"
            />
          )}
        </div>
      </Modal> */}

      <Modal
        title="Forgot Password"
        open={isModalOpen}
        onOk={handleOk}
        onCancel={handleCancel}
        // visible={isModalVisible}
        okText={'Submit'}
        cancelText={'Cancel'}
        centered
        okButtonProps={
          {
            // disabled: /\S+@\S+\.\S+/.test(passEmail) ? false : true,
          }
        }
      >
        <div>
          <label>Email: </label>
          <Input
            placeholder="john@mail.com"
            style={{ margin: '5px 0', border: '1px solid grey', borderRadius: '8px' }}
            onChange={e => setPassEmail(e.target.value)}
            value={passEmail}
          />
          {!/\S+@\S+\.\S+/.test(passEmail) && <p style={{ color: 'red' }}>Email Required</p>}

          {showPass && (
            <Input
              type="password"
              placeholder="Enter Temporary Password"
              style={{ margin: '5px 0', border: '1px solid grey', borderRadius: '8px' }}
              onChange={e => setTempPass(e.target.value)}
              value={tempPass}
            />
          )}
          {!showPass && (
            <Button disabled={/\S+@\S+\.\S+/.test(passEmail) ? false : true} onClick={handleClick}>
              Get Password
            </Button>
          )}
        </div>
      </Modal>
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
                        numInputs={5}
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
                          color: 'black',
                          fontFamily: 'DMSansBold',
                          fontSize: '20px',
                        }}
                        isInputNum
                        separator={<span></span>}
                      />
                      <S.ResentOtp onClick={() => handleResendOtp(values)}>
                        <TranslationMessage id="resend_otp" />
                      </S.ResentOtp>
                    </div>
                  )}
                </S.InputField>
                <div style={{ display: 'flex', justifyContent: 'flex-end', width: '100%' }} onClick={showModal}>
                  <S.forgetPassword>
                    <TranslationMessage id="forget_pass" />
                  </S.forgetPassword>
                </div>

                <S.Button type="submit">
                  <TranslationMessage id="button.login" />
                </S.Button>
                <Loader loading={loading} top="-135px" />
              </form>
            )}
          </Formik>
        </S.LoginInnerContainer>
      </S.LoginContainer>
    </>
  );
};

export default Login;
