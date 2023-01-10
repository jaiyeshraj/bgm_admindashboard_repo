import React, { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import * as S from './addDepartment.styles';
import { useDispatch, useSelector } from 'react-redux';
import { Grid } from '@material-ui/core';
import { useHistory } from 'react-router-dom';

//component
import Layout from 'components/layout/Layout';
import { Formik } from 'formik';
import * as Yup from 'yup';
import TranslationMessage from 'configs/translations/TranslationMessage';
import * as AuthActions from 'redux/auth/auth.actions';

//Modal
import LoaderModal from 'components/loaderModal/LoaderModal';
import Loader from 'components/loader/Loader';

//ROUTES
import { DEPARTMENT } from '../../routes/routes';

const AddDepartment = props => {
  const intl = useIntl();
  const history = useHistory();
  const dispatch = useDispatch();
  const [companyIds, setCompanyIds] = useState('');
  console.log('companyIds', companyIds);

  const loading = useSelector(state => state.auth.loading);

  const [status, setStatus] = useState(editData ? editData?.status : status);

  const getOneDepartment = useSelector(state => state.auth.getOneDepartment);
  console.log('getOneDepartment', getOneDepartment);

  console.log(props?.location, 'propss');
  const editData = props?.location?.state;
  console.log('editData :', editData);

  useEffect(() => {
    if (editData) {
      setCompanyIds(editData.companyId);
    }
  }, [editData]);

  useEffect(() => {
    dispatch(AuthActions.getOneDepartmentRequest());
  }, []);

  useEffect(() => {
    if (editData) {
      setStatus(editData?.status);
    }
  }, []);

  const initialValues = {
    name: editData ? editData?.name : '',
    departmentCode: editData ? editData?.departmentCode : '',
    companyId: editData ? editData?.companyId : '',
  };

  const allCompanyList = useSelector(state => state.auth.allCompanyList);
  console.log(allCompanyList, 'allCompanyList');

  useEffect(() => {
    dispatch(AuthActions.listAllCompanyRequest());
  }, []);

  const validationSchema = Yup.object({
    name: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
    departmentCode: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
    companyId: editData || companyIds ? null : Yup.mixed().required('Company Required'),
  });

  const onFormSubmit = (values, { resetForm }) => {
    console.log(values, '');
    const formData = new FormData();
    formData.append('name', values.name);
    formData.append('companyId', companyIds);
    formData.append('departmentCode', values.departmentCode);
    console.log(values.name, values.companyId, 'values.departmentCode');
    console.log('error', 'errsss');
    if (editData) {
      formData.append('status', status);
    }

    if (editData) {
      console.log('Edit step 2');
      dispatch(
        AuthActions.editDepartmentRequest({
          dataToSave: {
            id: editData?._id,
            data: formData,
          },
          nextFunc: () => {
            history.push({ pathname: DEPARTMENT });
          },
        })
      );
    } else {
      dispatch(
        AuthActions.createDepartmentRequest({
          dataToSave: {
            formData,
          },
          redirect: () => {
            history.push({ pathname: DEPARTMENT });
            resetForm();
          },
        })
      );
    }
  };

  return (
    <Layout heading={intl.formatMessage({ id: 'Add_Department' })}>
      <S.FormContainer>
        <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={onFormSubmit}>
          {({ handleSubmit, handleChange, values, errors }) => (
            <S.Form noValidate autoComplete="off" onSubmit={handleSubmit}>
              <S.EditInputContainer>
                <S.Head style={{ color: '#000' }}>Department Name:</S.Head>
                <input
                  style={{ borderRadius: '8px', width: '70%', border: '1px solid grey', padding: '12px 12px', fontSize: '16px' }}
                  type="text"
                  name="name"
                  error={errors.name}
                  value={values.name}
                  onChange={handleChange}
                  placeholder={intl.formatMessage({ id: 'ph.DepartmentName' })}
                />
                <S.ErrorMessage>{errors.name}</S.ErrorMessage>
              </S.EditInputContainer>

              <S.EditInputContainer>
                <S.Head style={{ color: '#000' }}>Department Code:</S.Head>
                <input
                  style={{ border: '1px solid grey', width: '70%', fontSize: '16px', borderRadius: '8px', padding: '12px 12px' }}
                  type="text"
                  name="departmentCode"
                  value={values.departmentCode}
                  error={errors.departmentCode}
                  onChange={handleChange}
                  placeholder={intl.formatMessage({ id: 'ph.departmentCode' })}
                />
                <S.ErrorMessage>{errors.departmentCode}</S.ErrorMessage>
              </S.EditInputContainer>
              <S.dropInputContainer>
                <Grid item xs={4}>
                  <S.title>
                    <TranslationMessage id="drop_companyName" />
                  </S.title>
                  <select
                    name="companyId"
                    value={companyIds}
                    style={{ padding: '8px', borderRadius: '6px', fontSize: '16px' }}
                    onChange={e => {
                      console.log(e.target.value);
                      setCompanyIds(e.target.value);
                    }}
                  >
                    <option value="">Select company</option>
                    {allCompanyList?.map(opt => (
                      <option selected={opt?._id === companyIds} value={opt?._id}>
                        {opt?.name}
                      </option>
                    ))}
                  </select>
                </Grid>
                <S.ErrorMessage>{errors.companyId}</S.ErrorMessage>
              </S.dropInputContainer>

              {editData && (
                <S.EditInputContainer>
                  <S.Head style={{ color: '#000' }}>Status:</S.Head>
                  <div>
                    <S.checkBoxWrapper>
                      <S.checkBox
                        type="checkbox"
                        checked={status}
                        id="checkbox"
                        onChange={e => {
                          console.log(e.target.checked, 'cccc');
                          if (e.target.checked === true) {
                            setStatus(true);
                          } else {
                            setStatus(false);
                          }
                        }}
                      />
                      <S.checkBoxLabel htmlFor="checkbox" />
                    </S.checkBoxWrapper>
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

export default AddDepartment;
