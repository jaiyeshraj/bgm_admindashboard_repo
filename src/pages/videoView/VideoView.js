import React, { useState, useEffect } from 'react';
import { useIntl } from 'react-intl';
import * as S from './videoView.styles';
import { useDispatch, useSelector } from 'react-redux';
import Pagination from '@material-ui/lab/Pagination';
import { getImageUrl } from '../../configs/utils';
import moment from 'moment';

//component
import Layout from 'components/layout/Layout';
import * as AuthActions from 'redux/auth/auth.actions';

const VideoView = () => {
  const intl = useIntl();

  const dispatch = useDispatch();
  const [page, setPage] = useState(1);
  const limit = 10;

  const videoViewist = useSelector(state => state.auth.videoViewist);

  const totalViewsCount = useSelector(state => state.auth.videoViewist);
  const totalPages_pre = totalViewsCount?.totalCount / limit;
  const totalPages = totalViewsCount?.totalCount % limit === 0 ? totalPages_pre : Math.trunc(totalPages_pre) + 1;

  useEffect(() => {
    dispatch(AuthActions.videoViewRequest({ skip: page, limit: limit }));
  }, [page]);

  const changePage = (_selected, value) => {
    setPage(value);
  };

  const names = ['Title', 'Video Duration', 'Video', 'Created At', 'Total Views'];

  return (
    <Layout heading={intl.formatMessage({ id: 'video_view' })}>
      <S.table className="table">
        <thead className="table-th">
          <S.tr>
            {names.map(x => (
              <S.th>{x}</S.th>
            ))}
          </S.tr>
        </thead>
        {videoViewist?.data?.map(x => (
          <S.tr>
            <S.td>{x.title}</S.td>
            <S.td>{x.videoDuration}</S.td>
            <S.td>
              <img style={{ width: '100px', padding: '20px' }} src={getImageUrl(x?.image)} alt="Video-img" />
            </S.td>
            <S.td>{moment(x.createdAt).format('MM/DD/YYYY')}</S.td>
            <S.td>{x.totalViews}</S.td>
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

export default VideoView;
