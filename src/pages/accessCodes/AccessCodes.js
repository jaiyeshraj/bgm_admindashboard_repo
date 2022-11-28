import React, { useState, useEffect } from 'react';
import { useIntl } from 'react-intl';
import * as S from './accessCodes.styles';
import { Grid } from '@material-ui/core';
import { useDispatch, useSelector } from 'react-redux';
import Multiselect from 'multiselect-react-dropdown';

//component
import Layout from 'components/layout/Layout';
import { Formik } from 'formik';
import * as Yup from 'yup';
import TranslationMessage from 'configs/translations/TranslationMessage';
import * as AuthActions from 'redux/auth/auth.actions';

const AccessCodes = props => {
  const intl = useIntl();
  const dispatch = useDispatch();

  console.log(props?.location, 'propss');
  const editData = props?.location?.state;
  console.log('editData :', editData);

  const [companyIds, setCompanyIds] = useState('');
  console.log('companyIds', companyIds);

  const [departmentIds, setDepartmentIds] = useState('');
  console.log('departmentIds', departmentIds);

  const allCompanyList = useSelector(state => state.auth.allCompanyList);
  console.log(allCompanyList, 'allCompanyList');

  const allDepartmentList = useSelector(state => state.auth.allDepartmentList);
  console.log(allDepartmentList, 'allDepartmentList');

  useEffect(() => {
    dispatch(AuthActions.listAllCompanyRequest());
  }, []);

  useEffect(() => {
    dispatch(AuthActions.listAllDepartmentRequest({ id: companyIds }));
  }, [companyIds]);

  // const onFormSubmit = () => {};
  const onFormSubmit = (values, { resetForm }) => {
    console.log(values, '');
    const formData = new FormData();
    formData.append('length', values.length);
    formData.append('compId', companyIds);
    formData.append('deptId', departmentIds);
    console.log(values.length, companyIds, departmentIds, 'fgdsagcigiwudegqwudu');
    console.log('error', 'errsss');

    dispatch(
      AuthActions.createAccessRequest({
        formData,
      })
    );

    resetForm();
  };

  const initialValues = {
    length: '',
    compId: '',
    deptId: '',
  };

  const validationSchema = Yup.object({
    length: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
  });

  return (
    <Layout heading={intl.formatMessage({ id: 'accesscodes' })}>
      <S.Heading>
        <TranslationMessage id="heading.access" />
      </S.Heading>

      <S.FormContainer>
        <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={onFormSubmit}>
          {({ handleSubmit, handleChange, values, errors }) => (
            <S.Form noValidate autoComplete="off" onSubmit={handleSubmit}>
              <S.dropInputContainer>
                <Grid item xs={4}>
                  <S.Title>
                    <TranslationMessage id="drop_companyId" />
                  </S.Title>

                  <select
                    name="compId"
                    id="compId"
                    onChange={e => {
                      console.log(e.target.value);
                      setCompanyIds(e.target.value);
                    }}
                    style={{ padding: '8px', borderRadius: '6px', width: '50%' }}
                  >
                    {allCompanyList?.map(opt => (
                      <option value={opt?._id}>{opt?.name}</option>
                    ))}
                  </select>
                </Grid>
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
                    style={{ padding: '8px', borderRadius: '6px', width: '50%' }}
                  >
                    <option value="">Select company</option>
                    {allDepartmentList?.map(opt => (
                      <option value={opt?._id}>{opt?.name}</option>
                    ))}
                  </select>
                </Grid>
              </S.dropInputContainer>
              <S.EditInputContainer>
                <S.Title>
                  <TranslationMessage id="code_required" />
                </S.Title>
                <input
                  style={{ borderRadius: '8px', border: '1px solid grey', width: '30%', padding: '12px 12px' }}
                  type="number"
                  name="length"
                  value={values.length}
                  error={errors.length}
                  onChange={handleChange}
                  placeholder={intl.formatMessage({ id: 'ph.Accesscode' })}
                />
                <S.ErrorMessage>{errors.length}</S.ErrorMessage>
              </S.EditInputContainer>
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

export default AccessCodes;
