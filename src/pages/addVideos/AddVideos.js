import React, { useState, useEffect } from 'react';
import { useIntl } from 'react-intl';
import * as S from './addVideos.styles';
import { useDispatch, useSelector } from 'react-redux';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { getImageUrl } from '../../configs/utils';
import { useHistory } from 'react-router-dom';

import UploadVideoImage from 'assets/images/videoIcon.png';

//Modal
import LoaderModal from 'components/loaderModal/LoaderModal';
import Loader from 'components/loader/Loader';

//component
import Layout from 'components/layout/Layout';
import { Formik } from 'formik';
import * as Yup from 'yup';
import TranslationMessage from 'configs/translations/TranslationMessage';
import * as AuthActions from 'redux/auth/auth.actions';
import moment from 'moment';

//ROUTES
import { VIDEOS } from '../../routes/routes';

const AddVideos = props => {
  const intl = useIntl();
  const dispatch = useDispatch();
  const history = useHistory();

  const loading = useSelector(state => state.auth.loading);

  const editData = props?.location?.state;
  console.log(editData, 'SHGDX');
  const [startDate, setStartDate] = useState(editData ? moment(editData.date).format('MM-DD-YYYY') : '');
  console.log(startDate, 'startDate');

  const uploadListVideo = useSelector(state => state.auth.uploadListVideo);
  console.log('uploadListVideo', uploadListVideo);

  useEffect(() => {
    dispatch(AuthActions.getOneVideoRequest());
  }, []);

  const uploadedVideo = React.useRef(null);
  const videoUploader = React.useRef(null);
  const [uploadVideo, setUploadVideo] = useState(editData ? editData.video : '');

  const initialValues = {
    title: editData ? editData?.title : '',
  };
  const validationSchema = Yup.object({
    title: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
    video: editData || uploadListVideo?.data?.url ? null : Yup.mixed().required('Video Required'),
    date: editData || startDate ? null : Yup.mixed().required('Date Required'),
  });

  const onFormSubmit = (values, { resetForm }) => {
    console.log(values, 'valuesss');
    const formData = new FormData();
    console.log('uploadListVideo', uploadListVideo);
    formData.append('title', values.title);
    formData.append('date', startDate);

    if (uploadListVideo) {
      if (uploadListVideo?.data?.url) {
        formData.append('video', uploadListVideo?.data?.url);
        formData.append('videoDuration', uploadListVideo?.data?.length || 0);
      }
    } else {
      if (editData) {
        formData.append('video', uploadVideo);
      }
    }

    if (editData) {
      console.log('Edit step 2');
      dispatch(
        AuthActions.editVideoRequest({
          dataToSave: {
            id: editData?._id,
            data: formData,
          },
          nextFunc: () => {
            history.push({ pathname: VIDEOS });
          },
        })
      );
    } else {
      dispatch(
        AuthActions.createVideoRequest({
          dataToSave: {
            formData,
          },
          redirect: () => {
            history.push({ pathname: VIDEOS });
            resetForm();
          },
        })
      );
    }
  };

  const onChangefunc = e => {
    let files = e.target.files;
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();
      const { current } = uploadedVideo;
      current.file = file;
      reader.onload = evt => {
        current.src = evt.target.result;
      };
      reader.readAsDataURL(file);
      setUploadVideo(file);
    }

    setUploadVideo(files);
    dispatch(AuthActions.createUploadVideoRequest(file));
  };

  return (
    <Layout heading={intl.formatMessage({ id: 'Add_Video' })}>
      <S.FormContainer>
        <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={onFormSubmit}>
          {({ handleSubmit, handleChange, values, errors }) => (
            <S.Form noValidate autoComplete="off" onSubmit={handleSubmit}>
              <S.EditInputContainer>
                <S.Head style={{ color: '#000' }}>Video Title:</S.Head>
                <input
                  style={{ borderRadius: '8px', border: '1px solid grey', width: '70%', fontSize: '16px', padding: '12px 12px' }}
                  type="text"
                  name="title"
                  value={values.title}
                  error={errors.title}
                  onChange={handleChange}
                  placeholder={intl.formatMessage({ id: 'ph.video' })}
                />
                <S.ErrorMessage>{errors.title}</S.ErrorMessage>
              </S.EditInputContainer>
              <S.EditInputContainer>
                <S.Head style={{ color: '#000' }}>Select Date:</S.Head>
                <DatePicker
                  wrapperClassName="date_picker full-width"
                  value={startDate ? startDate : 'Click to Select Date'}
                  onChange={date => setStartDate(moment(date).format('MM-DD-YYYY'))}
                />
                <S.DatePickerWrapperStyles />
                {editData || startDate ? '' : <S.ErrorMessage>{errors.date}</S.ErrorMessage>}
              </S.EditInputContainer>
              <S.Head>Upload Video:</S.Head>
              <S.UploadContent onClick={() => videoUploader.current.click()}>
                <S.UploadContentVideo alt="image" src={editData ? getImageUrl(editData?.image) : UploadVideoImage} />

                <S.UploadContentVideoPlayer
                  style={uploadVideo && uploadVideo.length ? { display: 'block' } : { display: 'none' }}
                  ref={uploadedVideo}
                  alt="video"
                />

                <input hidden type="file" name="file" onChange={e => onChangefunc(e)} ref={videoUploader} />
              </S.UploadContent>
              {editData || uploadListVideo?.data?.url ? '' : <S.ErrorMessage>{errors.video}</S.ErrorMessage>}

              <S.Button type="submit">
                <TranslationMessage id="button.save" />
              </S.Button>
            </S.Form>
          )}
        </Formik>
      </S.FormContainer>
      <LoaderModal show={loading} closeModal={loading === false}>
        <Loader loading={loading} />
      </LoaderModal>
    </Layout>
  );
};

export default AddVideos;
