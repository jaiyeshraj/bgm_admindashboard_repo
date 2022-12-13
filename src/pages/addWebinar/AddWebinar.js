import React, { useState, useEffect } from 'react';
import { useIntl } from 'react-intl';
import * as S from './addWebinar.styles';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { useDispatch, useSelector } from 'react-redux';
import { getImageUrl } from '../../configs/utils';

//component
import Layout from 'components/layout/Layout';
import { Formik } from 'formik';
import * as Yup from 'yup';
import TranslationMessage from 'configs/translations/TranslationMessage';
import TextArea from 'components/formComponents/textArea/TextArea';
import UploadImage from 'assets/images/uploadImg.svg';
import * as AuthActions from 'redux/auth/auth.actions';
import moment from 'moment';

const AddWebinar = props => {
  const intl = useIntl();
  const dispatch = useDispatch();

  const [val, setVal] = useState([]);
  const [descVal, setDescVal] = useState([]);

  const editData = props?.location?.state;
  console.log(editData, 'webdata');

  const uploadedImage = React.useRef(null);
  const imageUploader = React.useRef(null);
  const [webUpImg, setWebUpImg] = useState([]);
  console.log(webUpImg, 'webUpImg');

  const [startDate, setStartDate] = useState(editData ? moment(editData.startDate).format('MM-DD-YYYY') : '');
  const [endDate, setEndDate] = useState(editData ? moment(editData.endDate).format('MM-DD-YYYY') : '');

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

  const handleParaAdd = () => {
    const paraDesc = [...descVal, []];
    setDescVal(paraDesc);
  };

  const handleTextChange = (onChangevalue, i) => {
    const inputdata = [...val];
    inputdata[i] = onChangevalue.target.value;
    setVal(inputdata);
  };

  const handleParaChange = (onChangevalue, i) => {
    const inputParadata = [...descVal];
    inputParadata[i] = onChangevalue.target.value;
    setDescVal(inputParadata);
  };
  const handleParadelete = i => {
    const deleteParaVal = [...descVal];
    deleteParaVal.splice(i, 1);
    setDescVal(deleteParaVal);
  };

  const handledelete = i => {
    const deleteVal = [...val];
    deleteVal.splice(i, 1);
    setVal(deleteVal);
  };

  const initialValues = {
    title: editData ? editData?.title : '',
    link: editData ? editData?.link : '',
  };

  const validationSchema = Yup.object({
    title: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
    link: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
  });

  const onFormSubmit = (values, { resetForm }) => {
    const formData = new FormData();
    formData.append('image', uploadListImg.data.webinarImagepath);
    formData.append('title', values.title);
    formData.append('link', values.link);
    formData.append('startDate', startDate);
    formData.append('endDate', endDate);

    // {
    //   descVal.forEach((para, key) => {
    //     formData.append(`description${[key]}[type]`, 'paragraph');
    //     formData.append(`description${[key]}[content]`, para);
    //   });
    // }

    if (editData) {
      dispatch(
        AuthActions.editWebinarRequest({
          id: editData?._id,
          data: formData,
        })
      );
    } else {
      dispatch(
        AuthActions.createWebinarRequest({
          formData,
        })
      );
    }
    resetForm();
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

  return (
    <Layout heading={intl.formatMessage({ id: 'add_webinar' })}>
      <S.Heading>
        <TranslationMessage id="heading.webinar" />
      </S.Heading>
      <S.FormContainer>
        <Formik validationSchema={validationSchema} initialValues={initialValues} onSubmit={onFormSubmit}>
          {({ handleSubmit, handleChange, values, errors }) => (
            <S.Form noValidate autoComplete="off" onSubmit={handleSubmit}>
              <S.EditInputContainer>
                <S.head>Upload Image:</S.head>
                <S.UploadContent onClick={() => imageUploader.current.click()}>
                  <S.UploadContentImage alt="image" ref={uploadedImage} src={editData ? getImageUrl(editData?.image) : UploadImage} />
                  <input hidden type="file" name="image" accept="image/*" onChange={handleWebImageUpload} ref={imageUploader} />
                </S.UploadContent>
              </S.EditInputContainer>
              <S.EditInputContainer>
                <input
                  style={{ borderRadius: '8px', padding: '12px 12px', width: '70%', border: '1px solid grey' }}
                  type="text"
                  name="title"
                  value={values.title}
                  error={errors.title}
                  onChange={handleChange}
                  placeholder={intl.formatMessage({ id: 'ph.title' })}
                />
                <S.ErrorMessage>{errors.title}</S.ErrorMessage>
              </S.EditInputContainer>
              <S.EditInputContainer>
                <input
                  style={{ borderRadius: '8px', width: '70%', border: '1px solid grey', padding: '12px 12px' }}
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
                <S.head style={{ color: '#000' }}>Select Start Date</S.head>
                <DatePicker
                  wrapperClassName="date_picker full-width"
                  value={startDate ? startDate : 'Click to Select Date'}
                  onChange={date => setStartDate(moment(date).format('MM-DD-YYYY'))}
                />
                <S.DatePickerWrapperStyles />
              </S.EditInputContainer>

              <S.EditInputContainer>
                <S.head style={{ color: '#000' }}>Select End Date</S.head>
                <DatePicker
                  wrapperClassName="date_picker full-width"
                  value={endDate ? endDate : 'Click to Select Date'}
                  onChange={date => setEndDate(moment(date).format('MM-DD-YYYY'))}
                />
                <S.DatePickerWrapperStyles />
              </S.EditInputContainer>

              <S.editInputContainers>
                <button onClick={() => handleAdd()}>Add Speakers</button>
                {val.map((data, i) => {
                  return (
                    <div>
                      <input value={data} type="text" onChange={e => handleTextChange(e, i)} />
                      <button onClick={() => handledelete(i)}>Remove</button>
                    </div>
                  );
                })}
              </S.editInputContainers>
              <S.editInputContainers>
                <button onClick={() => handleParaAdd()}>Add Description</button>
                {descVal.map((para, ind) => {
                  return (
                    <div>
                      <TextArea type="text" value={para} onChange={e => handleParaChange(e, ind)} />
                      <button onClick={() => handleParadelete(ind)}>Remove</button>
                    </div>
                  );
                })}
              </S.editInputContainers>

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

export default AddWebinar;
