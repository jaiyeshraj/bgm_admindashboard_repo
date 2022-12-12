import React, { useState, useEffect } from 'react';
import { useIntl } from 'react-intl';
import * as S from './addWebinar.styles';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { Grid } from '@material-ui/core';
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

  const uploadedImage = React.useRef(null);
  const imageUploader = React.useRef(null);
  const [webUpImg, setWebUpImg] = useState([]);
  console.log(webUpImg, 'webUpImg');

  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  moment().format('MM/DD/YYYY');

  const editData = props?.location?.state;
  console.log(editData, 'webdata');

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

  const handleTextChange = (onChangevalue, i) => {
    const inputdata = [...val];
    inputdata[i] = onChangevalue.target.value;
    setVal(inputdata);
  };

  const [webList, setWebList] = useState([{ textWeb: '', para_web: '', id: 0 }]);

  const handleRemoveIntro = index => {
    const list = [...webList];
    list.splice(index, 1);
    setWebList(list);
    setDisable(false);
  };

  const handleInputChange = (e, index) => {
    const { name, value } = e.target;
    list[index][name] = value;
    const list = [...webList];
    setWebList(list);
  };

  const handleAddIntro = () => {
    setWebList([...webList, { textWeb: '', para_web: '', id: 0 }]);
    setDisable(false);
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
                <DatePicker value={startDate ? startDate : 'Click to Select Date'} selected={startDate} onChange={date => setStartDate(date)} />
              </S.EditInputContainer>

              <S.EditInputContainer>
                <S.head style={{ color: '#000' }}>Select End Date</S.head>
                <DatePicker value={endDate ? endDate : 'Click to Select Date'} selected={endDate} onChange={date => setEndDate(date)} />
              </S.EditInputContainer>

              <S.editInputContainers>
                <button onClick={() => handleAdd()}>Text</button>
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
                <Grid container spacing={3}>
                  <Grid item xs={12} style={{ alignContent: 'center', alignIitems: 'center' }}>
                    <S.head style={{ color: '#000' }}>
                      <TranslationMessage id="description" />
                    </S.head>
                  </Grid>
                  {webList.map((x, i) => {
                    return (
                      <>
                        <Grid item xs={4}>
                          <TextArea
                            type="text"
                            name="textWeb"
                            value={x.textWeb}
                            error={errors.textWeb}
                            onChange={e => {
                              handleInputChange(e, i);
                              handleChange(e);
                              setDisable(false);
                            }}
                          />
                        </Grid>
                        <Grid item xs={4}>
                          <TextArea
                            type="text"
                            name="para_web"
                            error={errors.para_web}
                            value={x.para_web}
                            onChange={e => {
                              handleInputChange(e, i);
                              setDisable(false);
                              handleChange(e);
                            }}
                          />
                        </Grid>
                        <S.InputField>
                          {webList.length !== 1 && (
                            <S.IntroControl className="removeIntro" onClick={() => handleRemoveIntro(i)}>
                              <TranslationMessage id="remove" />
                            </S.IntroControl>
                          )}
                          {webList.length - 1 === i && (
                            <S.IntroControl className="addIntro" onClick={handleAddIntro}>
                              <TranslationMessage id="add" />
                            </S.IntroControl>
                          )}
                        </S.InputField>
                      </>
                    );
                  })}
                </Grid>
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
