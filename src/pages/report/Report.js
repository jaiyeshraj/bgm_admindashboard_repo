import React, { useState, useEffect } from 'react';
import { useIntl } from 'react-intl';
import * as S from './report.styles';
import { useDispatch, useSelector } from 'react-redux';
import Pagination from '@material-ui/lab/Pagination';
import moment from 'moment';

//component
import Layout from 'components/layout/Layout';
import * as AuthActions from 'redux/auth/auth.actions';

const Report = () => {
  const intl = useIntl();

  const dispatch = useDispatch();

  const allReportList = useSelector(state => state.auth.allReportList);

  const [page, setPage] = useState(1);
  const limit = 10;

  const totalReportCount = useSelector(state => state.auth.allReportList);
  const totalPages_pre = totalReportCount?.totalCount / limit;
  const totalPages = totalReportCount?.totalCount % limit === 0 ? totalPages_pre : Math.trunc(totalPages_pre) + 1;

  useEffect(() => {
    dispatch(AuthActions.getAllReportRequest({ skip: page, limit: limit }));
  }, [page]);

  const changePage = (_selected, value) => {
    setPage(value);
  };

  const names = ["Sender's Company", "Sender's Department", 'Email', 'Date', 'Subject', 'Message'];

  return (
    <Layout heading={intl.formatMessage({ id: 'report' })}>
      <S.table className="table">
        <thead className="table-th">
          <S.tr>
            {names?.map(x => (
              <S.th>{x}</S.th>
            ))}
          </S.tr>
        </thead>
        {allReportList?.data?.map(x => (
          <S.tr>
            <S.td>{x?.senderCompany}</S.td>
            <S.td>{x?.senderDepartment}</S.td>
            <S.td>{x?.email}</S.td>
            <S.td>{moment(x?.date).format('MM/DD/YYYY')}</S.td>
            <S.td>{x?.subject}</S.td>
            <S.td>{x?.message}</S.td>
          </S.tr>
        ))}
        <tbody className="table-body"></tbody>
      </S.table>
      <S.Pagination>
        <Pagination count={totalPages ? totalPages : 0} onChange={changePage} page={page} variant="outlined" shape="rounded" />
      </S.Pagination>
    </Layout>
  );
};

export default Report;
