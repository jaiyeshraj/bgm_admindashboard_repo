import React, { useState } from 'react';
import { useIntl } from 'react-intl';
import * as S from './addWebinar.styles';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { Grid } from '@material-ui/core';
import { useDispatch, useSelector } from 'react-redux';

//component
import Layout from 'components/layout/Layout';
import { Formik } from 'formik';
import * as Yup from 'yup';
import TranslationMessage from 'configs/translations/TranslationMessage';
import TextArea from 'components/formComponents/textArea/TextArea';
import UploadImage from 'assets/images/uploadImg.svg';
import * as AuthActions from 'redux/auth/auth.actions';

const AddWebinar = () => {
  const intl = useIntl();
  const dispatch = useDispatch();

  const [val, setVal] = useState([]);

  const uploadedImage = React.useRef(null);
  const imageUploader = React.useRef(null);

  const [uploadImg, setUploadImg] = useState([]);

  const handleAdd = () => {
    const abc = [...val, []];
    setVal(abc);
  };

  const handleTxtChange = (onChangevalue, i) => {
    const inputdata = [...val];
    inputdata[i] = onChangevalue.target.value;
    setVal(inputdata);
  };

  const [introList, setIntroList] = useState([{ intro_question: '', intro_answer: '', id: 0 }]);

  const handleInputChange = (e, index) => {
    const { name, value } = e.target;
    const list = [...introList];
    list[index][name] = value;
    setIntroList(list);
  };

  const handleRemoveIntro = index => {
    const list = [...introList];
    list.splice(index, 1);
    setIntroList(list);
    setDisable(false);
  };

  const handleAddIntro = () => {
    setIntroList([...introList, { intro_question: '', intro_answer: '', id: 0 }]);
    setDisable(false);
  };

  const handledelete = i => {
    const deleteVal = [...val];
    deleteVal.splice(i, 1);
    setVal(deleteVal);
  };
  console.log(val, 'data');

  const [startDate, setStartDate] = useState(new Date());
  const [endDate, setEndDate] = useState(new Date());

  //   const handleImageUpload = e => {
  //     const [file] = e.target.files;

  //     if (file) {
  //       const reader = new FileReader();
  //       const { current } = uploadedImage;
  //       current.file = file;
  //       reader.onload = event => {
  //         current.src = event.target.result;
  //       };
  //       reader.readAsDataURL(file);
  //       setUploadImg(...uploadImg, file);
  //     }
  //   };

  const initialValues = {
    title: '',
    link: '',
  };

  const validationSchema = Yup.object({
    title: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
    link: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
  });

  const onFormSubmit = () => {};

  const onChangefunc = e => {
    let files = e.target.files;
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();
      const { current } = uploadedImage;
      current.file = file;
      reader.onload = evt => {
        current.src = evt.target.result;
      };
      //   reader.readAsDataURL(file);
      setUploadImg(file);
    }
    const formData = new FormData();
    formData.append('file', files[0]);
    setUploadImg(files);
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
              {/* <S.EditInputContainer>
                <S.head>Upload Image:</S.head>
                <S.uploadContent onClick={() => imageUploader.current.click()}>
                  <S.UploadContentImg ref={uploadedImage} alt="image" src={uploadImg} />
                  <input hidden type="file" name="image" accept="image/*" onChange={handleImageUpload} ref={imageUploader} />
                </S.uploadContent>
              </S.EditInputContainer> */}
              <S.EditInputContainer>
                <S.head>Upload Image:</S.head>
                <S.uploadContent onClick={() => imageUploader.current.click()}>
                  <S.UploadContentVideo alt="image" src={UploadImage} />
                  <S.UploadContentVideoPlayer
                    style={uploadImg && uploadImg.length ? { display: 'block' } : { display: 'none' }}
                    ref={uploadedImage}
                    alt="video"
                  />
                  <input hidden type="file" name="file" onChange={e => onChangefunc(e)} ref={imageUploader} />
                </S.uploadContent>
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
                <DatePicker selected={startDate} onChange={date => setStartDate(date)} />
              </S.EditInputContainer>

              <S.EditInputContainer>
                <S.head style={{ color: '#000' }}>Select End Date</S.head>
                <DatePicker selected={endDate} onChange={date => setEndDate(date)} />
              </S.EditInputContainer>

              <S.editInputContainer>
                <button onClick={() => handleAdd()}>Text</button>
                {val.map((data, i) => {
                  return (
                    <div>
                      <input value={data} type="text" onChange={e => handleTxtChange(e, i)} />
                      <button onClick={() => handledelete(i)}>Remove</button>
                    </div>
                  );
                })}
              </S.editInputContainer>

              <S.editInputContainer>
                <Grid container spacing={3}>
                  <Grid item xs={12} style={{ alignContent: 'center', alignIitems: 'center' }}>
                    {/* <S.Title>
                    <TranslationMessage id="description" />
                    <S.RequireField>*</S.RequireField>
                  </S.Title> */}
                    <S.head style={{ color: '#000' }}>
                      <TranslationMessage id="description" />
                    </S.head>
                  </Grid>
                  {introList.map((x, i) => {
                    return (
                      <>
                        <Grid item xs={4}>
                          <TextArea
                            type="text"
                            placeholder={intl.formatMessage({
                              id: 'question',
                            })}
                            name="intro_question"
                            value={x.intro_question}
                            error={errors.intro_question}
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
                            placeholder={intl.formatMessage({
                              id: 'answer',
                            })}
                            name="intro_answer"
                            value={x.intro_answer}
                            error={errors.intro_answer}
                            onChange={e => {
                              handleInputChange(e, i);
                              handleChange(e);
                              setDisable(false);
                            }}
                          />
                        </Grid>
                        <S.InputField>
                          {introList.length !== 1 && (
                            <S.IntroControl className="removeIntro" onClick={() => handleRemoveIntro(i)}>
                              <TranslationMessage id="remove" />
                            </S.IntroControl>
                          )}
                          {introList.length - 1 === i && (
                            <S.IntroControl className="addIntro" onClick={handleAddIntro}>
                              <TranslationMessage id="add" />
                            </S.IntroControl>
                          )}
                        </S.InputField>
                      </>
                    );
                  })}
                </Grid>
              </S.editInputContainer>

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
