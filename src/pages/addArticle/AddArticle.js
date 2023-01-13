import React, { useState, useEffect, createRef } from 'react';
import { useIntl } from 'react-intl';
import * as S from './addArticle.styles';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import { useDispatch, useSelector } from 'react-redux';
import { getImageUrl } from '../../configs/utils';
import { useHistory } from 'react-router-dom';
import TextArea from 'components/formComponents/textArea/TextArea';

//component
import Layout from 'components/layout/Layout';
import { Formik } from 'formik';
import * as Yup from 'yup';
import TranslationMessage from 'configs/translations/TranslationMessage';
import * as AuthActions from 'redux/auth/auth.actions';
import UploadImage from 'assets/images/uploadImg.svg';
import moment from 'moment';

//Modal
import LoaderModal from 'components/loaderModal/LoaderModal';
import Loader from 'components/loader/Loader';

//ROUTES
import { ARTICLE } from '../../routes/routes';

const AddArticle = props => {
  const intl = useIntl();
  const dispatch = useDispatch();
  const history = useHistory();

  const loading = useSelector(state => state.auth.loading);

  const editData = props?.location?.state;
  const [status, setStatus] = useState(true);
  const [parentImage, setParentImage] = useState(UploadImage);
  const [deletedImages, setDeletedImages] = useState([]);

  const [val, setVal] = useState([]);

  const [startDate, setStartDate] = useState('');
  const [imageUploadType, setImageUploadType] = useState('');

  const getOneArticle = useSelector(state => state.auth.getOneArticle);
  console.log('getOneArticle', getOneArticle);

  const uploadListFile = useSelector(state => state.auth.uploadListFile);
  console.log('uploadListFile', uploadListFile);

  useEffect(() => {
    dispatch(AuthActions.getOneArticleRequest());
  }, []);

  useEffect(() => {
    if (uploadListFile.data && uploadListFile.data.path) {
      if (imageUploadType === 'parent') {
        setParentImage(uploadListFile.data.path);
      } else {
        let valData = [...val];
        valData[imageUploadType].content = uploadListFile.data.path;
        setVal(valData);
      }
    }
  }, [uploadListFile]);

  useEffect(() => {
    console.log(editData, 'ediy777');
    if (editData) {
      setStatus(editData?.status);
      setVal(editData?.description);
      setStartDate(moment(editData.date).format('MM-DD-YYYY'));
      setParentImage(editData?.image);
    }
  }, [editData]);

  const handleAdd = (type = 'text') => {
    const abc = [...val];
    abc.push({ type, content: '' });
    setVal(abc);
  };

  const handleTxtChange = (onChangevalue, i) => {
    const inputdata = [...val];
    inputdata[i].content = onChangevalue.target.value;
    setVal(inputdata);
  };

  const handledelete = i => {
    const deleteVal = [...val];
    if (deleteVal[i].type === 'image') {
      let imageToDelete = [...deletedImages];
      imageToDelete.push(deleteVal[i].content);
      setDeletedImages(imageToDelete);
    }
    deleteVal.splice(i, 1);
    setVal(deleteVal);
  };

  const uploadArticleImg = React.useRef(null);
  const imageUploader = React.useRef(null);

  const [uploadImg, setUploadImg] = useState([]);
  console.log(uploadImg, 'uploadImg');

  const [upArticleImg, setUpArticleImg] = useState([]);
  console.log(upArticleImg, 'upArticleImg');

  const imageArtUploader = React.useRef([]);
  const uploadArtImg = React.useRef([]);

  const multiRef = () => {
    imageArtUploader.current = Array(val.length)
      .fill()
      .map((_, i) => imageArtUploader.current[i] || createRef());

    uploadArtImg.current = Array(val.length)
      .fill()
      .map((_, i) => uploadArtImg.current[i] || createRef());
  };
  React.useEffect(() => {
    // add or remove refs
    multiRef();

    console.log(val, 'data');
  }, [val]);

  const handleArtImgUpd = (e, key) => {
    let files = e.target.files;
    const file = e.target.files[0];

    if (file) {
      const reader = new FileReader();
      const { current } = uploadArtImg.current[key];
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
    setImageUploadType(`${key}`);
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
    setImageUploadType('parent');
    dispatch(AuthActions.UpArticleRequest({ formData }));
  };

  const initialValues = {
    title: editData ? editData?.title : '',
    writtenBy: editData ? editData?.writtenBy : '',
  };

  const validationSchema = Yup.object({
    title: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
    writtenBy: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
    image: editData || uploadListFile?.data?.path ? null : Yup.mixed().required('Image Required'),
    date: editData || startDate ? null : Yup.mixed().required('Date Required'),
  });

  const onFormSubmit = (values, { resetForm }) => {
    const formData = new FormData();
    formData.append('image', parentImage);
    formData.append('title', values.title);
    formData.append('writtenBy', values.writtenBy);
    formData.append('date', startDate);
    if (editData) {
      formData.append('status', status);
    }

    val.forEach((data, key) => {
      formData.append(`description[${key}][type]`, data.type);
      formData.append(`description[${key}][content]`, data.content);
    });
    deletedImages.forEach((data, key) => {
      formData.append(`deletedImages[${key}]`, data);
    });

    if (editData) {
      console.log('Edit step 2');
      dispatch(
        AuthActions.editArticleRequest({
          dataToSave: {
            id: editData?._id,
            data: formData,
          },
          nextFunc: () => {
            history.push({ pathname: ARTICLE });
          },
        })
      );
    } else {
      dispatch(
        AuthActions.createArticleRequest({
          dataToSave: {
            formData,
          },
          redirect: () => {
            history.push({ pathname: ARTICLE });
            resetForm();
          },
        })
      );
    }
  };

  const imageSkeleton = (key, value) => {
    multiRef();
    return (
      <div>
        <S.uploadContent onClick={() => imageArtUploader.current[key].current.click()}>
          <S.UploadContentImg
            ref={uploadArtImg.current[key]}
            alt="image"
            src={value ? getImageUrl(value) : UploadImage}
            style={{
              height: editData || upArticleImg.length > 0 ? '100%' : '50px',
              width: editData || upArticleImg.length > 0 ? '100%' : '50px',
            }}
          />
          <input
            hidden
            type="file"
            name="image"
            accept="image/*"
            onChange={e => {
              handleArtImgUpd(e, key);
            }}
            ref={imageArtUploader.current[key]}
          />
          {console.log('imageArtUploader', imageArtUploader)}
        </S.uploadContent>
        <button
          type="button"
          style={{ padding: '6px', margin: '8px 0px', background: '#e52929', color: 'white', borderRadius: '6px', border: 'none' }}
          onClick={() => handledelete(key)}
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
          onChange={e => handleTxtChange(e, key)}
        />
        <button
          type="button"
          style={{ padding: '6px', margin: '8px 0px', background: '#e52929', color: 'white', borderRadius: '6px', border: 'none' }}
          onClick={() => handledelete(key)}
        >
          Remove
        </button>
      </div>
    );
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
          onChange={e => handleTxtChange(e, key)}
        ></input>
        <button
          type="button"
          style={{ padding: '6px', marginBottom: '8px', background: '#e52929', color: 'white', borderRadius: '6px', border: 'none' }}
          onClick={() => handledelete(key)}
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
      case 'image':
        return imageSkeleton(index, dataAppended.content);
      case 'paragraph':
        return paragraphSkeleton(index, dataAppended.content);
      default:
        return;
    }
  };

  return (
    <Layout heading={intl.formatMessage({ id: 'add_article' })}>
      <S.FormContainer>
        <Formik validationSchema={validationSchema} initialValues={initialValues} onSubmit={onFormSubmit}>
          {({ handleSubmit, handleChange, values, errors }) => (
            <S.Form noValidate autoComplete="off" onSubmit={handleSubmit}>
              <S.head>Title Image:</S.head>
              <S.uploadContent onClick={() => imageUploader.current.click()}>
                <S.UploadContentImg
                  ref={uploadArticleImg}
                  alt="image"
                  src={editData ? getImageUrl(parentImage) : UploadImage}
                  style={{
                    height: editData || uploadImg.length > 0 ? '100%' : '50px',
                    width: editData || uploadImg.length > 0 ? '100%' : '50px',
                  }}
                />
                <input hidden type="file" name="image" accept="image/*" onChange={handleArticleImgUpd} ref={imageUploader} />
              </S.uploadContent>
              {editData || uploadListFile?.data?.path ? '' : <S.ErrorMessage>{errors.image}</S.ErrorMessage>}

              <S.EditInputContainer>
                <S.head style={{ color: 'black' }}>Title:</S.head>
                <input
                  style={{ borderRadius: '8px', width: '70%', padding: '12px 12px', border: '1px solid grey', fontSize: '16px' }}
                  type="text"
                  name="title"
                  error={errors.title}
                  value={values.title}
                  onChange={handleChange}
                  placeholder={intl.formatMessage({ id: 'ph.ArticleTitle' })}
                />
                <S.ErrorMessage>{errors.title}</S.ErrorMessage>
              </S.EditInputContainer>
              <S.EditInputContainer>
                <S.head style={{ color: 'black' }}>Written By:</S.head>
                <input
                  style={{ borderRadius: '8px', width: '70%', border: '1px solid grey', padding: '12px 12px', fontSize: '16px' }}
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
                <S.head style={{ color: '#000' }}>Select Date:</S.head>
                <DatePicker
                  wrapperClassName="date_picker full-width"
                  value={startDate ? startDate : 'Click to Select Date'}
                  minDate={moment().toDate()}
                  onChange={date => setStartDate(moment(date).format('MM-DD-YYYY'))}
                />
                <S.DatePickerWrapperStyles />
                {editData || startDate ? '' : <S.ErrorMessage>{errors.date}</S.ErrorMessage>}
              </S.EditInputContainer>

              <S.editInputContainer>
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
                  onClick={() => handleAdd()}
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
                    marginRight: '16px',
                    fontSize: '16px',
                  }}
                  onClick={() => handleAdd('paragraph')}
                >
                  Add Paragraph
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
                  onClick={() => handleAdd('image')}
                >
                  Add Image
                </button>
              </S.editInputContainer>

              <S.editInputContainer>{val.map((dataAppended, index) => parentSkeleton(dataAppended, index))}</S.editInputContainer>

              {editData && (
                <S.EditInputContainer>
                  <S.Head style={{ color: '#000' }}>Status:</S.Head>
                  <div>
                    <S.CheckBoxesWrapper>
                      <S.CheckBoxes
                        id="checkbox"
                        checked={status}
                        type="checkbox"
                        onChange={e => {
                          console.log(e.target.checked, 'cccc');
                          if (e.target.checked === true) {
                            setStatus(true);
                          } else {
                            setStatus(false);
                          }
                        }}
                      />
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
      <LoaderModal show={loading} closeModal={loading === false}>
        <Loader loading={loading} />
      </LoaderModal>
    </Layout>
  );
};

export default AddArticle;
