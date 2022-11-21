import React, { useState, useRef } from 'react';
import { useIntl } from 'react-intl';
import * as S from './addCompany.styles';
import { useHistory } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { SketchPicker } from 'react-color';

import UploadImg from 'assets/images/uploadImg.svg';

//component
import Layout from 'components/layout/Layout';
import { Formik } from 'formik';
import * as Yup from 'yup';
import TranslationMessage from 'configs/translations/TranslationMessage';
import * as AuthActions from 'redux/auth/auth.actions';

//ROUTES
import { COMPANY } from '../../routes/routes';

const AddCompany = () => {
  const intl = useIntl();
  const history = useHistory();
  const dispatch = useDispatch();
  const [background, setBackground] = useState('');
  console.log(background, 'hexxxx');

  const uploadedImage = React.useRef(null);
  const imageUploader = React.useRef(null);

  const [uploadImg, setUploadImg] = useState([]);
  const [showColor, setShowColor] = useState(false);
  const handleChangeComplete = color => {
    console.log(color, 'hexxxx');
    setBackground(color.hex);
  };

  const handleImageUpload = e => {
    const [file] = e.target.files;

    if (file) {
      const reader = new FileReader();
      const { current } = uploadedImage;
      current.file = file;
      reader.onload = e => {
        current.src = e.target.result;
      };
      reader.readAsDataURL(file);
      setUploadImg(file);
    }
  };

  // const onDocSubmit = () => {};

  const initialValues = {
    companyName: '',
    code: '',
    // colorCode: '',
  };
  const validationSchema = Yup.object({
    companyName: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
    code: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
    // colorCode: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
  });

  const onFormSubmit = (values, { resetForm }) => {
    console.log(values, 'value1111');
    const formData = new FormData();
    formData.append('companyName', values.companyName);
    formData.append('code', values.code);
    formData.append('image', uploadImg);
    // formData.append('colorCode', values.colorCode);
    console.log(uploadImg, values.companyName, values.code, color, 'sdfsuhfcusacfuahc');
    dispatch(
      AuthActions.createCompanyRequest({
        formData,
      })
    );

    resetForm();
  };

  return (
    <Layout heading={intl.formatMessage({ id: 'Add_company' })}>
      <S.Heading>
        <TranslationMessage id="heading.company" />
      </S.Heading>
      <S.FormContainer>
        <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={onFormSubmit}>
          {({ handleSubmit, handleChange, values, errors }) => (
            <S.Form noValidate autoComplete="off" onSubmit={handleSubmit}>
              <S.EditInputContainer>
                <input
                  style={{ borderRadius: '8px', border: '1px solid grey', width: '70%', padding: '12px 12px' }}
                  type="text"
                  name="companyName"
                  value={values.companyName}
                  error={errors.companyName}
                  onChange={handleChange}
                  placeholder={intl.formatMessage({ id: 'ph.company' })}
                />
                <S.ErrorMessage>{errors.companyName}</S.ErrorMessage>
              </S.EditInputContainer>
              <S.EditInputContainer>
                <input
                  style={{ borderRadius: '8px', border: '1px solid grey', width: '70%', padding: '12px 12px' }}
                  type="text"
                  name="code"
                  value={values.code}
                  error={errors.code}
                  onChange={handleChange}
                  placeholder={intl.formatMessage({ id: 'ph.code' })}
                />
                <S.ErrorMessage>{errors.code}</S.ErrorMessage>
              </S.EditInputContainer>
              <S.Head>Company Logo</S.Head>
              <S.UploadContent onClick={() => imageUploader.current.click()}>
                <S.UploadContentImg ref={uploadedImage} alt="image" src={UploadImg} />

                <input hidden type="file" name="image" accept="image/*" onChange={handleImageUpload} ref={imageUploader} />
              </S.UploadContent>
              <S.EditInputContainer>
                <S.Head style={{ color: '#000' }}>Choose Color Code</S.Head>
                <input
                  style={{ borderRadius: '8px', border: '1px solid grey', width: '20%', padding: '12px 12px', marginBottom: '12px' }}
                  type="text"
                  name="colorCode"
                  // error={errors.colorCode}
                  value={background}
                  placeholder={intl.formatMessage({ id: 'ph.colorCode' })}
                  disabled
                />
                <button style={{ marginLeft: '12px' }} onClick={() => setShowColor(!showColor)}>
                  {showColor ? 'Close Color' : 'Select Color'}
                </button>
                {/* <S.ErrorMessage>{errors.colorCode}</S.ErrorMessage> */}
                {showColor && <SketchPicker color={background} onChangeComplete={handleChangeComplete} />}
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

export default AddCompany;
