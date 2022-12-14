import React, { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import * as S from './addUser.styles';
import { Grid } from '@material-ui/core';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';

//component
import Layout from 'components/layout/Layout';
import { Formik } from 'formik';
import * as Yup from 'yup';
import TranslationMessage from 'configs/translations/TranslationMessage';
import * as AuthActions from 'redux/auth/auth.actions';
import { USERS } from 'routes/routes';

const AddUser = props => {
  const intl = useIntl();
  const history = useHistory();
  const dispatch = useDispatch();
  const editData = props?.location?.state;
  console.log(editData, 'editData');

  const [departmentIds, setDepartmentIds] = useState(editData ? editData.department : '');

  const DeptUsersList = useSelector(state => state.auth.DeptUsersList);
  console.log(DeptUsersList, 'DeptUsersList');

  const [status, setStatus] = useState(editData ? editData?.status : status);

  useEffect(() => {
    if (editData) {
      setDepartmentIds(editData.department);
      setStatus(editData?.status);
    }
  }, [editData]);

  useEffect(() => {
    dispatch(AuthActions.getOneUserRequest());
  }, []);

  useEffect(() => {
    dispatch(AuthActions.ListAllDeptUsersRequest());
  }, []);

  useEffect(() => {
    if (editData && editData.department) {
      const compData = DeptUsersList.filter(departmentData => departmentData.name === editData.department);
      if (compData.length) {
        setDepartmentIds(compData[0]._id);
      }
    }
  }, [DeptUsersList]);

  const initialValues = {
    firstName: editData ? editData?.firstName : '',
    lastName: editData ? editData?.lastName : '',
    accessCode: editData ? editData?.accessCode : '',
    email: editData ? editData?.email : '',
  };

  const validationSchema = Yup.object({
    accessCode: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
    firstName: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
    lastName: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
    email: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
  });

  const onFormSubmit = (values, { resetForm }) => {
    const formData = new FormData();
    formData.append('firstName', values.firstName);
    formData.append('lastName', values.lastName);
    formData.append('accessCode', values.accessCode);
    formData.append('email', values.email);
    formData.append('departmentId', departmentIds);

    if (editData) {
      formData.append('status', status);
    }

    if (editData) {
      dispatch(
        AuthActions.editUserRequest({
          id: editData?._id,
          data: formData,
        })
      );
    } else {
      dispatch(
        AuthActions.createUserRequest({
          formData,
        })
      );
    }
    history.push({ pathname: USERS });
    resetForm();
  };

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
                    name="departmentId"
                    onChange={e => {
                      setDepartmentIds(e.target.value);
                    }}
                    style={{ padding: '8px', borderRadius: '6px', width: '50%' }}
                  >
                    <option value="">Select Department</option>
                    {DeptUsersList?.map(opt => (
                      <option selected={opt?.name === departmentIds || opt?._id === departmentIds} value={opt?._id}>
                        {opt?.name}
                      </option>
                    ))}
                  </select>
                </Grid>
                <S.EditInputContainer>
                  <S.Head style={{ color: '#000' }}>Status</S.Head>
                  <div>
                    <S.CheckBoxWrapper>
                      <S.CheckBox
                        id="checkbox"
                        type="checkbox"
                        checked={status}
                        onChange={e => {
                          console.log(e.target.checked, 'cccc');
                          if (e.target.checked === true) {
                            setStatus(true);
                          } else {
                            setStatus(false);
                          }
                        }}
                      />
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
