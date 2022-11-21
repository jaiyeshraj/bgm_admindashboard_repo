import React, { useState, useRef, useEffect } from 'react';
import { useIntl } from 'react-intl';
import * as S from './addDepartment.styles';
import { useDispatch } from 'react-redux';
import { Grid } from '@material-ui/core';
import Multiselect from 'multiselect-react-dropdown';

//component
import Layout from 'components/layout/Layout';
import { Formik } from 'formik';
import * as Yup from 'yup';
import TranslationMessage from 'configs/translations/TranslationMessage';
import { useHistory } from 'react-router-dom';
import * as AuthActions from 'redux/auth/auth.actions';

const AddDepartment = props => {
  const intl = useIntl();
  const history = useHistory();
  const dispatch = useDispatch();

  const initialValues = {
    name: '',
    companyId: '',
    departmentCode: '',
  };

  console.log(props?.location, 'propss');
  const editData = props?.location?.state;
  console.log('editData :', editData);

  const dropdowns = ['HCL ', 'samsung'];
  const [selectCategory, setSelectCategory] = useState(editData ? [editData?.difficultyLevel] : 'Select');

  const validationSchema = Yup.object({
    name: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
    companyId: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
    departmentCode: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
  });

  //   const onFormSubmit = () => {};
  const onFormSubmit = (values, { resetForm }) => {
    console.log(values, '');
    const formData = new FormData();
    // formData.append('image', uploadImg);
    formData.append('name', values.name);
    formData.append('companyId', values.companyId);
    formData.append('departmentCode', values.departmentCode);
    console.log(values.name, values.companyId, 'values.departmentCode');
    console.log('error', 'errsss');
    dispatch(
      AuthActions.createDepartmentRequest({
        formData,
      })
    );
    // history.push('/deparment');
    resetForm();
  };

  return (
    <Layout heading={intl.formatMessage({ id: 'Add_Department' })}>
      <S.Heading>
        <TranslationMessage id="heading.department" />
      </S.Heading>

      <S.FormContainer>
        <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={onFormSubmit}>
          {({ handleSubmit, handleChange, values, errors }) => (
            <S.Form noValidate autoComplete="off" onSubmit={handleSubmit}>
              <S.EditInputContainer>
                <input
                  style={{ borderRadius: '8px', border: '1px solid grey', width: '70%', padding: '12px 12px' }}
                  type="text"
                  name="name"
                  value={values.name}
                  error={errors.name}
                  onChange={handleChange}
                  placeholder={intl.formatMessage({ id: 'ph.DepartmentName' })}
                />
                <S.ErrorMessage>{errors.name}</S.ErrorMessage>
              </S.EditInputContainer>
              <S.EditInputContainer>
                <input
                  style={{ borderRadius: '8px', border: '1px solid grey', width: '70%', padding: '12px 12px' }}
                  type="text"
                  name="companyId"
                  value={values.companyId}
                  error={errors.companyId}
                  onChange={handleChange}
                  placeholder={intl.formatMessage({ id: 'ph.CompanyId' })}
                />
                <S.ErrorMessage>{errors.companyId}</S.ErrorMessage>
              </S.EditInputContainer>
              <S.EditInputContainer>
                <input
                  style={{ borderRadius: '8px', border: '1px solid grey', width: '70%', padding: '12px 12px' }}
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
                  <S.Title>
                    <TranslationMessage id="drop_companyId" />
                  </S.Title>
                  <Multiselect singleSelect isObject={false} options={dropdowns} onSelect={setSelectCategory} selectedValues={[selectCategory]} />
                </Grid>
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

export default AddDepartment;
