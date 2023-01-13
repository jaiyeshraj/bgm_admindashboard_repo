import React, { useState, useEffect } from 'react';
import { useIntl } from 'react-intl';
import * as S from './addCompany.styles';
import { useDispatch, useSelector } from 'react-redux';
import { SketchPicker } from 'react-color';
import { getImageUrl } from '../../configs/utils';
import { useHistory } from 'react-router-dom';

//component
import Layout from 'components/layout/Layout';
import { Formik } from 'formik';
import * as Yup from 'yup';
import TranslationMessage from 'configs/translations/TranslationMessage';
import * as AuthActions from 'redux/auth/auth.actions';
import UploadImage from 'assets/images/uploadImg.svg';

//Modal
import LoaderModal from 'components/loaderModal/LoaderModal';
import Loader from 'components/loader/Loader';

//ROUTES
import { COMPANY } from '../../routes/routes';

const AddCompany = props => {
  const intl = useIntl();
  const history = useHistory();
  const dispatch = useDispatch();
  const editData = props?.location?.state;
  console.log('editData :', editData);

  const loading = useSelector(state => state.auth.loading);

  const [status, setStatus] = useState(editData ? editData?.status : status);

  const getOneCompany = useSelector(state => state.auth.getOneCompany);
  console.log('getOneCompany', getOneCompany);

  const uploadCompImg = useSelector(state => state.auth.uploadCompImg);
  console.log('uploadCompImg', uploadCompImg?.data?.logoPath);

  const [imgUpload, setImgUpload] = useState(editData ? editData.logo : []);
  console.log(imgUpload, 'imgUpload');
  console.log(props?.location, 'propss');

  useEffect(() => {
    dispatch(AuthActions.getOneCompanyRequest());
  }, []);

  useEffect(() => {
    if (editData) {
      setStatus(editData?.status);
      setImgUpload(editData?.logo);
    }
  }, [editData]);

  const [background, setBackground] = useState(editData ? editData?.colorCode : '');
  console.log(background, 'hexxxx');

  const uploadedImage = React.useRef(null);
  const imageUploader = React.useRef(null);

  const [uploadImg, setUploadImg] = useState([]);

  const [showColor, setShowColor] = useState(false);
  const handleChangeComplete = color => {
    console.log(color, 'hexxxx');
    setBackground(color.hex);
  };

  const handleImageUpload = e => {
    console.log(e, 'hexxxx');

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
      setUploadImg(file);
    }
    const formData = new FormData();
    formData.append('file', files[0]);
    setUploadImg(files);
    dispatch(AuthActions.uploadCompImgRequest({ formData }));
  };

  const initialValues = {
    name: editData ? editData?.name : '',
    companyCode: editData ? editData?.companyCode : '',
    logo: '',
  };

  const validationSchema = Yup.object({
    name: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
    companyCode: Yup.string()
      .required(intl.formatMessage({ id: 'required_msg' }))
      .max(3, intl.formatMessage({ id: 'max_code' })),
    logo: editData || uploadCompImg?.data?.logoPath ? null : Yup.mixed().required('Logo Required'),
    colorCode: editData || background ? null : Yup.mixed().required('Color Code Required'),
  });

  const onFormSubmit = (values, { resetForm }) => {
    console.log(values, uploadImg, background, 'value1111');
    const formData = new FormData();
    formData.append('name', values.name);
    formData.append('companyCode', values.companyCode);

    if (uploadCompImg?.data?.logoPath) {
      formData.append('logo', uploadCompImg?.data?.logoPath);
    } else {
      if (editData) {
        formData.append('logo', imgUpload);
      }
    }
    formData.append('colorCode', background);
    if (editData) {
      formData.append('status', status);
    }

    console.log(editData, 'Edit step 1');
    if (editData) {
      console.log('Edit step 2');

      dispatch(
        AuthActions.editCompanyRequest({
          dataToSave: {
            id: editData?._id,
            data: formData,
          },
          nextFunc: () => {
            history.push({ pathname: COMPANY });
          },
        })
      );
    } else {
      dispatch(
        AuthActions.createCompanyRequest({
          dataToSave: {
            formData,
          },
          redirect: () => {
            history.push({ pathname: COMPANY });
            resetForm();
          },
        })
      );
    }
  };

  return (
    <Layout heading={intl.formatMessage({ id: 'Add_company' })}>
      <S.FormContainer>
        <Formik validationSchema={validationSchema} initialValues={initialValues} onSubmit={onFormSubmit} enableReinitialize>
          {({ handleSubmit, handleChange, errors, values }) => (
            <S.Form noValidate autoComplete="off" onSubmit={handleSubmit}>
              <S.EditInputContainer>
                <S.Head>Company Name:</S.Head>
                <input
                  style={{ borderRadius: '8px', border: '1px solid grey', width: '70%', padding: '12px 12px', fontSize: '16px' }}
                  type="text"
                  name="name"
                  value={values.name}
                  onChange={handleChange}
                  error={errors.name}
                  placeholder={intl.formatMessage({ id: 'ph.company' })}
                />
                <S.ErrorMessage>{errors.name}</S.ErrorMessage>
              </S.EditInputContainer>
              <S.EditInputContainer>
                <S.Head>Company Code:</S.Head>
                <input
                  style={{ borderRadius: '8px', width: '70%', border: '1px solid grey', padding: '12px 12px', fontSize: '16px' }}
                  type="text"
                  name="companyCode"
                  error={errors.companyCode}
                  value={values.companyCode}
                  onChange={handleChange}
                  placeholder={intl.formatMessage({ id: 'ph.code' })}
                  max="3"
                />
                <S.ErrorMessage>{errors.companyCode}</S.ErrorMessage>
              </S.EditInputContainer>
              <S.Head>Company Logo:</S.Head>
              <S.UploadContent onClick={() => imageUploader.current.click()} style={{ width: !editData && '200px', padding: '1px' }}>
                <S.UploadContentImg
                  ref={uploadedImage}
                  alt="image"
                  src={editData ? getImageUrl(editData?.logo) : UploadImage}
                  style={{ height: editData || uploadImg.length > 0 ? '100%' : '50px', width: editData || uploadImg.length > 0 ? '100%' : '50px' }}
                />
                <input hidden type="file" name="image" accept="image/*" onChange={handleImageUpload} ref={imageUploader} />
              </S.UploadContent>
              {editData || uploadCompImg?.data?.logoPath ? '' : <S.ErrorMessage>{errors.logo}</S.ErrorMessage>}

              <S.EditInputContainer>
                <S.Head style={{ color: '#000' }}>Choose Color Code:</S.Head>
                <input
                  style={{
                    borderRadius: '8px',
                    border: '1px solid grey',
                    width: '20%',
                    padding: '12px 12px',
                    marginBottom: '12px',
                    fontSize: '16px',
                  }}
                  type="text"
                  name="colorCode"
                  value={background}
                  placeholder={intl.formatMessage({ id: 'ph.colorCode' })}
                  disabled
                />
                <button
                  type="button"
                  style={{ marginLeft: '12px', padding: '8px', border: 'none', borderRadius: '6px', color: 'white', background: '#e50909' }}
                  onClick={() => setShowColor(!showColor)}
                >
                  {showColor ? 'Close Color' : 'Select Color'}
                </button>

                {showColor && <SketchPicker color={background} onChangeComplete={handleChangeComplete} />}
                {editData || background ? '' : <S.ErrorMessage>{errors.colorCode}</S.ErrorMessage>}
                {editData && (
                  <S.EditInputContainer>
                    <S.Head style={{ color: '#000' }}>Status:</S.Head>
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
              </S.EditInputContainer>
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

export default AddCompany;
