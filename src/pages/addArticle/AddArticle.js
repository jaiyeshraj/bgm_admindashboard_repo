import React, { useState, useEffect } from 'react';
import { useIntl } from 'react-intl';
import * as S from './addArticle.styles';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { useDispatch, useSelector } from 'react-redux';
import { getImageUrl } from '../../configs/utils';

//component
import Layout from 'components/layout/Layout';
import { Formik } from 'formik';
import * as Yup from 'yup';
import TranslationMessage from 'configs/translations/TranslationMessage';
import * as AuthActions from 'redux/auth/auth.actions';
import UploadImage from 'assets/images/uploadImg.svg';
import moment from 'moment';

const AddArticle = props => {
  const intl = useIntl();
  const dispatch = useDispatch();

  const [val, setVal] = useState([]);
  const [contentVal, setContentVal] = useState([]);
  console.log(contentVal, 'content');
  const [startDate, setStartDate] = useState('');
  const [dummy, setDummy] = useState([]);

  console.log(setStartDate, 'sgdgg');

  const editData = props?.location?.state;

  const getOneArticle = useSelector(state => state.auth.getOneArticle);
  console.log('getOneArticle', getOneArticle);

  const uploadListFile = useSelector(state => state.auth.uploadListFile);
  console.log('uploadListFile', uploadListFile);
  console.log(dummy, 'dummy');
  useEffect(() => {
    dispatch(AuthActions.getOneArticleRequest());
  }, []);

  // useEffect(() => {
  //   setStartDate(moment(editData.startDate).format('MM-DD-YYYY'));
  // }, [startDate]);

  const handleAdd = () => {
    console.log('handleAdd');
    const abc = [...val, []];
    setVal(abc);
  };

  const handleContentAdd = () => {
    const content = [...contentVal, []];
    setContentVal(content);
  };

  const handleContentdelete = i => {
    const deleteContentVal = [...contentVal];
    deleteContentVal.splice(i, 1);
    setContentVal(deleteContentVal);
  };

  const handleTxtChange = (onChangevalue, i) => {
    const inputdata = [...val];
    inputdata[i] = onChangevalue.target.value;
    setVal(inputdata);
  };

  const handledelete = i => {
    const deleteVal = [...val];
    deleteVal.splice(i, 1);
    setVal(deleteVal);
  };
  console.log(val, 'data');

  const uploadArticleImg = React.useRef(null);
  const imageUploader = React.useRef(null);
  const [uploadImg, setUploadImg] = useState([]);
  console.log(uploadImg, 'uploadImg');

  const [upArticleImg, setUpArticleImg] = useState([]);
  console.log(upArticleImg, 'upArticleImg');
  const uploadArtImg = React.useRef(null);
  const imageArtUploader = React.useRef(null);

  const handleArtImgUpd = (e, i) => {
    let arr = [];
    // const file = {};
    // arr.push(e.target.files[i]);
    // console.log(arr, 'files');

    // setDummy(e.target.files);
    // const file = e.target.files[0];
    // let files = e.target.files;
    // console.log(e.target.files[0], 'dfaefea');

    // file[i] = e.target.files[i];
    // console.log(file, 'files');

    // let images = e.target.files;
    // var i;
    // for (i = 0; i < e.target.files.length; i++) {
    //   arr.push(images[i].name);
    // }
    // console.log(arr, 'arrrr');
    let files = e.target.files;
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();
      const { current } = uploadArtImg;
      current.file = file;
      reader.onload = event => {
        current.src = event.target.result;
      };
      reader.readAsDataURL(file);
      setUpArticleImg(file);
    }
    const formData = new FormData();
    formData.append('file', files[0]);
    setUpArticleImg(files);
    dispatch(AuthActions.UpArticleRequest({ formData }));
  };

  const handleArticleImgUpd = e => {
    let files = e.target.files;
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();
      const { current } = uploadArticleImg;
      current.file = file;
      reader.onload = event => {
        current.src = event.target.result;
      };
      reader.readAsDataURL(file);
      setUploadImg(file);
    }
    const formData = new FormData();
    formData.append('file', files[0]);
    setUploadImg(files);
    dispatch(AuthActions.UpArticleRequest({ formData }));
  };

  const initialValues = {
    title: editData ? editData?.title : '',
    writtenBy: editData ? editData?.writtenBy : '',
  };

  const validationSchema = Yup.object({
    title: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
    writtenBy: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
  });

  const onFormSubmit = (values, { resetForm }) => {
    const formData = new FormData();
    formData.append('image', uploadListFile.data.path);
    formData.append('title', values.title);
    formData.append('writtenBy', values.writtenBy);
    formData.append('date', startDate);
    {
      val.forEach((txt, key) => {
        formData.append(`description${[key]}[type]`, 'text');
        formData.append(`description${[key]}[content]`, txt);
      });
    }
    {
      upArticleImg.forEach((img, key) => {
        formData.append(`description${[key]}[type]`, 'image');
        formData.append(`description${[key]}[content]`, img);
      });
    }
    if (editData) {
      setStartDate(moment(editData.startDate).format('MM-DD-YYYY'));
      console.log('Edit step 2');
      dispatch(
        AuthActions.editArticleRequest({
          id: editData?._id,
          data: formData,
        })
      );
    } else {
      dispatch(
        AuthActions.createArticleRequest({
          formData,
        })
      );
    }
    resetForm();
  };

  return (
    <Layout heading={intl.formatMessage({ id: 'add_article' })}>
      <S.Heading>
        <TranslationMessage id="heading.article" />
      </S.Heading>
      <S.FormContainer>
        <Formik validationSchema={validationSchema} initialValues={initialValues} onSubmit={onFormSubmit}>
          {({ handleSubmit, handleChange, values, errors }) => (
            <S.Form noValidate autoComplete="off" onSubmit={handleSubmit}>
              <S.head>Company Image:</S.head>
              <S.uploadContent onClick={() => imageUploader.current.click()}>
                <S.UploadContentImg ref={uploadArticleImg} alt="image" src={editData ? getImageUrl(editData?.image) : UploadImage} />
                <input hidden type="file" name="image" accept="image/*" onChange={handleArticleImgUpd} ref={imageUploader} />
              </S.uploadContent>
              <S.EditInputContainer>
                <S.head style={{ color: 'black' }}>Title:</S.head>
                <input
                  style={{ borderRadius: '8px', padding: '12px 12px', width: '70%', border: '1px solid grey' }}
                  type="text"
                  name="title"
                  value={values.title}
                  error={errors.title}
                  onChange={handleChange}
                  placeholder={intl.formatMessage({ id: 'ph.ArticleTitle' })}
                />
                <S.ErrorMessage>{errors.title}</S.ErrorMessage>
              </S.EditInputContainer>
              <S.EditInputContainer>
                <S.head style={{ color: 'black' }}>Written By:</S.head>
                <input
                  style={{ borderRadius: '8px', width: '70%', border: '1px solid grey', padding: '12px 12px' }}
                  type="text"
                  name="writtenBy"
                  value={values.writtenBy}
                  error={errors.writtenBy}
                  onChange={handleChange}
                  placeholder={intl.formatMessage({ id: 'ph.writtenBy' })}
                />
                <S.ErrorMessage>{errors.writtenBy}</S.ErrorMessage>
              </S.EditInputContainer>

              <S.EditInputContainer>
                <S.head style={{ color: '#000' }}>Select Date</S.head>
                <DatePicker
                  value={startDate ? startDate : 'Click to Select Date'}
                  // value={editData ? startDate : 'Click to Select Date'}
                  wrapperClassName="datePicker"
                  selected={startDate}
                  onChange={date => setStartDate(date)}
                />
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
                <button onClick={() => handleContentAdd()}>Content</button>
                {contentVal.map((i, ind) => {
                  return (
                    <div>
                      <S.uploadContent onClick={() => imageArtUploader.current.click()}>
                        <S.UploadContentImg ref={uploadArtImg} alt="image" src={editData ? getImageUrl(editData?.image) : UploadImage} />
                        <input
                          hidden
                          type="file"
                          name="image"
                          accept="image/*"
                          onChange={e => {
                            handleArtImgUpd(e, ind);
                          }}
                          ref={imageArtUploader}
                          multiple
                        />
                      </S.uploadContent>
                      <button onClick={() => handleContentdelete(i)}>Remove</button>
                    </div>
                  );
                })}
              </S.editInputContainer>

              {editData && (
                <S.EditInputContainer>
                  <S.Head style={{ color: '#000' }}>Status:</S.Head>
                  <div>
                    <S.CheckBoxesWrapper>
                      <S.CheckBoxes id="checkbox" type="checkbox" />
                      <S.CheckBoxesLabel htmlFor="checkbox" />
                    </S.CheckBoxesWrapper>
                  </div>
                </S.EditInputContainer>
              )}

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
