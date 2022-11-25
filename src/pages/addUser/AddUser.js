import React, { useEffect } from 'react';
import { useIntl } from 'react-intl';
import * as S from './addUser.styles';
import { useDispatch, useSelector } from 'react-redux';

//component
import Layout from 'components/layout/Layout';
import { Formik } from 'formik';
import * as Yup from 'yup';
import TranslationMessage from 'configs/translations/TranslationMessage';
import * as AuthActions from 'redux/auth/auth.actions';

const AddUsers = () => {
  const intl = useIntl();

  const initialValues = {
    firstName: '',
    lastName: '',
    email: '',
    accessCode: '',
  };

  const validationSchema = Yup.object({
    email: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
    firstName: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
    lastName: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
  });

  const onFormSubmit = () => {};

  return (
    <Layout heading={intl.formatMessage({ id: 'addUser' })}>
      {/* <S.Heading>
        <TranslationMessage id="heading.contact" />
      </S.Heading> */}
      <S.FormContainer>
        <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={onFormSubmit}>
          {({ handleSubmit, handleChange, values, errors }) => (
            <form noValidate autoComplete="off" onSubmit={handleSubmit}>
              <S.InputField>
                <S.LabelDiv>
                  <TranslationMessage id="label.phone" />
                </S.LabelDiv>
                <S.FormInput>
                  <input
                    style={{ borderRadius: '8px', border: '1px solid grey', width: '70%', padding: '12px 12px' }}
                    type="text"
                    name="firstName"
                    value={values.firstName}
                    error={errors.firstName}
                    onChange={handleChange}
                    placeholder={intl.formatMessage({ id: 'ph.firstName' })}
                  />
                  <S.ErrorMessage>{errors.firstName}</S.ErrorMessage>
                </S.FormInput>
              </S.InputField>
              <S.InputField>
                <S.LabelDiv>
                  <TranslationMessage id="label.website" />
                </S.LabelDiv>
                <S.FormInput>
                  <input
                    style={{ borderRadius: '8px', border: '1px solid grey', width: '70%', padding: '12px 12px' }}
                    type="text"
                    name="lastName"
                    value={values.lastName}
                    error={errors.lastName}
                    onChange={handleChange}
                    placeholder={intl.formatMessage({ id: 'ph.lastName' })}
                  />
                  <S.ErrorMessage>{errors.lastName}</S.ErrorMessage>
                </S.FormInput>
              </S.InputField>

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
                  <S.ErrorMessage>{errors.email}</S.ErrorMessage>
                </S.FormInput>
              </S.InputField>
              <S.InputField>
                <S.LabelDiv>
                  <TranslationMessage id="label.phone" />
                </S.LabelDiv>
                <S.FormInput>
                  <input
                    style={{ borderRadius: '8px', border: '1px solid grey', width: '70%', padding: '12px 12px' }}
                    type="text"
                    name="accessCode"
                    value={values.accessCode}
                    error={errors.accessCode}
                    onChange={handleChange}
                    placeholder={intl.formatMessage({ id: 'ph.accesscode' })}
                  />
                  <S.ErrorMessage>{errors.accessCode}</S.ErrorMessage>
                </S.FormInput>
              </S.InputField>

              <S.InputField>
                <S.LabelDiv>
                  <label for="myfile">Upload:</label>
                </S.LabelDiv>
                <S.FormInput>
                  <input type="file" id="myfile" name="myfile" />
                </S.FormInput>
              </S.InputField>

              <S.FormInput>
                <S.Button type="submit">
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

export default AddUsers;
