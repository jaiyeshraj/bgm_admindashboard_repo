import React, { useState, useEffect } from 'react';
import { useIntl } from 'react-intl';
import * as S from './feedback.styles';
import { useHistory } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Pagination from '@material-ui/lab/Pagination';

//component
import Layout from 'components/layout/Layout';
import * as AuthActions from 'redux/auth/auth.actions';

const Feedback = () => {
  const intl = useIntl();

  const dispatch = useDispatch();

  const allReportList = useSelector(state => state.auth.allReportList);
  console.log(allReportList, 'allReportList');

  useEffect(() => {
    dispatch(AuthActions.getAllReportRequest());
  }, []);
  const [page, setPage] = useState(1);

  const changePage = (_selected, value) => {
    setPage(value);
  };

  const names = ["Sender's Company", "Sender's Department", 'Email', 'Date', 'Subject', 'Message'];

  return (
    <Layout heading={intl.formatMessage({ id: 'feedback' })}>
      <S.buttonContainer>
        <input
          type="text"
          value=""
          name="keyword"
          placeholder="Search"
          style={{ marginTop: '48px', padding: '6px', border: '1px solid black', borderRadius: '6px', width: '20%' }}
          onChange={() => {}}
        />
      </S.buttonContainer>

      <S.table className="table">
        <thead className="table-th">
          <S.tr>
            {names.map(x => (
              <S.th>{x}</S.th>
            ))}
          </S.tr>
        </thead>
        {allReportList?.map(x => (
          <S.tr>
            <S.td>{x.senderCompany}</S.td>
            <S.td>{x.senderDepartment}</S.td>
            <S.td>{x.email}</S.td>
            <S.td>{x.date}</S.td>
            <S.td>{x.subject}</S.td>
            <S.td>{x.message}</S.td>
          </S.tr>
        ))}
        <tbody className="table-body"></tbody>
      </S.table>
      <S.Pagination>
        <Pagination count={3} onChange={changePage} page={page} variant="outlined" shape="rounded" />
      </S.Pagination>
    </Layout>
  );
};

export default Feedback;
