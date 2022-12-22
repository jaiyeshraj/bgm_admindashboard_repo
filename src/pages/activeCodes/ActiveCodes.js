import React, { useState, useEffect } from 'react';
import { useIntl } from 'react-intl';
import * as S from './activeCodes.styles';
import { useDispatch, useSelector } from 'react-redux';
import Pagination from '@material-ui/lab/Pagination';

//component
import Layout from 'components/layout/Layout';
import * as AuthActions from 'redux/auth/auth.actions';
import { MdVerified, MdCancel } from 'react-icons/md';

const ActiveCodes = () => {
  const intl = useIntl();

  const dispatch = useDispatch();
  const [page, setPage] = useState(1);
  const limit = 10;

  const activeCodeList = useSelector(state => state.auth.activeCodeList);

  const totalCodesCount = useSelector(state => state.auth.activeCodeList);
  const totalPages_pre = totalCodesCount?.totalCount / limit;
  const totalPages = totalCodesCount?.totalCount % limit === 0 ? totalPages_pre : Math.trunc(totalPages_pre) + 1;

  useEffect(() => {
    dispatch(AuthActions.activeCodeRequest({ skip: page, limit: limit }));
  }, [page]);

  const changePage = (_selected, value) => {
    setPage(value);
  };

  const names = ['Company', 'FirstName', 'LastName', 'Department', 'Access Code', 'Status', 'LoggedIn', 'Active'];

  return (
    <Layout heading={intl.formatMessage({ id: 'active_codes' })}>
      <S.table className="table">
        <thead className="table-th">
          <S.tr>
            {names.map(code => (
              <S.th>{code}</S.th>
            ))}
          </S.tr>
        </thead>
        {activeCodeList?.data?.map(code => (
          <S.tr>
            <S.td>{code.company}</S.td>
            <S.td>{code.firstName}</S.td>
            <S.td>{code.lastName}</S.td>
            <S.td>{code.department}</S.td>
            <S.td>{code.accessCode}</S.td>
            <S.td>
              {code.status ? (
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
              {code.active ? (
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
