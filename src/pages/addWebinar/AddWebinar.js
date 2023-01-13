import React, { useState, useEffect } from 'react';
import { useIntl } from 'react-intl';
import * as S from './addWebinar.styles';
import DateTimePicker from 'react-datetime-picker';
import 'react-datepicker/dist/react-datepicker.css';
import { useDispatch, useSelector } from 'react-redux';
import { getImageUrl } from '../../configs/utils';
import { useHistory } from 'react-router-dom';

//component
import Layout from 'components/layout/Layout';
import { Formik } from 'formik';
import * as Yup from 'yup';
import TranslationMessage from 'configs/translations/TranslationMessage';
import TextArea from 'components/formComponents/textArea/TextArea';
import UploadImage from 'assets/images/uploadImg.svg';
import * as AuthActions from 'redux/auth/auth.actions';
import moment from 'moment';

//Modal
import LoaderModal from 'components/loaderModal/LoaderModal';
import Loader from 'components/loader/Loader';

//ROUTES
import { WEBINAR } from '../../routes/routes';

const AddWebinar = props => {
  const intl = useIntl();
  const dispatch = useDispatch();
  const history = useHistory();

  const editData = props?.location?.state;
  console.log(editData, 'webdata');

  const [startvalue, setStartValue] = useState(
    editData ? moment.utc(editData.startDate).format('YYYY-MM-DD HH:mm ') : new Date(moment.utc().format('YYYY-MM-DD HH:mm '))
  );

  const [endvalue, setEndValue] = useState(
    editData ? moment.utc(editData.endDate).format('YYYY-MM-DD HH:mm ') : new Date(moment.utc().format('YYYY-MM-DD HH:mm '))
  );

  const loading = useSelector(state => state.auth.loading);

  const [imgUpload, setImgUpload] = useState(editData ? editData.image : []);
  console.log(imgUpload, 'imgUpload');

  const [contentVal, setContentVal] = useState([]);

  const [val, setVal] = useState(editData ? editData?.speakers : []);

  console.log('val', val);
  const uploadedImage = React.useRef(null);
  const imageUploader = React.useRef(null);
  const [webUpImg, setWebUpImg] = useState([]);
  console.log(webUpImg, 'webUpImg');

  useEffect(() => {
    if (editData) {
      setContentVal(editData?.description);
      setImgUpload(editData?.image);
    }
  }, [editData]);

  const getOneWebinar = useSelector(state => state.auth.getOneWebinar);
  console.log('getOneWebinar', getOneWebinar);

  useEffect(() => {
    dispatch(AuthActions.getOneWebinarRequest());
  }, []);

  const uploadListImg = useSelector(state => state.auth.uploadListImg);
  console.log('uploadListImg', uploadListImg);

  const handleAdd = () => {
    const abc = [...val, []];
    setVal(abc);
  };

  const handleContentAdd = (type = 'text') => {
    const cont = [...contentVal];
    cont.push({ type, content: '' });
    setContentVal(cont);
  };

  const handleContentChange = (onChangevalue, i) => {
    const inputdata = [...contentVal];
    inputdata[i].content = onChangevalue.target.value;
    setContentVal(inputdata);
  };

  const handleContentDelete = i => {
    const deleteVal = [...contentVal];
    deleteVal.splice(i, 1);
    setContentVal(deleteVal);
  };

  const handleSpkChange = (onChangevalue, i) => {
    const inputdata = [...val];
    inputdata[i] = onChangevalue.target.value;
    setVal(inputdata);
  };

  const handledelete = ind => {
    const deleteVal = [...val];
    deleteVal.splice(ind, 1);
    setVal(deleteVal);
  };

  const initialValues = {
    title: editData ? editData?.title : '',
    link: editData ? editData?.link : '',
  };

  const validationSchema = Yup.object({
    title: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
    link: Yup.string()
      .matches(
        /((https?):\/\/)?(www.)?[a-z0-9]+(\.[a-z]{2,}){1,3}(#?\/?[a-zA-Z0-9#]+)*\/?(\?[a-zA-Z0-9-_]+=[a-zA-Z0-9-%]+&?)?$/,
        'Enter correct url!'
      )
      .required('Please enter website'),
    image: editData || uploadListImg?.data?.webinarImagepath ? null : Yup.mixed().required('Image Required'),
    startDate: editData || startvalue ? null : Yup.mixed().required('Start Date Required'),
    endDate: editData || endvalue ? null : Yup.mixed().required('End Date Required'),
  });

  const onFormSubmit = (values, { resetForm }) => {
    const formData = new FormData();

    if (uploadListImg?.data?.webinarImagepath) {
      formData.append('image', uploadListImg?.data?.webinarImagepath);
    } else {
      if (editData) {
        formData.append('image', imgUpload);
      }
    }

    formData.append('title', values.title);
    formData.append('link', values.link);

    formData.append('startDate', moment(startvalue).format('YYYY-MM-DD HH:mm '));

    formData.append('endDate', moment(endvalue).format('YYYY-MM-DD HH:mm '));

    contentVal.forEach((data, key) => {
      formData.append(`description[${key}][type]`, data.type);
      formData.append(`description[${key}][content]`, data.content);
    });

    {
      val.forEach((name, i) => {
        formData.append(`speakers[${i}]`, name);
      });
    }

    if (editData) {
      console.log('Edit step 2');
      dispatch(
        AuthActions.editWebinarRequest({
          dataToSave: {
            id: editData?._id,
            data: formData,
          },
          nextFunc: () => {
            history.push({ pathname: WEBINAR });
          },
        })
      );
    } else {
      dispatch(
        AuthActions.createWebinarRequest({
          dataToSave: {
            formData,
          },
          redirect: () => {
            history.push({ pathname: WEBINAR });
            resetForm();
          },
        })
      );
    }
  };

  const handleWebImageUpload = e => {
    let files = e.target.files;
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();
      const { current } = uploadedImage;
      current.file = file;
      reader.onload = event => {
        current.src = event.target.result;
      };
      reader.readAsDataURL(file);
      setWebUpImg(file);
    }
    const formData = new FormData();
    formData.append('file', files[0]);
    setWebUpImg(files);
    dispatch(AuthActions.UpImageWebRequest({ formData }));
  };

  const textSkeleton = (key, value) => {
    return (
      <div>
        <input
          value={value}
          type="text"
          style={{
            borderRadius: '8px',
            width: '70%',
            border: '1px solid grey',
            padding: '12px 12px',
            marginRight: '8px',
            marginBottom: '8px',
            fontSize: '16px',
          }}
          onChange={e => handleContentChange(e, key)}
        ></input>
        <button
          type="button"
          style={{ padding: '6px', marginBottom: '8px', background: '#e52929', color: 'white', borderRadius: '6px', border: 'none' }}
          onClick={() => handleContentDelete(key)}
        >
          Remove
        </button>
      </div>
    );
  };

  const paragraphSkeleton = (key, value) => {
    return (
      <div>
        <TextArea
          type="text"
          value={value}
          style={{ border: '1px solid grey', width: '70%', fontSize: '16px', fontFamily: 'Inter' }}
          onChange={e => handleContentChange(e, key)}
        />
        <button
          type="button"
          style={{ padding: '6px', margin: '8px 0px', background: '#e52929', color: 'white', borderRadius: '6px', border: 'none' }}
          onClick={() => handleContentDelete(key)}
        >
          Remove
        </button>
      </div>
    );
  };

  const parentSkeleton = (dataAppended, index) => {
    switch (dataAppended.type) {
      case 'text':
        return textSkeleton(index, dataAppended.content);
      case 'paragraph':
        return paragraphSkeleton(index, dataAppended.content);
      default:
        return;
    }
  };

  return (
    <Layout heading={intl.formatMessage({ id: 'add_webinar' })}>
      <S.FormContainer>
        <Formik validationSchema={validationSchema} initialValues={initialValues} onSubmit={onFormSubmit}>
          {({ handleSubmit, handleChange, values, errors }) => (
            <S.Form noValidate autoComplete="off" onSubmit={handleSubmit}>
              <S.EditInputContainer>
                <S.head>Upload Image:</S.head>
                <S.UploadContent onClick={() => imageUploader.current.click()}>
                  <S.UploadContentImage
                    alt="image"
                    ref={uploadedImage}
                    src={editData ? getImageUrl(editData?.image) : UploadImage}
                    style={{
                      height: editData || webUpImg.length > 0 ? '100%' : '50px',
                      width: editData || webUpImg.length > 0 ? '100%' : '50px',
                    }}
                  />
                  <input hidden type="file" name="image" accept="image/*" onChange={handleWebImageUpload} ref={imageUploader} />
                </S.UploadContent>
                {editData || uploadListImg?.data?.webinarImagepath ? '' : <S.ErrorMessage>{errors.image}</S.ErrorMessage>}
              </S.EditInputContainer>
              <S.EditInputContainer>
                <S.head style={{ color: '#000' }}>Title:</S.head>
                <input
                  style={{ padding: '12px 12px', borderRadius: '8px', width: '70%', border: '1px solid grey', fontSize: '16px' }}
                  type="text"
                  name="title"
                  error={errors.title}
                  value={values.title}
                  placeholder={intl.formatMessage({ id: 'ph.title' })}
                  onChange={handleChange}
                />
                <S.ErrorMessage>{errors.title}</S.ErrorMessage>
              </S.EditInputContainer>
              <S.EditInputContainer>
                <S.head style={{ color: '#000' }}>Webinar Link:</S.head>
                <input
                  style={{ borderRadius: '8px', width: '70%', border: '1px solid grey', padding: '12px 12px', fontSize: '16px' }}
                  type="url"
                  name="link"
                  value={values.link}
                  error={errors.link}
                  onChange={handleChange}
                  placeholder={intl.formatMessage({ id: 'ph.link' })}
                />
                <S.ErrorMessage>{errors.link}</S.ErrorMessage>
              </S.EditInputContainer>

              <S.EditInputContainer>
                <S.head style={{ color: '#000' }}>Select Start Date & Time:</S.head>
                <DateTimePicker
                  wrapperClassName="date_picker full-width"
                  onChange={date => setStartValue(date)}
                  minDate={moment().toDate()}
                  value={startvalue}
                />
                <S.DatePickerWrapperStyles />
                <S.ErrorMessage>{errors.startDate}</S.ErrorMessage>
              </S.EditInputContainer>

              <S.EditInputContainer>
                <S.head style={{ color: '#000' }}>Select End Date & Time:</S.head>
                <DateTimePicker
                  wrapperClassName="date_picker full-width"
                  onChange={date => setEndValue(date)}
                  minDate={moment().toDate()}
                  value={endvalue}
                />
                <S.DatePickerWrapperStyles />
                <S.ErrorMessage>{errors.endDate}</S.ErrorMessage>
              </S.EditInputContainer>

              <S.editInputContainers>
                <button
                  type="button"
                  style={{
                    padding: '8px',
                    marginBottom: '8px',
                    background: '#7ad97a',
                    color: '#181616',
                    borderRadius: '6px',
                    border: 'none',
                    fontSize: '16px',
                  }}
                  onClick={() => handleAdd()}
                >
                  Add Speakers
                </button>
                {val.map((data, i) => {
                  return (
                    <div>
                      <input
                        value={data}
                        type="text"
                        style={{
                          borderRadius: '8px',
                          width: '70%',
                          border: '1px solid grey',
                          padding: '12px 12px',
                          marginRight: '8px',
                          marginBottom: '8px',
                          fontSize: '16px',
                        }}
                        onChange={e => handleSpkChange(e, i)}
                      />
                      <button
                        style={{ padding: '6px', marginBottom: '8px', background: '#e52929', color: 'white', borderRadius: '6px', border: 'none' }}
                        onClick={() => handledelete(i)}
                      >
                        Remove
                      </button>
                    </div>
                  );
                })}
              </S.editInputContainers>

              <S.editInputContainers>
                <button
                  type="button"
                  style={{
                    padding: '8px',
                    marginBottom: '8px',
                    background: '#7ad97a',
                    color: '#181616',
                    borderRadius: '6px',
                    border: 'none',
                    marginRight: '16px',
                    fontSize: '16px',
                  }}
                  onClick={() => handleContentAdd()}
                >
                  Add Text
                </button>
                <button
                  type="button"
                  style={{
                    padding: '8px',
                    marginBottom: '8px',
                    background: '#7ad97a',
                    color: '#181616',
                    borderRadius: '6px',
                    border: 'none',
                    fontSize: '16px',
                  }}
                  onClick={() => handleContentAdd('paragraph')}
                >
                  Add Paragraph
                </button>
              </S.editInputContainers>

              <S.editInputContainers>{contentVal.map((dataAppended, index) => parentSkeleton(dataAppended, index))}</S.editInputContainers>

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

export default AddWebinar;
