import React from 'react';
import { useIntl } from 'react-intl';
import * as S from './addContacts.styles';

//component
import Layout from 'components/layout/Layout';
import { Formik } from 'formik';
import * as Yup from 'yup';
import TranslationMessage from 'configs/translations/TranslationMessage';
// import Input from 'components/formComponents/input/Input';

const AddContacts = () => {
  const intl = useIntl();

  const initialValues = {
    email: '',
    phone: '',
    website: '',
  };
  const validationSchema = Yup.object({
    email: Yup.string().required(intl.formatMessage({ id: 'required_userName' })),
    phone: Yup.string().required(intl.formatMessage({ id: 'required_Company' })),
    website: Yup.string().required(intl.formatMessage({ id: 'required_department' })),
  });
  const onFormSubmit = () => {};

  return (
    <Layout heading={intl.formatMessage({ id: 'Add_contact' })}>
      <S.Heading>
        <TranslationMessage id="heading.contact" />
      </S.Heading>
      <S.FormContainer>
        <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={onFormSubmit}>
          {({ handleSubmit, handleChange, values, errors }) => (
            <form noValidate autoComplete="off" onSubmit={handleSubmit}>
              <S.InputField>
                <S.LabelDiv>
                  <TranslationMessage id="label.email" />
                </S.LabelDiv>
                <S.FormInput>
                  <input
                    style={{ borderRadius: '8px', border: '1px solid grey', width: '70%', padding: '12px 12px' }}
                    type="email"
                    name="email"
                    value={values.email}
                    error={errors.email}
                    onChange={handleChange}
                    placeholder={intl.formatMessage({ id: 'ph.email' })}
                  />
                </S.FormInput>
              </S.InputField>
              <S.InputField>
                <S.LabelDiv>
                  <TranslationMessage id="label.phone" />
                </S.LabelDiv>
                <S.FormInput>
                  <input
                    style={{ borderRadius: '8px', border: '1px solid grey', width: '70%', padding: '12px 12px' }}
                    type="number"
                    name="phone"
                    value={values.phone}
                    error={errors.phone}
                    onChange={handleChange}
                    placeholder={intl.formatMessage({ id: 'ph.phone' })}
                  />
                </S.FormInput>
              </S.InputField>
              <S.InputField>
                <S.LabelDiv>
                  <TranslationMessage id="label.website" />
                </S.LabelDiv>
                <S.FormInput>
                  <input
                    style={{ borderRadius: '8px', border: '1px solid grey', width: '70%', padding: '12px 12px' }}
                    type="url"
                    name="website"
                    value={values.website}
                    error={errors.website}
                    onChange={handleChange}
                    placeholder={intl.formatMessage({ id: 'ph.website' })}
                  />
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

export default AddContacts;
