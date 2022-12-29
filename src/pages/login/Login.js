import React from 'react';
import { Formik } from 'formik';
import * as Yup from 'yup';
import * as S from './login.styles';
import { useIntl } from 'react-intl';
import { useSelector, useDispatch } from 'react-redux';
import { useHistory } from 'react-router-dom';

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

  const token = useSelector(state => state.auth.token);
  const authenticated = token?.token;

  if (authenticated) history.push(ROOT);

  const loginRedirection = data => {
    if (data === 3) {
      history.push('/');
    } else {
      history.push('/users');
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
    dispatch(
      AuthActions.signInRequest({
        formValues: { email: values.email, password: values.password },
        func: loginRedirection,
      })
    );
    resetForm();
  };

  const handleClick = data => {
    console.log(data.email, 'values.email22');
    dispatch(
      AuthActions.forgetPassRequest({
        formValues: { email: data.email },
      })
    );
  };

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
