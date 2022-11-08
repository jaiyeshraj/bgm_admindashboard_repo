import React, { useState, useRef } from 'react';
import { useIntl } from 'react-intl';
import * as S from './addCompany.styles';

import UploadImg from 'assets/images/uploadImg.svg';

//component
import Layout from 'components/layout/Layout';
import { Formik } from 'formik';
import * as Yup from 'yup';
import TranslationMessage from 'configs/translations/TranslationMessage';

const AddCompany = () => {
  const intl = useIntl();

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

  const handleClick = () => {
    inputFileRef.current.click();
  };

  const onSelectFile = e => {
    if (e.target.files && e.target.files.length > 0) {
      const reader = new FileReader();

      reader.addEventListener('load', () => setFileImg(reader.result));

      reader.readAsDataURL(e.target.files[0]);
    }
  };

  return (
    <Layout heading={intl.formatMessage({ id: 'Add_company' })}>
      <S.Heading>
        <TranslationMessage id="heading.company" />
      </S.Heading>
      <S.FormContainer>
        <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={onFormSubmit}>
          {({ handleSubmit, handleChange, values, errors }) => (
            <form noValidate autoComplete="off" onSubmit={handleSubmit}>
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
              </S.EditInputContainer>
              <S.Head>Company Logo</S.Head>
              <S.UploadContent onClick={() => imageUploader.current.click()}>
                <S.UploadContentImg ref={uploadedImage} alt="image" src={UploadImg} />

                <input hidden type="file" name="image" accept="image/*" onChange={handleImageUpload} ref={imageUploader} />
              </S.UploadContent>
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

export default AddCompany;
