import React from 'react';
import { useIntl } from 'react-intl';
import * as S from './userInformation.styles';
import { Formik } from 'formik';
import * as Yup from 'yup';

//component
import Layout from 'components/layout/Layout';
import Input from 'components/formComponents/input/Input';
import TranslationMessage from 'configs/translations/TranslationMessage';

const UserInformation = () => {
  const intl = useIntl();

  const initialValues = {
    userName: '',
    company: '',
    department: '',
  };
  const validationSchema = Yup.object({
    userName: Yup.string().required(intl.formatMessage({ id: 'required_userName' })),

    company: Yup.string().required(intl.formatMessage({ id: 'required_Company' })),
    department: Yup.string().required(intl.formatMessage({ id: 'required_department' })),
  });
  const onFormSubmit = () => {};

  return (
    <Layout heading={intl.formatMessage({ id: 'user_info' })}>
      <div>User Information</div>
      <S.FormContainer>
        <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={onFormSubmit}>
          {({ handleSubmit, handleChange, values, errors }) => (
            <form noValidate autoComplete="off" onSubmit={handleSubmit}>
              <S.InputField>
                <S.LabelDiv>User Name:</S.LabelDiv>
                <Input
                  style={{ borderRadius: '8px', border: '1px solid grey', width: '60%' }}
                  type="text"
                  name="userName"
                  maxLength={30}
                  value={values.userName}
                  error={errors.userName}
                  onChange={handleChange}
                  placeholder={intl.formatMessage({ id: 'ph.userName' })}
                />
              </S.InputField>
              <S.InputField>
                <S.LabelDiv>Company Name:</S.LabelDiv>
                <Input
                  style={{ borderRadius: '8px', border: '1px solid grey', width: '60%' }}
                  type="text"
                  name="company"
                  minLength={8}
                  maxLength={20}
                  value={values.company}
                  error={errors.company}
                  onChange={handleChange}
                  placeholder={intl.formatMessage({ id: 'ph.CompanyName' })}
                />
              </S.InputField>
              <S.InputField>
                <S.LabelDiv>Department:</S.LabelDiv>
                <Input
                  style={{ borderRadius: '8px', border: '1px solid grey', width: '60%' }}
                  type="text"
                  name="department"
                  minLength={8}
                  maxLength={20}
                  value={values.department}
                  error={errors.department}
                  onChange={handleChange}
                  placeholder={intl.formatMessage({ id: 'ph.department' })}
                />
              </S.InputField>
              <S.InputField>
                <S.LabelDiv>Gender:</S.LabelDiv>
                <Input type="radio" id="gender" name="gender" value="male" /> Male
                <Input type="radio" id="gender" name="gender" value="female" /> Female
              </S.InputField>

              <S.Button type="submit" onClick={() => history.push(ROOT)}>
                <TranslationMessage id="button.save" />
              </S.Button>
            </form>
          )}
        </Formik>
      </S.FormContainer>
    </Layout>
  );
};

export default UserInformation;
