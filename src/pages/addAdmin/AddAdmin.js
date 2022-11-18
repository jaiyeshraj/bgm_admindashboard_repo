import React, { useState, useRef, useEffect } from 'react';
import { useIntl } from 'react-intl';
import * as S from './addAdmin.styles';
import { useDispatch, useSelector } from 'react-redux';
import { Grid } from '@material-ui/core';
import Multiselect from 'multiselect-react-dropdown';

//component
import Layout from 'components/layout/Layout';
import { Formik } from 'formik';
import * as Yup from 'yup';
import TranslationMessage from 'configs/translations/TranslationMessage';
import { useHistory } from 'react-router-dom';
import * as AuthActions from 'redux/auth/auth.actions';

const AddAdmin = props => {
  const intl = useIntl();
  const dispatch = useDispatch();
  const history = useHistory();

  const getOneContact = useSelector(state => state.auth.getOneContact);
  console.log('getOneContact:', getOneContact);

  console.log(props?.location, 'propss');
  const editData = props?.location?.state;
  console.log('editData :', editData);

  // const dropdowns = [intl.formatMessage({ id: 'HCL ' }), intl.formatMessage({ id: 'Samsung' }), intl.formatMessage({ id: 'Airbus' })];

  const dropdowns = ['HCL ', 'samsung'];
  const [selectCategory, setSelectCategory] = useState(editData ? [editData?.difficultyLevel] : 'Select');

  useEffect(() => {
    dispatch(AuthActions.getOneContactRequest());
  }, []);

  const initialValues = {
    firstName: editData ? editData?.firstName : '',
    lastName: editData ? editData?.lastName : '',
    email: editData ? editData?.email : '',
    password: editData ? editData?.password : '',
  };
  const validationSchema = Yup.object({
    firstName: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
    lastName: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
    email: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
    password: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
  });

  const onFormSubmit = (values, { resetForm }) => {
    console.log(values, '');
    const formData = new FormData();
    // formData.append('image', uploadImg);
    formData.append('email', values.email);
    formData.append('phone', values.phone);
    formData.append('website', values.website);
    console.log(values.email, values.phone, 'values.website');
    console.log('error', 'errsss');
    if (editData) {
      dispatch(
        AuthActions.editContactRequest({
          formData,
        })
      );
    } else {
      dispatch(
        AuthActions.createContactRequest({
          formData,
        })
      );
    }
    // history.push('/deparment');
    resetForm();
  };

  return (
    <Layout heading={intl.formatMessage({ id: 'Add_Admin' })}>
      <S.Heading>
        <TranslationMessage id="heading.admin" />
      </S.Heading>
      <S.FormContainer>
        <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={onFormSubmit}>
          {({ handleSubmit, handleChange, values, errors }) => (
            <S.Form noValidate autoComplete="off" onSubmit={handleSubmit}>
              {/* <S.LabelDiv>
                  <TranslationMessage id="label.phone" />
                </S.LabelDiv> */}
              <S.EditInputContainer>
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
              </S.EditInputContainer>
              <S.EditInputContainer>
                <input
                  style={{ borderRadius: '8px', border: '1px solid grey', width: '70%', padding: '12px 12px' }}
                  type="url"
                  name="lastName"
                  value={values.lastName}
                  error={errors.lastName}
                  onChange={handleChange}
                  placeholder={intl.formatMessage({ id: 'ph.firstName' })}
                />
                <S.ErrorMessage>{errors.lastName}</S.ErrorMessage>
              </S.EditInputContainer>
              <S.EditInputContainer>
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
              </S.EditInputContainer>
              <S.EditInputContainer>
                <input
                  style={{ borderRadius: '8px', border: '1px solid grey', width: '70%', padding: '12px 12px' }}
                  type="password"
                  name="password"
                  value={values.password}
                  error={errors.password}
                  onChange={handleChange}
                  placeholder={intl.formatMessage({ id: 'ph.password' })}
                />
                <S.ErrorMessage>{errors.password}</S.ErrorMessage>
              </S.EditInputContainer>

              <S.dropInputContainer>
                <Grid item xs={4}>
                  <S.Title>
                    <TranslationMessage id="drop_companyId" />
                  </S.Title>
                  <Multiselect
                    singleSelect
                    isObject={false}
                    options={dropdowns}
                    onSelect={setSelectCategory}
                    selectedValues={[selectCategory]}
                    style={{ color: 'black', backgroundColor: '#000' }}
                  />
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

export default AddAdmin;
