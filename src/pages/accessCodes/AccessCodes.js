import React from 'react';
import { useIntl } from 'react-intl';
import * as S from './accessCodes.styles';

//component
import Layout from 'components/layout/Layout';
import { Formik } from 'formik';
import * as Yup from 'yup';
import TranslationMessage from 'configs/translations/TranslationMessage';

const AccessCodes = () => {
  const intl = useIntl();

  const onFormSubmit = () => {};

  const initialValues = {
    compId: '',
    deptId: '',
  };

  const validationSchema = Yup.object({
    compId: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
    deptId: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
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
              <S.EditInputContainer>
                <input
                  style={{ borderRadius: '8px', border: '1px solid grey', width: '70%', padding: '12px 12px' }}
                  type="text"
                  name="compId"
                  value={values.compId}
                  error={errors.compId}
                  onChange={handleChange}
                  placeholder={intl.formatMessage({ id: 'ph.CompanyId' })}
                />
                <S.ErrorMessage>{errors.compId}</S.ErrorMessage>
              </S.EditInputContainer>
              <S.EditInputContainer>
                <input
                  style={{ borderRadius: '8px', border: '1px solid grey', width: '70%', padding: '12px 12px' }}
                  type="text"
                  name="deptId"
                  value={values.deptId}
                  error={errors.deptId}
                  onChange={handleChange}
                  placeholder={intl.formatMessage({ id: 'ph.departmentCode' })}
                />
                <S.ErrorMessage>{errors.deptId}</S.ErrorMessage>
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
