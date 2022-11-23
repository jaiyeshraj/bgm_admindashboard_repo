import React, { useState } from 'react';
import { useIntl } from 'react-intl';
import * as S from './addVideos.styles';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

import UploadVideo from 'assets/images/videoIcon.png';

//component
import Layout from 'components/layout/Layout';
import { Formik } from 'formik';
import * as Yup from 'yup';
import TranslationMessage from 'configs/translations/TranslationMessage';

const AddVideos = () => {
  const intl = useIntl();

  const [startDate, setStartDate] = useState(new Date());

  const uploadedVideo = React.useRef(null);
  const videoUploader = React.useRef(null);
  const [uploadVideo, setUploadVideo] = useState([]);

  const handleVideoUpload = e => {
    const [file] = e.target.files;

    if (file) {
      const reader = new FileReader();
      const { current } = uploadedVideo;
      current.file = file;
      reader.onload = () => {
        current.src = e.target.result;
      };
      reader.readAsDataURL(file);
      setUploadVideo(file);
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

  const onFormSubmit = () => {
    console.log(values, uploadVideo, 'value1111');
    const formData = new FormData();
    formData.append('title', values.title);
    formData.append('date', values.date);
    formData.append('video', uploadVideo);
  };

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
              <S.EditInputContainer>
                <S.Head style={{ color: '#000' }}>Select Date</S.Head>
                <DatePicker selected={startDate} onChange={date => setStartDate(date)} />
              </S.EditInputContainer>
              <S.Head>Upload Video</S.Head>
              <S.UploadContent onClick={() => videoUploader.current.click()}>
                <S.UploadContentVideo ref={uploadedVideo} alt="video" src={UploadVideo} />
                <input hidden type="file" name="video" accept="video/*" onChange={handleVideoUpload} ref={videoUploader} />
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
