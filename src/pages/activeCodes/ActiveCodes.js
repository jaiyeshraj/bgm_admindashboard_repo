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
  const totalPages_pre = totalCodesCount / limit;
  const totalPages = totalCodesCount % limit === 0 ? totalPages_pre : Math.trunc(totalPages_pre) + 1;

  useEffect(() => {
    dispatch(AuthActions.activeCodeRequest({ skip: page, limit: limit }));
  }, [page]);

  const changePage = (_selected, value) => {
    setPage(value);
  };

  const names = ['Company', 'FirstName', 'LastName', 'UserId', 'Access Code', 'Department', 'Active'];

  return (
    <Layout heading={intl.formatMessage({ id: 'active_codes' })}>
      <S.buttonContainer>
        <input
          type="text"
          placeholder="Search"
          style={{ marginTop: '48px', padding: '6px', border: '1px solid black', width: '20%', borderRadius: '6px' }}
          onChange={e => handleChange(e)}
        />
      </S.buttonContainer>

      <S.table className="table">
        <thead className="table-th">
          <S.tr>
            {names.map(code => (
              <S.th>{code}</S.th>
            ))}
          </S.tr>
        </thead>
        {activeCodeList?.map(code => (
          <S.tr>
            <S.td>{code._id.company}</S.td>

            <S.td>
              {code.active ? (
                <>
                  <MdVerified />
                </>
              ) : (
                <>
                  <MdCancel />
                </>
              )}
            </S.td>
          </S.tr>
        ))}
        <tbody className="table-body"></tbody>
      </S.table>
      <S.Pagination>
        <Pagination count={totalPages ? totalPages : 10} onChange={changePage} page={page} variant="outlined" shape="rounded" />
      </S.Pagination>
    </Layout>
  );
};

export default ActiveCodes;
