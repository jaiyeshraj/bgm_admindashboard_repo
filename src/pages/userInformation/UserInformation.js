import React from 'react';
import { useIntl } from 'react-intl';
import * as S from './userInformation.styles';
import { Formik } from 'formik';
import * as Yup from 'yup';

//component
import Layout from 'components/layout/Layout';
import Input from 'components/formComponents/input/Input';
import TranslationMessage from 'configs/translations/TranslationMessage';
import { ROOT } from '../../routes/routes';

const UserInformation = () => {
  const intl = useIntl();

  const initialValues = {
    userName: '',
    company: '',
    department: '',
    gender: '',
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
              {/* <S.InputField>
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
              </S.InputField> */}

              <S.InputField>
                <S.LabelDiv>User Name:</S.LabelDiv>
                <S.FormInput>
                  <input
                    style={{ borderRadius: '8px', border: '1px solid grey', width: '70%', padding: '12px 12px' }}
                    type="text"
                    name="userName"
                    value={values.userName}
                    error={errors.userName}
                    onChange={handleChange}
                    placeholder={intl.formatMessage({ id: 'ph.userName' })}
                  />
                </S.FormInput>
              </S.InputField>

              <S.InputField>
                <S.LabelDiv>Company Name:</S.LabelDiv>
                <S.FormInput>
                  <input
                    style={{ borderRadius: '8px', border: '1px solid grey', width: '70%', padding: '12px 12px' }}
                    type="text"
                    name="company"
                    value={values.company}
                    error={errors.company}
                    onChange={handleChange}
                    placeholder={intl.formatMessage({ id: 'ph.CompanyName' })}
                  />
                </S.FormInput>
              </S.InputField>

              <S.InputField>
                <S.LabelDiv>Department:</S.LabelDiv>
                <S.FormInput>
                  <input
                    style={{ borderRadius: '8px', border: '1px solid grey', width: '70%', padding: '12px 12px' }}
                    type="text"
                    name="department"
                    value={values.department}
                    error={errors.department}
                    onChange={handleChange}
                    placeholder={intl.formatMessage({ id: 'ph.department' })}
                  />
                </S.FormInput>
              </S.InputField>

              <S.InputField>
                <S.LabelDiv>Gender:</S.LabelDiv>
                <S.FormInput>
                  <select id="gender" style={{ width: '40%', padding: '12px 12px', borderRadius: '8px', color: 'grey' }}>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Others">Others</option>
                  </select>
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

export default UserInformation;
