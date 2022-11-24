import React, { useState, useEffect } from 'react';
import { useIntl } from 'react-intl';
import * as S from './videos.styles';
import { useHistory } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Pagination from '@material-ui/lab/Pagination';

//component
import Layout from 'components/layout/Layout';
import * as AuthActions from 'redux/auth/auth.actions';
import { AiOutlineEdit, AiOutlineDelete } from 'react-icons/ai';

//ROUTES
import { ADD_VIDEOS } from '../../routes/routes';

const Videos = () => {
  const intl = useIntl();
  const dispatch = useDispatch();
  const history = useHistory();

  const names = ['Title', 'Video', 'Date', 'Actions'];

  const getVideoList = useSelector(state => state.auth.getVideoList);
  console.log(getVideoList, 'getVideoList');

  const [page, setPage] = useState(1);
  const changePage = (_selected, value) => {
    setPage(value);
  };

  const editVideo = editData => {
    history.push({ pathname: ADD_VIDEOS, state: editData });
  };

  useEffect(() => {
    dispatch(AuthActions.listVideoRequest());
  }, []);

  return (
    <Layout heading={intl.formatMessage({ id: 'videos' })}>
      <S.buttonContainer>
        <S.button onClick={() => history.push(ADD_VIDEOS)}>Add Videos</S.button>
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
          {getVideoList.map(x => (
            <S.tr>
              <S.td>{x.title}</S.td>
              <S.td>{x.video}</S.td>
              <S.td>{x.date}</S.td>

              <S.td>
                <S.actionDiv>
                  <AiOutlineEdit style={{ marginRight: '16px' }} size={18} color={'#2196f3'} onClick={() => editVideo(x)} />
                  <AiOutlineDelete size={18} color={'#ff1931'} />
                </S.actionDiv>
              </S.td>
            </S.tr>
          ))}
        </tbody>
      </S.table>
      <S.Pagination>
        <Pagination count={3} onChange={changePage} page={page} variant="outlined" shape="rounded" />
      </S.Pagination>
    </Layout>
  );
};

export default Videos;
