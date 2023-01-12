import React, { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import * as S from './article.styles';
import { useHistory } from 'react-router-dom';
import CustomModal from 'components/modal/Modal';
import Pagination from '@material-ui/lab/Pagination';
import { getImageUrl } from '../../configs/utils';
import { useDispatch, useSelector } from 'react-redux';
import moment from 'moment';

//component
import Layout from 'components/layout/Layout';
import * as AuthActions from 'redux/auth/auth.actions';
import { MdVerified, MdCancel } from 'react-icons/md';

//ROUTES
import { ADD_ARTICLE } from '../../routes/routes';

import { AiOutlineEdit, AiOutlineDelete } from 'react-icons/ai';

const Article = () => {
  const intl = useIntl();
  const history = useHistory();
  const dispatch = useDispatch();
  const [page, setPage] = useState(1);
  const limit = 10;

  const totalArticleCount = useSelector(state => state.auth.getArticleList);
  const totalPages_pre = totalArticleCount?.totalCount / limit;
  const totalPages = totalArticleCount?.totalCount % limit === 0 ? totalPages_pre : Math.trunc(totalPages_pre) + 1;

  const getArticleList = useSelector(state => state.auth.getArticleList);
  console.log('getArticleList', getArticleList);
  const names = ['Company Name', 'Image', 'Title', 'Date', 'Status', 'Actions'];

  const handleChange = e => {
    console.log(e.target.value, 'eeee');
    dispatch(AuthActions.listArticleRequest({ skip: page, limit: limit, keyword: e.target.value }));
    setPage(1);
  };

  const [show, setShow] = useState(false);

  const editArticle = editData => {
    history.push({ pathname: ADD_ARTICLE, state: editData });
  };

  const handleCancel = () => setShow(false);
  const [articleId, setArticleId] = useState('');

  const deleteItem = val => {
    setArticleId(val);
    setShow(true);
  };

  const handleDelete = () => {
    const functionStateUpdate = () => {
      dispatch(AuthActions.listArticleRequest());
    };

    dispatch(
      AuthActions.deleteArticleRequest({
        data: {
          id: articleId,
        },
        functionStateUpdate,
      })
    );
    setShow(false);
  };

  const changePage = (_selected, value) => {
    console.log('changePage', value);
    setPage(Number(value));
  };

  useEffect(() => {
    dispatch(AuthActions.listArticleRequest({ skip: page, limit: limit, keyword: '' }));
  }, [page]);

  return (
    <Layout heading={intl.formatMessage({ id: 'article' })}>
      <CustomModal
        confirmBtn
        show={show}
        handleCancel={handleCancel}
        handleOk={handleDelete}
        heading={intl.formatMessage({ id: 'delete_warning' })}
      />
      <S.buttonContainer>
        <input
          type="text"
          placeholder="Search"
          onChange={e => handleChange(e)}
          style={{ padding: '8px', marginTop: '14px', borderRadius: '6px', border: '1px solid black', width: '20%' }}
        />
        <S.button onClick={() => history.push(ADD_ARTICLE)}>Add Articles</S.button>
      </S.buttonContainer>
      <S.table className="table">
        <thead className="table-th">
          <S.tr>
            {names?.map(article => (
              <S.th>{article}</S.th>
            ))}
          </S.tr>
        </thead>

        <tbody className="table-body">
          {getArticleList?.data?.map(article => (
            <S.tr>
              <S.td>{article?.writtenBy}</S.td>
              <S.td>
                <img style={{ width: '100px', padding: '20px' }} src={getImageUrl(article?.image)} alt="Article-img" />
              </S.td>
              <S.td>{article?.title}</S.td>
              <S.td>{moment(article?.date).format('MM/DD/YYYY')}</S.td>
              <S.td>
                {article?.status ? (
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
                <S.actionDiv>
                  <AiOutlineEdit style={{ marginRight: '16px' }} size={18} color={'#2196f3'} onClick={() => editArticle(article)} />
                  <AiOutlineDelete
                    size={18}
                    color={'#ff1931'}
                    onClick={() => {
                      deleteItem(article?._id);
                    }}
                  />
                </S.actionDiv>
              </S.td>
            </S.tr>
          ))}
        </tbody>
      </S.table>
      <S.Pagination>
        <Pagination count={totalPages ? totalPages : 0} page={page} onChange={changePage} variant="outlined" shape="rounded" />
      </S.Pagination>
    </Layout>
  );
};

export default Article;
