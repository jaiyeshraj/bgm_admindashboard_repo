import React, { useState, useEffect } from 'react';
import { useIntl } from 'react-intl';
import * as S from './activeCodes.styles';
import { useDispatch, useSelector } from 'react-redux';
import Pagination from '@material-ui/lab/Pagination';
import { Grid } from '@material-ui/core';

//component
import Layout from 'components/layout/Layout';
import * as AuthActions from 'redux/auth/auth.actions';
import { MdVerified, MdCancel } from 'react-icons/md';
import TranslationMessage from 'configs/translations/TranslationMessage';

const ActiveCodes = () => {
  const intl = useIntl();

  const dispatch = useDispatch();
  const [page, setPage] = useState(1);
  const limit = 10;

  const allCompanyList = useSelector(state => state.auth.allCompanyList);
  console.log(allCompanyList, 'allCompanyList');
  const [companyIds, setCompanyIds] = useState('');

  useEffect(() => {
    dispatch(AuthActions.listAllCompanyRequest());
  }, []);

  const allDepartmentList = useSelector(state => state.auth.allDepartmentList);
  const [departmentIds, setDepartmentIds] = useState('');

  useEffect(() => {
    dispatch(AuthActions.listAllDepartmentRequest({ id: companyIds }));
  }, [companyIds]);

  const activeCodeList = useSelector(state => state.auth.activeCodeList);

  const totalCodesCount = useSelector(state => state.auth.activeCodeList);
  const totalPages_pre = totalCodesCount?.totalCount / limit;
  const totalPages = totalCodesCount?.totalCount % limit === 0 ? totalPages_pre : Math.trunc(totalPages_pre) + 1;

  useEffect(() => {
    dispatch(AuthActions.activeCodeRequest({ skip: page, limit: limit, companyId: companyIds, departmentId: departmentIds }));
  }, [page]);

  useEffect(() => {
    if (departmentIds) {
      dispatch(AuthActions.activeCodeRequest({ skip: 1, limit: limit, companyId: companyIds, departmentId: departmentIds }));
      setPage(1);
    }
  }, [companyIds, departmentIds]);

  const changePage = (_selected, value) => {
    setPage(value);
  };

  const names = ['Company', 'FirstName', 'LastName', 'Department', 'Access Code', 'LoggedIn', 'Verified'];

  return (
    <Layout heading={intl.formatMessage({ id: 'active_codes' })}>
      <S.buttonContainer>
        <Grid item xs={4}>
          <S.title>
            <TranslationMessage id="drop_companyName" />
          </S.title>
          <select
            name="companyId"
            value={companyIds}
            style={{ borderRadius: '6px', padding: '8px', fontSize: '16px' }}
            onChange={e => {
              setCompanyIds(e.target.value);
            }}
          >
            <option value="">Select Department</option>
            {allCompanyList?.map(opt => (
              <option selected={opt?._id === companyIds} value={opt?._id}>
                {opt?.name}
              </option>
            ))}
          </select>
        </Grid>
        <Grid item xs={4}>
          <S.title>
            <TranslationMessage id="drop_deptId" />
          </S.title>
          <select
            name="deptId"
            id="deptId"
            onChange={e => {
              console.log(e.target.value);
              setDepartmentIds(e.target.value);
            }}
            style={{ padding: '8px', fontSize: '16px', borderRadius: '6px', width: '70%' }}
          >
            <option value="">Select Department</option>
            {allDepartmentList?.map(opt => (
              <option selected={opt?.name === departmentIds || opt?._id === departmentIds} value={opt?._id}>
                {opt?.name}
              </option>
            ))}
          </select>
        </Grid>
      </S.buttonContainer>

      <S.table className="table">
        <thead className="table-th">
          <S.tr>
            {names.map(code => (
              <S.th>{code}</S.th>
            ))}
          </S.tr>
        </thead>
        {console.log(activeCodeList.data, 'activeCodeList')}
        {activeCodeList?.data?.map(code => (
          <S.tr>
            <S.td>{code.company}</S.td>
            <S.td>{code.firstName}</S.td>
            <S.td>{code.lastName}</S.td>
            <S.td>{code.department}</S.td>
            <S.td>{code.accessCode}</S.td>
            <S.td>
              {code.loggedIn ? (
                <>
                  <MdVerified style={{ color: 'green' }} />
                </>
              ) : (
                <>
                  <MdCancel style={{ color: 'red' }} />
                </>
              )}
            </S.td>
            <S.td>
              {code.verified ? (
                <>
                  <MdVerified style={{ color: 'green' }} />
                </>
              ) : (
                <>
                  <MdCancel style={{ color: 'red' }} />
                </>
              )}
            </S.td>
          </S.tr>
        ))}
        <tbody className="table-body"></tbody>
      </S.table>
      <S.Pagination>
        <Pagination count={totalPages ? totalPages : 3} onChange={changePage} page={page} variant="outlined" shape="rounded" />
      </S.Pagination>
    </Layout>
  );
};

export default ActiveCodes;
