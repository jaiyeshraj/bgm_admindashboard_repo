import React, { useState, useEffect } from 'react';
import { useIntl } from 'react-intl';
import * as S from './addDepartment.styles';
import { useDispatch, useSelector } from 'react-redux';
import { Grid } from '@material-ui/core';
import Multiselect from 'multiselect-react-dropdown';

//component
import Layout from 'components/layout/Layout';
import { Formik } from 'formik';
import * as Yup from 'yup';
import TranslationMessage from 'configs/translations/TranslationMessage';
import * as AuthActions from 'redux/auth/auth.actions';

const AddDepartment = props => {
  const intl = useIntl();
  const dispatch = useDispatch();

  const getOneDepartment = useSelector(state => state.auth.getOneDepartment);
  console.log('getOneDepartment', getOneDepartment);

  console.log(props?.location, 'propss');
  const editData = props?.location?.state;
  console.log('editData :', editData);

  useEffect(() => {
    dispatch(AuthActions.getOneDepartmentRequest());
  }, []);

  const initialValues = {
    name: editData ? editData?.name : '',
    departmentCode: editData ? editData?.departmentCode : '',
    companyId: editData ? editData?.companyId : '',
  };

  // const dropdowns = ['HCL ', 'samsung'];
  const allCompanyList = useSelector(state => state.auth.allCompanyList);
  console.log(allCompanyList, 'allCompanyList');
  const [selectCategory, setSelectCategory] = useState(editData ? [editData?.difficultyLevel] : 'Select');

  useEffect(() => {
    dispatch(AuthActions.listAllCompanyRequest());
  }, []);

  const validationSchema = Yup.object({
    name: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
    departmentCode: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
  });

  const onFormSubmit = (values, { resetForm }) => {
    console.log(values, '');
    const formData = new FormData();
    formData.append('name', values.name);
    formData.append('companyId', 'lkhdglpkdjsgkldfgkslzk');
    formData.append('departmentCode', values.departmentCode);
    console.log(values.name, values.companyId, 'values.departmentCode');
    console.log('error', 'errsss');
    if (editData) {
      console.log('Edit step 2');
      dispatch(
        AuthActions.editDepartmentRequest({
          id: editData?._id,
          data: formData,
        })
      );
    } else {
      dispatch(
        AuthActions.createDepartmentRequest({
          formData,
        })
      );
    }

    resetForm();
  };

  return (
    <Layout heading={intl.formatMessage({ id: 'Add_Department' })}>
      <S.Heading>
        <TranslationMessage id="heading.department" />
      </S.Heading>

      <S.FormContainer>
        <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={onFormSubmit}>
          {({ handleSubmit, handleChange, values, errors }) => (
            <S.Form noValidate autoComplete="off" onSubmit={handleSubmit}>
              <S.EditInputContainer>
                <input
                  style={{ borderRadius: '8px', border: '1px solid grey', width: '70%', padding: '12px 12px' }}
                  type="text"
                  name="name"
                  value={values.name}
                  error={errors.name}
                  onChange={handleChange}
                  placeholder={intl.formatMessage({ id: 'ph.DepartmentName' })}
                />
                <S.ErrorMessage>{errors.name}</S.ErrorMessage>
              </S.EditInputContainer>

              <S.EditInputContainer>
                <input
                  style={{ borderRadius: '8px', border: '1px solid grey', width: '70%', padding: '12px 12px' }}
                  type="text"
                  name="departmentCode"
                  value={values.departmentCode}
                  error={errors.departmentCode}
                  onChange={handleChange}
                  placeholder={intl.formatMessage({ id: 'ph.departmentCode' })}
                />
                <S.ErrorMessage>{errors.departmentCode}</S.ErrorMessage>
              </S.EditInputContainer>
              <S.DropInputContainer>
                <Grid item xs={4}>
                  <S.title>
                    <TranslationMessage id="drop_companyId" />
                  </S.title>
                  <Multiselect
                    options={allCompanyList}
                    singleSelect
                    isObject={false}
                    selectedValues={[selectCategory]}
                    onSelect={setSelectCategory}
                  />
                </Grid>
              </S.DropInputContainer>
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

export default AddDepartment;
