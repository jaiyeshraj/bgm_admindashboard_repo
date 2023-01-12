import React, { useState, useEffect } from 'react';
import { useIntl } from 'react-intl';
import * as S from './WebinarLikes.styles';
import { useDispatch, useSelector } from 'react-redux';
import Pagination from '@material-ui/lab/Pagination';
import moment from 'moment';

//component
import Layout from 'components/layout/Layout';
import * as AuthActions from 'redux/auth/auth.actions';

const WebinarLikes = () => {
  const intl = useIntl();

  const dispatch = useDispatch();
  const [page, setPage] = useState(1);
  const limit = 10;

  const weblikeList = useSelector(state => state.auth.weblikeList);
  console.log(weblikeList, 'weblikeList');

  const totalLikesCount = useSelector(state => state.auth.weblikeList);
  const totalPages_pre = totalLikesCount?.totalCount / limit;
  const totalPages = totalLikesCount?.totalCount % limit === 0 ? totalPages_pre : Math.trunc(totalPages_pre) + 1;

  useEffect(() => {
    dispatch(AuthActions.likeWebRequest({ skip: page, limit: limit, keyword: '' }));
  }, [page]);

  const changePage = (_selected, value) => {
    setPage(value);
  };

  const handleChange = e => {
    dispatch(AuthActions.likeWebRequest({ skip: page, limit: limit, keyword: e.target.value }));
    setPage(1);
  };

  const names = ['Title', 'created At', 'web StartDate', 'web EndDatete', 'Total Likes'];

  return (
    <Layout heading={intl.formatMessage({ id: 'webinar_likes' })}>
      <S.buttonContainer>
        <input
          placeholder="Search"
          type="text"
          style={{ padding: '8px', marginTop: '25px', border: '1px solid black', borderRadius: '6px', width: '20%' }}
          onChange={e => handleChange(e)}
        />
      </S.buttonContainer>

      <S.table className="table">
        <thead className="table-th">
          <S.tr>
            {names.map(likes => (
              <S.th>{likes}</S.th>
            ))}
          </S.tr>
        </thead>
        {weblikeList?.data?.map(likes => (
          <S.tr>
            <S.td>{likes?.title}</S.td>
            <S.td>{moment(likes?.createdAt).format('MM/DD/YYYY')}</S.td>
            <S.td>{moment(likes?.webStartDate).format('MM/DD/YYYY')}</S.td>
            <S.td>{moment(likes?.webEndDate).format('MM/DD/YYYY')}</S.td>
            <S.td>{likes?.totalLikes}</S.td>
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

export default WebinarLikes;
