import React, { useState, useRef } from 'react';
import { useIntl } from 'react-intl';
import * as S from './addDepartment.styles';

//component
import Layout from 'components/layout/Layout';
import { Formik } from 'formik';
import * as Yup from 'yup';
import TranslationMessage from 'configs/translations/TranslationMessage';
import { useHistory } from 'react-router-dom';

//ROUTES
import { DEPARTMENT } from '../../routes/routes';

const AddDepartment = () => {
  const intl = useIntl();
  const history = useHistory();

  const initialValues = {
    DepartmentName: '',
    companyId: '',
    code: '',
  };

  const validationSchema = Yup.object({
    DepartmentName: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
    companyId: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
    code: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
  });

  //   const onFormSubmit = () => {};
  const onFormSubmit = (values, { resetForm }) => {
    console.log(values, '');
    const formData = new FormData();
    // formData.append('image', uploadImg);
    formData.append('name', values.DepartmentName);
    formData.append('description', values.companyId);
    formData.append('description', values.code);
    console.log(values.DepartmentName, values.companyId, 'values.code');
    console.log(error, 'errsss');
    // dispatch(
    //   createCompanyRequest({
    //     formData,
    //   })
    // );
    // history.push('/manufacture');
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
                  name="DepartmentName"
                  value={values.DepartmentName}
                  error={errors.DepartmentName}
                  onChange={handleChange}
                  placeholder={intl.formatMessage({ id: 'ph.DepartmentName' })}
                />
                <S.ErrorMessage>{errors.DepartmentName}</S.ErrorMessage>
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
                  name="code"
                  value={values.code}
                  error={errors.code}
                  onChange={handleChange}
                  placeholder={intl.formatMessage({ id: 'ph.departmentCode' })}
                />
                <S.ErrorMessage>{errors.code}</S.ErrorMessage>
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

export default AddDepartment;
