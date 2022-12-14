// import React, { useState, useEffect } from 'react';
// import { useIntl } from 'react-intl';
// import * as S from './accessCodes.styles';
// import { Grid } from '@material-ui/core';
// import { useDispatch, useSelector } from 'react-redux';

// //component
// import Layout from 'components/layout/Layout';
// import { Formik } from 'formik';
// import * as Yup from 'yup';
// import TranslationMessage from 'configs/translations/TranslationMessage';
// import * as AuthActions from 'redux/auth/auth.actions';

// const AccessCodes = () => {
//   const intl = useIntl();
//   const dispatch = useDispatch();

//   const [companyIds, setCompanyIds] = useState('');

//   const [departmentIds, setDepartmentIds] = useState('');

//   const allCompanyList = useSelector(state => state.auth.allCompanyList);

//   const allDepartmentList = useSelector(state => state.auth.allDepartmentList);

//   useEffect(() => {
//     dispatch(AuthActions.listAllCompanyRequest());
//   }, []);

//   useEffect(() => {
//     dispatch(AuthActions.listAllDepartmentRequest({ id: companyIds }));
//   }, [companyIds]);

//   const onFormSubmit = (values, { resetForm }) => {
//     const formData = new FormData();
//     formData.append('length', values.length);
//     formData.append('compId', companyIds);
//     formData.append('deptId', departmentIds);
//     console.log('error', 'errsss');

//     dispatch(
//       AuthActions.createAccessRequest({
//         formData,
//       })
//     );

//     resetForm();
//   };

//   const initialValues = {
//     length: '',
//     compId: '',
//     deptId: '',
//   };

//   const validationSchema = Yup.object({
//     length: Yup.string().required(intl.formatMessage({ id: 'required_msg' })),
//   });

//   return (
//     <Layout heading={intl.formatMessage({ id: 'accesscodes' })}>
//       <S.Heading>
//         <TranslationMessage id="heading.access" />
//       </S.Heading>

//       <S.FormContainer>
//         <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={onFormSubmit}>
//           {({ handleSubmit, handleChange, values, errors }) => (
//             <S.Form noValidate autoComplete="off" onSubmit={handleSubmit}>
//               <S.dropInputContainer>
//                 <Grid item xs={4}>
//                   <S.Title>
//                     <TranslationMessage id="drop_companyName" />
//                   </S.Title>

//                   <select
//                     name="compId"
//                     id="compId"
//                     onChange={e => {
//                       console.log(e.target.value);
//                       setCompanyIds(e.target.value);
//                     }}
//                     style={{ padding: '8px', borderRadius: '6px', width: '50%' }}
//                   >
//                     {allCompanyList?.map(opt => (
//                       <option value={opt?._id}>{opt?.name}</option>
//                     ))}
//                   </select>
//                 </Grid>
//               </S.dropInputContainer>
//               <S.dropInputContainer>
//                 <Grid item xs={4}>
//                   <S.Title>
//                     <TranslationMessage id="drop_deptId" />
//                   </S.Title>
//                   <select
//                     name="deptId"
//                     id="deptId"
//                     onChange={e => {
//                       console.log(e.target.value);
//                       setDepartmentIds(e.target.value);
//                     }}
//                     style={{ padding: '8px', borderRadius: '6px', width: '50%' }}
//                   >
//                     <option value="">Select company</option>
//                     {allDepartmentList?.map(opt => (
//                       <option value={opt?._id}>{opt?.name}</option>
//                     ))}
//                   </select>
//                 </Grid>
//               </S.dropInputContainer>
//               <S.EditInputContainer>
//                 <S.Title>
//                   <TranslationMessage id="code_required" />
//                 </S.Title>
//                 <input
//                   style={{ borderRadius: '8px', border: '1px solid grey', width: '30%', padding: '12px 12px' }}
//                   type="number"
//                   name="length"
//                   value={values.length}
//                   error={errors.length}
//                   onChange={handleChange}
//                   placeholder={intl.formatMessage({ id: 'ph.Accesscode' })}
//                 />
//                 <S.ErrorMessage>{errors.length}</S.ErrorMessage>
//               </S.EditInputContainer>
//               <S.ButtonDiv>
//                 <S.Button type="submit">
//                   <TranslationMessage id="button.save" />
//                 </S.Button>
//                 <S.Button type="submit">
//                   <TranslationMessage id="button.edit" />
//                 </S.Button>
//               </S.ButtonDiv>
//             </S.Form>
//           )}
//         </Formik>
//       </S.FormContainer>
//     </Layout>
//   );
// };

