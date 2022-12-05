import React, { useState, useEffect } from 'react';
import { useIntl } from 'react-intl';
import * as S from './videos.styles';
import { useHistory } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Pagination from '@material-ui/lab/Pagination';
import CustomModal from 'components/modal/Modal';
import { getImageUrl } from '../../configs/utils';
import moment from 'moment';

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

  const names = ['First Name', 'Last Name', 'Title', 'Video', 'Date', 'Actions'];

  const [show, setShow] = useState(false);

  const getVideoList = useSelector(state => state.auth.getVideoList);
  console.log(getVideoList, 'getVideoList');

  const [page, setPage] = useState(1);
  const changePage = (_selected, value) => {
    setPage(value);
  };

  const handleCancel = () => setShow(false);
  const [videoId, setVideoId] = useState('');
  console.log(videoId, 'videoId');

  const deleteItem = val => {
    setVideoId(val);
    setShow(true);
  };

  const handleDelete = () => {
    const functionStateUpdate = () => {
      dispatch(AuthActions.listVideoRequest());
    };

    dispatch(
      AuthActions.deleteVideoRequest({
        data: {
          id: videoId,
        },
        functionStateUpdate,
      })
    );
    setShow(false);
  };

  const editVideo = editData => {
    history.push({ pathname: ADD_VIDEOS, state: editData });
  };

  useEffect(() => {
    dispatch(AuthActions.listVideoRequest());
  }, []);

  return (
    <Layout heading={intl.formatMessage({ id: 'videos' })}>
      <CustomModal
        confirmBtn
        show={show}
        handleOk={handleDelete}
        handleCancel={handleCancel}
        heading={intl.formatMessage({ id: 'delete_warning' })}
      />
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
              <S.td>{x.uploaderFirstName}</S.td>
              <S.td>{x.uploaderLastName}</S.td>
              <S.td>{x.title}</S.td>
              <img style={{ width: '100px', padding: '20px' }} src={getImageUrl(x?.image)} alt="companylogo-img" />
              <S.td>{moment(x.date).format('MM/DD/YYYY')}</S.td>

              <S.td>
                <S.ActionDiv>
                  <AiOutlineEdit color={'#2196f3'} size={18} onClick={() => editVideo(x)} style={{ marginRight: '16px' }} />
                  <AiOutlineDelete
                    color={'#ff1931'}
                    size={18}
                    onClick={() => {
                      deleteItem(x._id);
                    }}
                  />
                </S.ActionDiv>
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
