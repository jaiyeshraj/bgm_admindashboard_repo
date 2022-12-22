import React, { useEffect } from 'react';
import { useIntl } from 'react-intl';
import * as S from './addContacts.styles';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';

//component
import Layout from 'components/layout/Layout';
import { Formik } from 'formik';
import * as Yup from 'yup';
import TranslationMessage from 'configs/translations/TranslationMessage';
import * as AuthActions from 'redux/auth/auth.actions';
import { CONTACT_DETAILS } from '../../routes/routes';

//Modal
import LoaderModal from 'components/loaderModal/LoaderModal';
import Loader from 'components/loader/Loader';

const AddContacts = props => {
  const intl = useIntl();
  const dispatch = useDispatch();
  const history = useHistory();

  const loading = useSelector(state => state.auth.loading);

  const getOneContact = useSelector(state => state.auth.getOneContact);
  console.log('getOneContact:', getOneContact);

  console.log(props?.location, 'propss');
  const editData = props?.location?.state;
  console.log('editData :', editData);

  useEffect(() => {
    dispatch(AuthActions.getOneContactRequest());
  }, []);

  const initialValues = {
    email: editData ? editData?.email : '',
    phone: editData ? editData?.phone : '',
    website: editData ? editData?.website : '',
  };
  const validationSchema = Yup.object({
    email: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
    phone: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
    website: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
  });

  const onFormSubmit = (values, { resetForm }) => {
    console.log(values, 'valuesvalues');
    const formData = new FormData();
    formData.append('email', values.email);
    formData.append('phone', values.phone);
    formData.append('website', values.website);
    console.log(values.email, values.phone, 'values.website');
    console.log('error', 'errsss', editData);
    if (editData) {
      dispatch(
        AuthActions.editContactRequest({
          dataToSave: {
            id: editData?._id,
            data: formData,
          },
          nextFunc: () => {
            history.push({ pathname: CONTACT_DETAILS });
          },
        })
      );
    } else {
      dispatch(
        AuthActions.createContactRequest({
          dataToSave: {
            formData,
          },
          redirect: () => {
            history.push({ pathname: CONTACT_DETAILS });
            resetForm();
          },
        })
      );
    }
  };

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
                    style={{ borderRadius: '8px', border: '1px solid grey', width: '70%', fontSize: '16px', padding: '12px 12px' }}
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
                    style={{ borderRadius: '8px', fontSize: '16px', border: '1px solid grey', width: '70%', padding: '12px 12px' }}
                    type="text"
                    name="phone"
                    value={values.phone}
                    error={errors.phone}
                    onChange={handleChange}
                    placeholder={intl.formatMessage({ id: 'ph.phone' })}
                  />
                  <S.ErrorMessage>{errors.phone}</S.ErrorMessage>
                </S.FormInput>
              </S.InputField>
              <S.InputField>
                <S.LabelDiv>
                  <TranslationMessage id="label.website" />
                </S.LabelDiv>
                <S.FormInput>
                  <input
                    style={{ borderRadius: '8px', border: '1px solid grey', fontSize: '16px', width: '70%', padding: '12px 12px' }}
                    type="url"
                    name="website"
                    value={values.website}
                    error={errors.website}
                    onChange={handleChange}
                    placeholder={intl.formatMessage({ id: 'ph.website' })}
                  />
                  <S.ErrorMessage>{errors.website}</S.ErrorMessage>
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
      <LoaderModal show={loading} closeModal={loading === false}>
        <Loader loading={loading} />
      </LoaderModal>
    </Layout>
  );
};

export default AddContacts;