// export default AccessCodes;

import React, { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import * as S from './accessCodes.styles';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import CustomModal from 'components/modal/Modal';
import Pagination from '@material-ui/lab/Pagination';
import { getImageUrl } from '../../configs/utils';

//component
import Layout from 'components/layout/Layout';
import * as AuthActions from 'redux/auth/auth.actions';
import { AiOutlineEdit } from 'react-icons/ai';
import { MdVerified, MdCancel } from 'react-icons/md';

//ROUTES
import { ADD_ACCESS_CODE } from '../../routes/routes';

const AccessCodes = () => {
  const intl = useIntl();
  const history = useHistory();
  const dispatch = useDispatch();
  const [page, setPage] = useState(1);
  const limit = 10;

  const totalCompanyCount = useSelector(state => state.auth.getCompanyList);
  const totalPages_pre = totalCompanyCount / limit;
  const totalPages = totalCompanyCount % limit === 0 ? totalPages_pre : Math.trunc(totalPages_pre) + 1;

  const getCompanyList = useSelector(state => state.auth.getCompanyList);
  console.log('getCompanyList', getCompanyList);
  const names = ['Company Name', 'Company Logo', 'Company Code', 'Color Code', 'Status', 'Actions'];

  const handleChange = e => {
    console.log(e.target.value, 'eeee');
    dispatch(AuthActions.listCompanyRequest({ skip: page, limit: limit, keyword: e.target.value }));
  };

  const [show, setShow] = useState(false);

  const handleCancel = () => setShow(false);
  const [companyId, setCompanyId] = useState('');

  const changePage = (_selected, value) => {
    console.log('changePage', value);
    setPage(Number(value));
  };

  const deleteItem = val => {
    setCompanyId(val);
    setShow(true);
  };

  const handleDelete = () => {
    const functionStateUpdate = () => {
      dispatch(AuthActions.listCompanyRequest());
    };

    dispatch(
      AuthActions.deleteCompanyRequest({
        data: {
          id: companyId,
        },
        functionStateUpdate,
      })
    );
    setShow(false);
  };

  const editCompany = editData => {
    history.push({ pathname: ADD_COMPANY, state: editData });
  };

  useEffect(() => {
    dispatch(AuthActions.listCompanyRequest({ skip: page, limit: limit, keyword: '' }));
  }, [page]);

  return (
    <Layout heading={intl.formatMessage({ id: 'company' })}>
      {/* <CustomModal
        confirmBtn
        show={show}
        handleOk={handleDelete}
        handleCancel={handleCancel}
        heading={intl.formatMessage({ id: 'delete_warning' })}
      /> */}

      <S.buttonContainer>
        <input
          type="text"
          placeholder="Search"
          style={{ marginTop: '14px', padding: '6px', borderRadius: '6px', border: '1px solid black', width: '20%' }}
          onChange={e => handleChange(e)}
        />
        <S.button onClick={() => history.push(ADD_ACCESS_CODE)}>Add Access Code</S.button>
      </S.buttonContainer>
      <S.table className="table">
        <thead className="table-th">
          <S.tr>
            {names.map(x => (
              <S.th>{x}</S.th>
            ))}
          </S.tr>
        </thead>

        <tbody className="table-body">
          {getCompanyList?.map(x => (
            <S.tr>
              <S.td>{x.name}</S.td>
              <img style={{ width: '100px', padding: '20px' }} src={getImageUrl(x?.logo)} alt="companylogo-img" />
              {console.log('data', x)}
              <S.td>{x.companyCode}</S.td>
              <S.td>{x.colorCode}</S.td>
              <S.td>
                {x.status ? (
                  <>
                    <MdVerified />
                  </>
                ) : (
                  <>
                    <MdCancel />
                  </>
                )}
              </S.td>
              <S.td>
                <S.ActionDiv>
                  <AiOutlineEdit style={{ marginRight: '16px' }} size={18} color={'#2196f3'} />
                </S.ActionDiv>
              </S.td>
            </S.tr>
          ))}
        </tbody>
      </S.table>
      <S.Pagination>
        <Pagination count={totalPages ? totalPages : 10} page={page} onChange={changePage} variant="outlined" shape="rounded" />
      </S.Pagination>
    </Layout>
  );
};

export default AccessCodes;
