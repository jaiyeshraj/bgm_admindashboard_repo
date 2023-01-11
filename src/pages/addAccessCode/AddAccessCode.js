import React, { useState, useEffect } from 'react';
import { useIntl } from 'react-intl';
import * as S from './addAccessCode.styles';
import { Grid } from '@material-ui/core';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';

//component
import Layout from 'components/layout/Layout';
import { Formik } from 'formik';
import * as Yup from 'yup';
import TranslationMessage from 'configs/translations/TranslationMessage';
import * as AuthActions from 'redux/auth/auth.actions';
import { ACCESSCODES } from 'routes/routes';

const AddAccessCode = props => {
  const intl = useIntl();
  const history = useHistory();
  const dispatch = useDispatch();
  const editData = props?.location?.state;
  console.log('editData', editData);

  const [companyIds, setCompanyIds] = useState(editData ? editData.companyId : '');

  const getOneAccess = useSelector(state => state.auth.getOneAccess);
  console.log('getOneAccess', getOneAccess);

  const [departmentIds, setDepartmentIds] = useState(editData ? editData.departmentId : '');

  const allCompanyList = useSelector(state => state.auth.allCompanyList);

  const allDepartmentList = useSelector(state => state.auth.allDepartmentList);

  useEffect(() => {
    dispatch(AuthActions.getOneAccessRequest());
  }, []);

  useEffect(() => {
    if (editData) {
      setDepartmentIds(editData.departmentId);
      setCompanyIds(editData?.companyId);
    }
  }, [editData]);

  useEffect(() => {
    dispatch(AuthActions.listAllCompanyRequest());
  }, []);

  useEffect(() => {
    dispatch(AuthActions.listAllDepartmentRequest({ id: companyIds }));
  }, [companyIds]);

  const onFormSubmit = (values, { resetForm }) => {
    const formData = new FormData();
    formData.append('length', values.length);
    formData.append('compId', companyIds);
    formData.append('deptId', departmentIds);
    console.log('error', 'errsss');

    if (editData) {
      dispatch(
        AuthActions.editAccessRequest({
          dataToSave: {
            id: editData?._id,
            data: formData,
          },
          nextFunc: () => {
            history.push({ pathname: ACCESSCODES });
          },
        })
      );
    } else {
      dispatch(
        AuthActions.createAccessRequest({
          dataToSave: {
            formData,
          },
          redirect: () => {
            history.push({ pathname: ACCESSCODES });
            resetForm();
          },
        })
      );
    }
  };

  const initialValues = {
    length: editData ? editData?.accessCodeCount : '',
  };

  const validationSchema = Yup.object({
    length: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
    compId: editData || companyIds ? null : Yup.mixed().required('Company Required'),
    deptId: editData || departmentIds ? null : Yup.mixed().required('Department Required'),
  });

  return (
    <Layout heading={intl.formatMessage({ id: 'accesscodes' })}>
      <S.FormContainer>
        <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={onFormSubmit}>
          {({ handleSubmit, handleChange, values, errors }) => (
            <S.Form noValidate autoComplete="off" onSubmit={handleSubmit}>
              <S.dropInputContainer>
                <Grid item xs={4}>
                  <S.Title>
                    <TranslationMessage id="drop_companyName" />
                  </S.Title>

                  <select
                    name="compId"
                    id="compId"
                    onChange={e => {
                      console.log(e.target.value);
                      setCompanyIds(e.target.value);
                    }}
                    style={{ padding: '8px', borderRadius: '6px', fontSize: '16px', width: '70%' }}
                  >
                    <option value="">Select company</option>
                    {allCompanyList?.map(opt => (
                      <option selected={opt?.name === companyIds || opt?._id === companyIds} value={opt?._id}>
                        {opt?.name}
                      </option>
                    ))}
                  </select>
                </Grid>
                {editData || companyIds ? '' : <S.ErrorMessage>{errors.compId}</S.ErrorMessage>}
              </S.dropInputContainer>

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
                    style={{ padding: '8px', fontSize: '16px', borderRadius: '6px', width: '70%' }}
                  >
                    <option value="">Select Department</option>
                    {allDepartmentList?.map(opt => (
                      <option selected={opt?.name === departmentIds || opt?._id === departmentIds} value={opt?._id}>
                        {opt?.name}
                      </option>
                    ))}
                  </select>
                </Grid>
                {editData || departmentIds ? '' : <S.ErrorMessage>{errors.deptId}</S.ErrorMessage>}
              </S.dropInputContainer>

              <S.EditInputContainer>
                <S.Title>
                  <TranslationMessage id="code_required" />
                </S.Title>
                <input
                  style={{ borderRadius: '8px', fontSize: '16px', border: '1px solid grey', width: '50%', padding: '12px 12px' }}
                  type="number"
                  name="length"
                  value={values.length}
                  error={errors.length}
                  onChange={handleChange}
                  placeholder={intl.formatMessage({ id: 'ph.Accesscode' })}
                />
                <S.ErrorMessage>{errors.length}</S.ErrorMessage>
              </S.EditInputContainer>
              <S.ButtonDiv>
                <S.Button type="submit">
                  <TranslationMessage id="button.save" />
                </S.Button>
              </S.ButtonDiv>
            </S.Form>
          )}
        </Formik>
      </S.FormContainer>
    </Layout>
  );
};

export default AddAccessCode;
