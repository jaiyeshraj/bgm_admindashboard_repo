import React, { useState, useEffect } from 'react';
import { useIntl } from 'react-intl';
import * as S from './addVideos.styles';
import { useDispatch, useSelector } from 'react-redux';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

import UploadVideo from 'assets/images/videoIcon.png';

//component
import Layout from 'components/layout/Layout';
import { Formik } from 'formik';
import * as Yup from 'yup';
import TranslationMessage from 'configs/translations/TranslationMessage';
import * as AuthActions from 'redux/auth/auth.actions';

const AddVideos = props => {
  const intl = useIntl();
  const dispatch = useDispatch();

  const [startDate, setStartDate] = useState(new Date());

  const getOneVideo = useSelector(state => state.auth.getOneVideo);
  console.log('getOneVideo', getOneVideo);

  console.log(props?.location, 'propss');
  const editData = props?.location?.state;
  console.log('editData :', editData);

  useEffect(() => {
    dispatch(AuthActions.getOneVideoRequest());
  }, []);

  const uploadedVideo = React.useRef(null);
  const videoUploader = React.useRef(null);
  const [uploadVideo, setUploadVideo] = useState([]);

  const initialValues = {
    title: editData ? editData?.title : '',
  };
  const validationSchema = Yup.object({
    title: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
    date: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
  });

  const onFormSubmit = () => {
    console.log(values, uploadVideo, 'value1111');
    const formData = new FormData();
    formData.append('title', values.title);
    formData.append('date', values.startDate);
    formData.append('video', uploadVideo.path);
    formData.append('videoDuration', uploadVideo.videoDuration);
    if (editData) {
      console.log('Edit step 2');
      dispatch(
        AuthActions.editVideoRequest({
          id: editData?._id,
          data: formData,
        })
      );
    } else {
      dispatch(
        AuthActions.createVideoRequest({
          formData,
        })
      );
    }

    resetForm();
  };

  const onChangefunc = e => {
    let files = e.target.files;
    console.log('data files', files);
    const file = e.target.files[0];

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
    const formData = new FormData();
    formData.append('file', files[0]);
    setUploadVideo(files);
    dispatch(AuthActions.createUploadVideoRequest({ formData }));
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
                  placeholder={intl.formatMessage({ id: 'ph.video' })}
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
                <input hidden type="file" name="file" onChange={e => onChangefunc(e)} ref={videoUploader} />
              </S.UploadContent>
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

export default AddVideos;
