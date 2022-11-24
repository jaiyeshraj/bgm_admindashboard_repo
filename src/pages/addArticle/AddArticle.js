import React, { useState, useEffect } from 'react';
import { useIntl } from 'react-intl';
import * as S from './addArticle.styles';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

//component
import Layout from 'components/layout/Layout';
import { Formik } from 'formik';
import * as Yup from 'yup';
import TranslationMessage from 'configs/translations/TranslationMessage';

const AddArticle = () => {
  const intl = useIntl();

  const uploadedImage = React.useRef(null);
  const imageUploader = React.useRef(null);

  const [uploadImg, setUploadImg] = useState([]);

  const [startDate, setStartDate] = useState(new Date());

  const handleImageUpload = e => {
    const [file] = e.target.files;

    if (file) {
      const reader = new FileReader();
      const { current } = uploadedImage;
      current.file = file;
      reader.onload = event => {
        current.src = event.target.result;
      };
      reader.readAsDataURL(file);
      setUploadImg(file);
    }
  };

  const initialValues = {
    name: '',
    companyCode: '',
  };

  const validationSchema = Yup.object({
    name: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
    companyCode: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
  });

  const onFormSubmit = (values, { resetForm }) => {};

  return (
    <Layout heading={intl.formatMessage({ id: 'add_article' })}>
      <S.Heading>
        <TranslationMessage id="heading.article" />
      </S.Heading>
      <S.FormContainer>
        <Formik validationSchema={validationSchema} initialValues={initialValues} onSubmit={onFormSubmit}>
          {({ handleSubmit, handleChange, errors, values }) => (
            <S.Form noValidate autoComplete="off" onSubmit={handleSubmit}>
              <S.EditInputContainer>
                <input
                  style={{ borderRadius: '8px', border: '1px solid grey', width: '70%', padding: '12px 12px' }}
                  type="text"
                  name="name"
                  value={values.name}
                  onChange={handleChange}
                  error={errors.name}
                  placeholder={intl.formatMessage({ id: 'ph.company' })}
                />
                <S.ErrorMessage>{errors.name}</S.ErrorMessage>
              </S.EditInputContainer>
              <S.EditInputContainer>
                <input
                  style={{ borderRadius: '8px', width: '70%', border: '1px solid grey', padding: '12px 12px' }}
                  type="text"
                  name="companyCode"
                  error={errors.companyCode}
                  value={values.companyCode}
                  onChange={handleChange}
                  placeholder={intl.formatMessage({ id: 'ph.code' })}
                />
                <S.ErrorMessage>{errors.companyCode}</S.ErrorMessage>
              </S.EditInputContainer>
              <S.Head>Company Logo</S.Head>
              <S.UploadContent onClick={() => imageUploader.current.click()}>
                <S.UploadContentImg ref={uploadedImage} alt="image" src={uploadImg} />
                <input hidden type="file" name="image" accept="image/*" onChange={handleImageUpload} ref={imageUploader} />
              </S.UploadContent>
              <S.EditInputContainer>
                <S.Head style={{ color: '#000' }}>Select Date</S.Head>
                <DatePicker selected={startDate} onChange={date => setStartDate(date)} />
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

export default AddArticle;
