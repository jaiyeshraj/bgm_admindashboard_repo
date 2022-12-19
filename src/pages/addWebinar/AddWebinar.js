import React, { useState, useEffect } from 'react';
import { useIntl } from 'react-intl';
import * as S from './addWebinar.styles';
import DatePicker from 'react-datepicker';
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

//ROUTES
import { WEBINAR } from '../../routes/routes';

const AddWebinar = props => {
  const intl = useIntl();
  const dispatch = useDispatch();
  const history = useHistory();

  const editData = props?.location?.state;
  console.log(editData, 'webdata');

  const [status, setStatus] = useState(editData ? editData?.status : status);

  const [contentVal, setContentVal] = useState([]);

  const [val, setVal] = useState(editData ? editData?.speakers : []);
  const [descVal, setDescVal] = useState(editData ? editData?.description : []);
  const [txtVal, setTxtVal] = useState(editData ? editData?.description : []);
  // const [text, setText] = useState(editData.description.filter((txt, i) => txt.type === 'text') || []);
  // const [para, setPara] = useState(editData.description.filter((txt, i) => txt.type === 'paragraph') || []);

  console.log('val', val);
  const uploadedImage = React.useRef(null);
  const imageUploader = React.useRef(null);
  const [webUpImg, setWebUpImg] = useState([]);
  console.log(webUpImg, 'webUpImg');

  useEffect(() => {
    if (editData) {
      setStatus(editData?.status);
    }
  }, [editData]);

  const [startDate, setStartDate] = useState(editData ? moment(editData.startDate).format('MM-DD-YYYY') : '');
  const [endDate, setEndDate] = useState(editData ? moment(editData.endDate).format('MM-DD-YYYY') : '');

  const getOneWebinar = useSelector(state => state.auth.getOneWebinar);
  console.log('getOneWebinar', getOneWebinar);

  useEffect(() => {
    dispatch(AuthActions.getOneWebinarRequest());
  }, []);

  // useEffect(() => {
  //   const textType = editData.description.filter((txt, i) => txt.type === 'text');
  //   const paraType = editData.description.filter((txt, i) => txt.type === 'paragraph');
  //   setText(textType);
  //   console.log(para, 'edededeede');
  // }, []);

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

  // const handleParaAdd = () => {
  //   const paraDesc = [...descVal, []];
  //   setDescVal(paraDesc);
  // };

  // const handleTxtAdd = () => {
  //   const txtDesc = [txtVal];
  //   setTxtVal(txtDesc);
  // };

  const handleSpkChange = (onChangevalue, i) => {
    const inputdata = [...val];
    inputdata[i] = onChangevalue.target.value;
    setVal(inputdata);
  };

  // const handleTxtChange = (onChangevalue, i) => {
  //   const inputTxtdata = [txtVal];
  //   inputTxtdata[i] = onChangevalue.target.value;
  //   setTxtVal(inputTxtdata);
  // };

  // const handleParaChange = (onChangevalue, i) => {
  //   const inputParadata = [...descVal];
  //   inputParadata[i] = onChangevalue.target.value;
  //   setDescVal(inputParadata);
  // };

  // const handleParadelete = i => {
  //   const deleteParaVal = [...descVal];
  //   deleteParaVal.splice(i, 1);
  //   setDescVal(deleteParaVal);
  // };

  // const handleTxtdelete = i => {
  //   const deleteTxtVal = [txtVal];
  //   deleteTxtVal.splice(i, 1);
  //   setTxtVal(deleteTxtVal);
  // };

  const handledelete = i => {
    const deleteVal = [...contentVal];
    deleteVal.splice(i, 1);
    setContentVal(deleteVal);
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
      formData.append('status', status);
    }

    // {
    //   txtVal.forEach(txt => {
    //     formData.append(`description[0][type]`, 'text');
    //     formData.append(`description[0][content]`, txt);
    //   });
    // }

    // {
    //   descVal.forEach((para, i) => {
    //     formData.append(`description[${i + 1}][type]`, 'paragraph');
    //     formData.append(`description[${i + 1}][content]`, para);
    //   });
    // }

    val.forEach((data, key) => {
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
            redirect: () => {
              history.push({ pathname: WEBINAR });
              resetForm();
            },
          },
        })
      );
    }

    // if (editData) {
    //   dispatch(
    //     AuthActions.editWebinarRequest({
    //       id: editData?._id,
    //       data: formData,
    //     })
    //   );
    // } else {
    //   dispatch(
    //     AuthActions.createWebinarRequest({
    //       formData,
    //     })
    //   );
    //   resetForm();
    // }
    // history.push({ pathname: WEBINAR });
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
        <textarea type="text" onChange={e => handleContentChange(e, key)}>
          {value}
        </textarea>
        <button type="button" onClick={() => handleContentDelete(key)}>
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
      case defaultValue:
        return;
    }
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
                <S.head style={{ color: '#000' }}>Title:</S.head>
                <input
                  style={{ padding: '12px 12px', borderRadius: '8px', width: '70%', border: '1px solid grey' }}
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
                <S.head style={{ color: '#000' }}>Video Link:</S.head>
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
                <S.head style={{ color: '#000' }}>Select Start Date:</S.head>
                <DatePicker
                  wrapperClassName="date_picker full-width"
                  value={startDate ? startDate : 'Click to Select Date'}
                  onChange={date => setStartDate(moment(date).format('MM-DD-YYYY'))}
                />
                <S.DatePickerWrapperStyles />
              </S.EditInputContainer>

              <S.EditInputContainer>
                <S.head style={{ color: '#000' }}>Select End Date:</S.head>
                <DatePicker
                  wrapperClassName="date_picker full-width"
                  value={endDate ? endDate : 'Click to Select Date'}
                  onChange={date => setEndDate(moment(date).format('MM-DD-YYYY'))}
                />
                <S.DatePickerWrapperStyles />
              </S.EditInputContainer>

              <S.editInputContainers>
                <button
                  type="button"
                  style={{ padding: '8px', marginBottom: '8px', background: '#7ad97a', color: '#181616', borderRadius: '6px', border: 'none' }}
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
                  style={{ padding: '8px', marginBottom: '8px', background: '#7ad97a', color: '#181616', borderRadius: '6px', border: 'none' }}
                  onClick={() => handleContentAdd()}
                >
                  Text
                </button>
                <button
                  type="button"
                  style={{ padding: '8px', marginBottom: '8px', background: '#7ad97a', color: '#181616', borderRadius: '6px', border: 'none' }}
                  onClick={() => handleContentAdd('paragraph')}
                >
                  Paragraph
                </button>
              </S.editInputContainers>

              <S.editInputContainers>{contentVal.map((dataAppended, index) => parentSkeleton(dataAppended, index))}</S.editInputContainers>

              {/* <S.editInputContainers>
                <button
                  type="button"
                  style={{ padding: '8px', marginBottom: '8px', background: '#7ad97a', color: '#181616', borderRadius: '6px', border: 'none' }}
                  onClick={() => handleTxtAdd()}
                >
                  Add Title Text
                </button>
                {txtVal.map((txt, index) => {
                  return (
                    <div>
                      <input
                        value={txt}
                        type="text"
                        style={{
                          borderRadius: '8px',
                          width: '70%',
                          border: '1px solid grey',
                          padding: '12px 12px',
                          marginRight: '8px',
                          marginBottom: '8px',
                        }}
                        onChange={e => handleTxtChange(e, index)}
                      />
                      <button
                        style={{ padding: '6px', marginBottom: '8px', background: '#e52929', color: 'white', borderRadius: '6px', border: 'none' }}
                        onClick={() => handleTxtdelete(index)}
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
                  style={{ padding: '8px', marginBottom: '8px', background: '#7ad97a', color: '#181616', borderRadius: '6px', border: 'none' }}
                  onClick={() => handleParaAdd()}
                >
                  Add Description
                </button>
                {descVal.map((para, ind) => {
                  return (
                    <div>
                      <TextArea type="text" value={para} onChange={e => handleParaChange(e, ind)} />
                      <button
                        style={{ padding: '6px', marginTop: '8px', background: '#e52929', color: 'white', borderRadius: '6px', border: 'none' }}
                        onClick={() => handleParadelete(ind)}
                      >
                        Remove
                      </button>
                    </div>
                  );
                })}
              </S.editInputContainers> */}

              {editData && (
                <S.EditInputContainer>
                  <S.Head style={{ color: '#000' }}>Status</S.Head>
                  <div>
                    <S.CheckBoxWrapper>
                      <S.CheckBox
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
                      <S.CheckBoxLabel htmlFor="checkbox" />
                    </S.CheckBoxWrapper>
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

export default AddWebinar;
