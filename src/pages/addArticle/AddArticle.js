import React, { useState } from 'react';
import { useIntl } from 'react-intl';
import * as S from './addArticle.styles';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';

//component
import Layout from 'components/layout/Layout';
import { Formik, setNestedObjectValues } from 'formik';
import * as Yup from 'yup';
import TranslationMessage from 'configs/translations/TranslationMessage';

const AddArticle = () => {
  const intl = useIntl();

  const [val, setVal] = useState([]);
  const [contentVal, setContentVal] = useState([]);

  const handleAdd = () => {
    const abc = [...val, []];
    setVal(abc);
  };

  const handleContentAdd = () => {
    const content = [...contentVal, []];
    setContentVal(content);
  };

  // const handleContentChange = (onChangevalue, i) => {
  //   const contentdata = [...contentVal];
  //   contentdata[i] = onChangevalue.target.value;
  //   setVal(contentdata);
  // };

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

  const uploadedImage = React.useRef(null);
  const imageUploader = React.useRef(null);

  const [uploadImg, setUploadImg] = useState([]);

  const [startDate, setStartDate] = useState(new Date());

  const handleImageUpload = e => {
    const [file] = e.target.files;

    if (file) {
      const reader = new FileReader();
      const { current } = uploadedImage;
      current.file = file;
      reader.onload = event => {
        current.src = event.target.result;
      };
      reader.readAsDataURL(file);
      setUploadImg(...uploadImg, file);
    }
  };

  const initialValues = {
    name: '',
    companyCode: '',
  };

  const validationSchema = Yup.object({
    name: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
    companyCode: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
  });

  const onFormSubmit = () => {};

  return (
    <Layout heading={intl.formatMessage({ id: 'add_article' })}>
      <S.Heading>
        <TranslationMessage id="heading.article" />
      </S.Heading>
      <S.FormContainer>
        <Formik validationSchema={validationSchema} initialValues={initialValues} onSubmit={onFormSubmit}>
          {({ handleSubmit, handleChange, values, errors }) => (
            <S.Form noValidate autoComplete="off" onSubmit={handleSubmit}>
              <S.EditInputContainer>
                <input
                  style={{ borderRadius: '8px', padding: '12px 12px', width: '70%', border: '1px solid grey' }}
                  type="text"
                  name="name"
                  value={values.name}
                  error={errors.name}
                  onChange={handleChange}
                  placeholder={intl.formatMessage({ id: 'ph.company' })}
                />
                <S.ErrorMessage>{errors.name}</S.ErrorMessage>
              </S.EditInputContainer>
              <S.EditInputContainer>
                <input
                  style={{ borderRadius: '8px', width: '70%', border: '1px solid grey', padding: '12px 12px' }}
                  type="text"
                  name="companyCode"
                  value={values.companyCode}
                  error={errors.companyCode}
                  onChange={handleChange}
                  placeholder={intl.formatMessage({ id: 'ph.code' })}
                />
                <S.ErrorMessage>{errors.companyCode}</S.ErrorMessage>
              </S.EditInputContainer>
              <S.head>Company Logo</S.head>
              <S.uploadContent onClick={() => imageUploader.current.click()}>
                <S.UploadContentImg ref={uploadedImage} alt="image" src={uploadImg} />
                <input hidden type="file" name="image" accept="image/*" onChange={handleImageUpload} ref={imageUploader} />
              </S.uploadContent>
              <S.EditInputContainer>
                <S.head style={{ color: '#000' }}>Select Date</S.head>
                <DatePicker selected={startDate} onChange={date => setStartDate(date)} />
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
                {contentVal.map((data, i) => {
                  return (
                    <div>
                      <S.uploadContent onClick={() => imageUploader.current.click()}>
                        <S.UploadContentImg ref={uploadedImage} alt="image" src={uploadImg} />
                        <input
                          hidden
                          type="file"
                          name="image"
                          value={data}
                          accept="image/*"
                          onChange={handleImageUpload}
                          // onChange={e => handleContentChange(e, i)}
                          ref={imageUploader}
                        />
                      </S.uploadContent>
                      <button onClick={() => handleContentdelete(i)}>Remove</button>
                    </div>
                  );
                })}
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

export default AddArticle;
