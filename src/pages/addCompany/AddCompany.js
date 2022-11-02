import React from 'react';
import { useIntl } from 'react-intl';
import * as S from './addCompany.styles';

//component
import Layout from 'components/layout/Layout';
import { Formik } from 'formik';
import * as Yup from 'yup';
import TranslationMessage from 'configs/translations/TranslationMessage';

const AddCompany = () => {
  const intl = useIntl();

  const initialValues = {
    companyName: '',
    code: '',
    website: '',
  };
  const validationSchema = Yup.object({
    email: Yup.string().required(intl.formatMessage({ id: 'required_userName' })),
    phone: Yup.string().required(intl.formatMessage({ id: 'required_Company' })),
    website: Yup.string().required(intl.formatMessage({ id: 'required_department' })),
  });
  const onFormSubmit = () => {};

  return (
    <Layout heading={intl.formatMessage({ id: 'Add_company' })}>
      <S.Heading>
        <TranslationMessage id="heading.company" />
      </S.Heading>
      <S.FormContainer>
        <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={onFormSubmit}>
          {({ handleSubmit, handleChange, values, errors }) => (
            <form noValidate autoComplete="off" onSubmit={handleSubmit}>
              <S.InputField>
                <S.LabelDiv>
                  <TranslationMessage id="label.company" />
                </S.LabelDiv>
                <S.FormInput>
                  <input
                    style={{ borderRadius: '8px', border: '1px solid grey', width: '70%', padding: '12px 12px' }}
                    type="text"
                    name="companyName"
                    value={values.companyName}
                    error={errors.companyName}
                    onChange={handleChange}
                    placeholder={intl.formatMessage({ id: 'ph.company' })}
                  />
                </S.FormInput>
              </S.InputField>

              <S.InputField>
                <S.LabelDiv>
                  <TranslationMessage id="label.code" />
                </S.LabelDiv>
                <S.FormInput>
                  <input
                    style={{ borderRadius: '8px', border: '1px solid grey', width: '70%', padding: '12px 12px' }}
                    type="text"
                    name="code"
                    value={values.code}
                    error={errors.code}
                    onChange={handleChange}
                    placeholder={intl.formatMessage({ id: 'ph.code' })}
                  />
                </S.FormInput>
              </S.InputField>
              <S.InputField>
                <S.LabelDiv>Company logo:</S.LabelDiv>
                <S.FormInput>
                  <input type="file" id="myFile" name="filename" style={{ position: 'relative', top: '9px' }} />
                </S.FormInput>
              </S.InputField>

              <S.FormInput>
                <S.Button type="submit" onClick={() => history.push(ROOT)}>
                  <TranslationMessage id="button.save" />
                </S.Button>
              </S.FormInput>
            </form>
          )}
        </Formik>
      </S.FormContainer>
    </Layout>
  );
};

export default AddCompany;
