import React from 'react';
import { Formik } from 'formik';
import * as Yup from 'yup';
import * as S from './login.styles';
import { useIntl } from 'react-intl';
import { useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';

import { ROOT } from '../../routes/routes';
// Components
import Input from 'components/formComponents/input/Input';
import TranslationMessage from 'configs/translations/TranslationMessage';
import Button from 'components/formComponents/button/Button';
import Loader from 'components/loader/Loader';

const Login = () => {
  const intl = useIntl();

  const history = useHistory();
  const loading = useSelector(state => state.auth.loading);

  const initialValues = {
    userId: '',
    password: '',
  };

  const validationSchema = Yup.object().shape({
    userId: Yup.string().required('Required'),
    password: Yup.string().required('Required'),
  });

  return (
    <S.loginContainer>
      <S.loginInnerContainer>
        <Formik initialValues={initialValues} validationSchema={validationSchema}>
          {({ handleSubmit, handleChange, values, errors }) => (
            <form noValidate autoComplete="off" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column' }}>
              <S.LoginInputContainer>
                <Input
                  type="text"
                  placeholder={intl.formatMessage({ id: 'placeholder.userId' })}
                  error={errors.userId}
                  name="userId"
                  onChange={handleChange}
                  value={values.userId}
                  filled
                  style={{ marginBottom: '12px' }}
                />
              </S.LoginInputContainer>
              <S.LoginInputContainer>
                <Input
                  type="password"
                  placeholder={intl.formatMessage({
                    id: 'placeholder.pwd',
                  })}
                  error={errors.password}
                  name="password"
                  onChange={handleChange}
                  value={values.password}
                  filled
                  style={{ marginBottom: '12px' }}
                />
              </S.LoginInputContainer>
              <S.ForgotPassword style={{ marginBottom: '8px' }} onClick={() => history.push('/forgotPassword')}>
                Forgot Password?
              </S.ForgotPassword>
              <Button textColor="var(--grey)" color="var(--yellow)" onClick={() => history.push(ROOT)} style={{ width: '100%', height: '60px' }}>
                <TranslationMessage id="button.login" />
              </Button>
              <Loader loading={loading} top="-135px" />
            </form>
          )}
        </Formik>
      </S.loginInnerContainer>
    </S.loginContainer>
  );
};

export default Login;
