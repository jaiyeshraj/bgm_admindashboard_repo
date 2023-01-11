import React, { useState, useEffect } from 'react';
import { useIntl } from 'react-intl';
import * as S from './addAdmin.styles';
import { useDispatch, useSelector } from 'react-redux';
import { Grid } from '@material-ui/core';
import { useHistory } from 'react-router-dom';

//component
import Layout from 'components/layout/Layout';
import { Formik } from 'formik';
import * as Yup from 'yup';
import TranslationMessage from 'configs/translations/TranslationMessage';
import * as AuthActions from 'redux/auth/auth.actions';
import { ADMIN } from '../../routes/routes';

//Modal
import LoaderModal from 'components/loaderModal/LoaderModal';
import Loader from 'components/loader/Loader';

const AddAdmin = props => {
  const intl = useIntl();
  const dispatch = useDispatch();
  const history = useHistory();

  const loading = useSelector(state => state.auth.loading);

  const editData = props?.location?.state;
  console.log(editData, 'editData');

  const [companyIds, setCompanyIds] = useState(editData ? editData.company : '');
  const [status, setStatus] = useState(editData ? editData?.status : status);
  const [isVerify, setIsVerify] = useState(editData ? editData.isVerified : isVerify);

  useEffect(() => {
    dispatch(AuthActions.getOneAdminRequest());
  }, []);

  useEffect(() => {
    if (editData) {
      setCompanyIds(editData.company);
      setStatus(editData?.status);
      setIsVerify(editData?.isVerified);
    }
  }, [editData]);

  const initialValues = {
    firstName: editData ? editData?.firstName : '',
    lastName: editData ? editData?.lastName : '',
    email: editData ? editData?.email : '',
    password: editData ? editData?.password : '',
    companyId: editData ? editData?.companyId : '',
  };

  const allCompanyList = useSelector(state => state.auth.allCompanyList);

  useEffect(() => {
    dispatch(AuthActions.listAllCompanyRequest());
  }, []);

  useEffect(() => {
    if (editData && editData.company) {
      const compData = allCompanyList.filter(companyData => companyData.name === editData.company);
      if (compData.length) {
        setCompanyIds(compData[0]._id);
      }
    }
  }, [allCompanyList]);

  let validationSchema;
  if (!editData) {
    validationSchema = Yup.object({
      firstName: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
      lastName: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
      email: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
      password: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
      companyId: companyIds ? null : Yup.mixed().required('Company Required'),
    });
  } else {
    validationSchema = Yup.object({
      firstName: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
      lastName: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
    });
  }

  const onFormSubmit = (values, { resetForm }) => {
    const formData = new FormData();
    formData.append('firstName', values.firstName);
    formData.append('lastName', values.lastName);

    if (!editData) {
      formData.append('email', values.email);
      formData.append('password', values.password);
    }

    formData.append('companyId', companyIds);
    console.log(formData, values.firstName, values.lastName, values.email, values.password, 'formData');

    if (editData) {
      formData.append('status', status);
      formData.append('isVerified', isVerify);
    }

    if (editData) {
      dispatch(
        AuthActions.editAdminRequest({
          dataToSave: {
            id: editData?._id,
            data: formData,
          },
          nextFunc: () => {
            history.push({ pathname: ADMIN });
          },
        })
      );
    } else {
      dispatch(
        AuthActions.createAdminRequest({
          dataToSave: {
            formData,
          },
          redirect: () => {
            history.push({ pathname: ADMIN });
            resetForm();
          },
        })
      );
    }
  };

  return (
    <Layout heading={intl.formatMessage({ id: 'Add_Admin' })}>
      <S.FormContainer>
        <Formik validationSchema={validationSchema} initialValues={initialValues} onSubmit={onFormSubmit}>
          {({ handleSubmit, handleChange, values, errors }) => (
            <S.Form noValidate autoComplete="off" onSubmit={handleSubmit}>
              <S.EditInputContainer>
                <S.Head style={{ color: '#000' }}>First Name:</S.Head>
                <input
                  style={{ borderRadius: '8px', fontSize: '16px', border: '1px solid grey', width: '70%', padding: '12px 12px' }}
                  type="text"
                  name="firstName"
                  value={values.firstName}
                  error={errors.firstName}
                  onChange={handleChange}
                  placeholder={intl.formatMessage({ id: 'ph.firstName' })}
                />
                <S.ErrorMessage>{errors.firstName}</S.ErrorMessage>
              </S.EditInputContainer>
              <S.EditInputContainer>
                <S.Head style={{ color: '#000' }}>Last Name:</S.Head>
                <input
                  style={{ borderRadius: '8px', border: '1px solid grey', width: '70%', padding: '12px 12px', fontSize: '16px' }}
                  type="text"
                  name="lastName"
                  value={values.lastName}
                  error={errors.lastName}
                  onChange={handleChange}
                  placeholder={intl.formatMessage({ id: 'ph.lastName' })}
                />
                <S.ErrorMessage>{errors.lastName}</S.ErrorMessage>
              </S.EditInputContainer>
              <S.EditInputContainer>
                {!editData && <S.Head style={{ color: '#000' }}>Email:</S.Head>}
                {!editData && (
                  <input
                    style={{ borderRadius: '8px', border: '1px solid grey', fontSize: '16px', width: '70%', padding: '12px 12px' }}
                    type="email"
                    name="email"
                    value={values.email}
                    error={errors.email}
                    onChange={handleChange}
                    placeholder={intl.formatMessage({ id: 'ph.email' })}
                  />
                )}
                {!editData && <S.ErrorMessage>{errors.email}</S.ErrorMessage>}
              </S.EditInputContainer>
              <S.EditInputContainer>
                {!editData && <S.Head style={{ color: '#000' }}>Password:</S.Head>}
                {!editData && (
                  <input
                    style={{ borderRadius: '8px', border: '1px solid grey', width: '70%', padding: '12px 12px', fontSize: '16px' }}
                    type="password"
                    name="password"
                    value={values.password}
                    error={errors.password}
                    onChange={handleChange}
                    placeholder={intl.formatMessage({ id: 'ph.password' })}
                  />
                )}
                {!editData && <S.ErrorMessage>{errors.password}</S.ErrorMessage>}
              </S.EditInputContainer>

              <S.DropContainer>
                <Grid item xs={4}>
                  <S.Title>
                    <TranslationMessage id="drop_companyName" />
                  </S.Title>
                  <select
                    name="companyId"
                    onChange={e => {
                      setCompanyIds(e.target.value);
                    }}
                    style={{ padding: '8px', borderRadius: '6px', fontSize: '16px' }}
                  >
                    <option value="">Select company</option>
                    {allCompanyList?.map(opt => (
                      <option selected={opt?.name === companyIds || opt?._id === companyIds} value={opt?._id}>
                        {opt?.name}
                      </option>
                    ))}
                  </select>
                </Grid>
                {companyIds ? '' : <S.ErrorMessage>{errors.companyId}</S.ErrorMessage>}
              </S.DropContainer>

              {editData && (
                <S.EditInputContainer>
                  <S.Head style={{ color: '#000' }}>Status:</S.Head>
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
              )}
              {editData && (
                <S.EditInputContainer>
                  <S.Head style={{ color: '#000' }}>Is Verify:</S.Head>
                  <div>
                    <S.CheckBoxWrapper>
                      <S.CheckBox
                        id="verify"
                        type="checkbox"
                        checked={isVerify}
                        onChange={e => {
                          console.log(e.target.checked, 'cccc');
                          if (e.target.checked === true) {
                            setIsVerify(true);
                          } else {
                            setIsVerify(false);
                          }
                        }}
                      />
                      <S.CheckBoxLabel htmlFor="verify" />
                    </S.CheckBoxWrapper>
                  </div>
                </S.EditInputContainer>
              )}

              <S.Button type="submit">
                <TranslationMessage id="button.save" />
              </S.Button>
            </S.Form>
          )}
        </Formik>
      </S.FormContainer>
      <LoaderModal show={loading} closeModal={loading === false}>
        <Loader loading={loading} />
      </LoaderModal>
    </Layout>
  );
};

export default AddAdmin;
