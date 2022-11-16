import React, { useState, useRef } from 'react';
import { useIntl } from 'react-intl';
import * as S from './addVideos.styles';
import { useHistory } from 'react-router-dom';
import { useDispatch } from 'react-redux';

import UploadImg from 'assets/images/uploadImg.svg';

//component
import Layout from 'components/layout/Layout';
import { Formik } from 'formik';
import * as Yup from 'yup';
import TranslationMessage from 'configs/translations/TranslationMessage';
import * as AuthActions from 'redux/auth/auth.actions';

const AddVideos = () => {
  const intl = useIntl();
  const history = useHistory();
  const dispatch = useDispatch();

  const uploadedImage = React.useRef(null);
  const imageUploader = React.useRef(null);

  const [fileImg, setFileImg] = useState();
  const [uploadImg, setUploadImg] = useState([]);
  const inputFileRef = useRef(null);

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

  const onDocSubmit = () => {
    document.getElementById('documentSubmit').click();
  };

  const initialValues = {
    title: '',
    date: '',
  };
  const validationSchema = Yup.object({
    title: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
    date: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
  });

  //   const onFormSubmit = (values, { resetForm }) => {
  //     console.log(values, '');
  //     const formData = new FormData();
  //     formData.append('companyName', values.companyName);
  //     formData.append('code', values.code);
  //     formData.append('image', uploadImg);
  //     console.log(uploadImg, values.companyName, values.code, 'values.description');
  //     dispatch(
  //       AuthActions.createCompanyRequest({
  //         formData,
  //       })
  //     );

  //     resetForm();
  //   };

  const onFormSubmit = () => {};

  // const handleClick = () => {
  //   inputFileRef.current.click();
  // };

  // const onSelectFile = e => {
  //   if (e.target.files && e.target.files.length > 0) {
  //     const reader = new FileReader();
  //     reader.addEventListener('load', () => setFileImg(reader.result));
  //     reader.readAsDataURL(e.target.files[0]);
  //   }
  // };

  return (
    <Layout heading={intl.formatMessage({ id: 'Add_Video' })}>
      <S.Heading>
        <TranslationMessage id="heading.video" />
      </S.Heading>
      <S.FormContainer>
        <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={onFormSubmit}>
          {({ handleSubmit, handleChange, values, errors }) => (
            <S.Form noValidate autoComplete="off" onSubmit={handleSubmit}>
              <S.EditInputContainer>
                <input
                  style={{ borderRadius: '8px', border: '1px solid grey', width: '70%', padding: '12px 12px' }}
                  type="text"
                  name="title"
                  value={values.title}
                  error={errors.title}
                  onChange={handleChange}
                  placeholder={intl.formatMessage({ id: 'ph.company' })}
                />
                <S.ErrorMessage>{errors.companyName}</S.ErrorMessage>
              </S.EditInputContainer>
              <S.EditInputContainer>
                <input
                  style={{ borderRadius: '8px', border: '1px solid grey', width: '70%', padding: '12px 12px' }}
                  type="text"
                  name="date"
                  value={values.date}
                  error={errors.date}
                  onChange={handleChange}
                  placeholder={intl.formatMessage({ id: 'ph.code' })}
                />
                <S.ErrorMessage>{errors.code}</S.ErrorMessage>
              </S.EditInputContainer>
              <S.Head>Upload Video</S.Head>
              <S.UploadContent onClick={() => imageUploader.current.click()}>
                <S.UploadContentImg ref={uploadedImage} alt="image" src={UploadImg} />

                <input hidden type="file" name="image" accept="image/*" onChange={handleImageUpload} ref={imageUploader} />
              </S.UploadContent>
              <S.Button type="submit" onClick={onDocSubmit}>
                <TranslationMessage id="button.save" />
              </S.Button>
            </S.Form>
          )}
        </Formik>
      </S.FormContainer>
    </Layout>
  );
};

export default AddVideos;
