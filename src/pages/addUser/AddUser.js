import React, { useState, useEffect } from 'react';
import { useIntl } from 'react-intl';
import * as S from './addUser.styles';
import { Grid } from '@material-ui/core';
import { useDispatch, useSelector } from 'react-redux';

//component
import Layout from 'components/layout/Layout';
import { Formik } from 'formik';
import * as Yup from 'yup';
import TranslationMessage from 'configs/translations/TranslationMessage';
import * as AuthActions from 'redux/auth/auth.actions';

const AddUser = () => {
  const intl = useIntl();
  const dispatch = useDispatch();

  const [departmentIds, setDepartmentIds] = useState('');

  const DeptUsersList = useSelector(state => state.auth.DeptUsersList);
  console.log(DeptUsersList, 'DeptUsersList');

  useEffect(() => {
    dispatch(AuthActions.ListAllDeptUsersRequest());
  }, []);

  const initialValues = {
    firstName: '',
    lastName: '',
    accessCode: '',
    email: '',
  };

  const validationSchema = Yup.object({
    accessCode: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
    firstName: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
    lastName: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
  });

  const onFormSubmit = () => {};

  return (
    <Layout heading={intl.formatMessage({ id: 'addUser' })}>
      <S.FormContainer>
        <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={onFormSubmit}>
          {({ handleSubmit, handleChange, values, errors }) => (
            <S.Form noValidate autoComplete="off" onSubmit={handleSubmit}>
              <S.EditInputContainer>
                <input
                  style={{ borderRadius: '8px', border: '1px solid grey', width: '70%', padding: '12px 12px' }}
                  type="text"
                  name="firstName"
                  value={values.firstName}
                  onChange={handleChange}
                  error={errors.firstName}
                  placeholder={intl.formatMessage({ id: 'ph.firstName' })}
                />
                <S.ErrorMessage>{errors.firstName}</S.ErrorMessage>
              </S.EditInputContainer>
              <S.EditInputContainer>
                <input
                  style={{ borderRadius: '8px', border: '1px solid grey', width: '70%', padding: '12px 12px' }}
                  type="text"
                  name="lastName"
                  value={values.lastName}
                  onChange={handleChange}
                  error={errors.firstName}
                  placeholder={intl.formatMessage({ id: 'ph.lastName' })}
                />
                <S.ErrorMessage>{errors.lastName}</S.ErrorMessage>
              </S.EditInputContainer>
              <S.EditInputContainer>
                <input
                  style={{ borderRadius: '8px', border: '1px solid grey', width: '70%', padding: '12px 12px' }}
                  type="email"
                  name="email"
                  value={values.email}
                  onChange={handleChange}
                  error={errors.email}
                  placeholder={intl.formatMessage({ id: 'ph.email' })}
                />
                <S.ErrorMessage>{errors.email}</S.ErrorMessage>
              </S.EditInputContainer>
              <S.EditInputContainer>
                <input
                  style={{ borderRadius: '8px', border: '1px solid grey', width: '70%', padding: '12px 12px' }}
                  type="text"
                  name="accessCode"
                  value={values.accessCode}
                  onChange={handleChange}
                  error={errors.accessCode}
                  placeholder={intl.formatMessage({ id: 'ph.accessCode' })}
                />
                <S.ErrorMessage>{errors.accessCode}</S.ErrorMessage>
              </S.EditInputContainer>
              <S.dropInputContainer>
                <Grid item xs={4}>
                  <S.Title>
                    <TranslationMessage id="drop_deptId" />
                  </S.Title>
                  <select
                    name="deptId"
                    id="deptId"
                    onChange={e => {
                      console.log(e.target.value);
                      setDepartmentIds(e.target.value);
                    }}
                    style={{ padding: '8px', borderRadius: '6px', width: '50%' }}
                  >
                    <option value="">Select company</option>
                    {DeptUsersList?.map(opt => (
                      <option value={opt?._id}>{opt?.name}</option>
                    ))}
                  </select>
                </Grid>
                <S.EditInputContainer>
                  <S.Head style={{ color: '#000' }}>Status</S.Head>
                  <div>
                    <S.CheckBoxWrapper>
                      <S.CheckBox id="checkbox" type="checkbox" />
                      <S.CheckBoxLabel htmlFor="checkbox" />
                    </S.CheckBoxWrapper>
                  </div>
                </S.EditInputContainer>
              </S.dropInputContainer>
              <S.Button type="submit">
                <TranslationMessage id="button.save" />
              </S.Button>
            </S.Form>
          )}
        </Formik>
      </S.FormContainer>
    </Layout>
  );
};

export default AddUser;
