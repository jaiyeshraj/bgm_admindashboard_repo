import React, { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import * as S from './webinar.styles';
import { useHistory } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import Pagination from '@material-ui/lab/Pagination';
import { getImageUrl } from '../../configs/utils';

//component
import Layout from 'components/layout/Layout';
import * as AuthActions from 'redux/auth/auth.actions';
import { AiOutlineEdit, AiOutlineDelete } from 'react-icons/ai';

//ROUTES
import { ADD_WEBINAR } from '../../routes/routes';
import moment from 'moment';

const Webinar = () => {
  const intl = useIntl();
  const history = useHistory();
  const dispatch = useDispatch();
  const [page, setPage] = useState(1);
  const limit = 10;

  const totalWebinarCount = useSelector(state => state.auth.getCompanyList);
  const totalPages_pre = totalWebinarCount / limit;
  const totalPages = totalWebinarCount % limit === 0 ? totalPages_pre : Math.trunc(totalPages_pre) + 1;

  const getWebinarList = useSelector(state => state.auth.getWebinarList);
  console.log('getWebinarList', getWebinarList);
  const names = ['First Name', 'Last Name', 'Title', 'Image', 'LinK', 'Created At', 'Actions'];

  const handleChange = e => {
    console.log(e.target.value, 'eeee');
    dispatch(AuthActions.listWebinarRequest({ skip: page, limit: limit, keyword: e.target.value }));
  };

  const changePage = (_selected, value) => {
    console.log('changePage', value);
    setPage(Number(value));
  };

  useEffect(() => {
    dispatch(AuthActions.listWebinarRequest({ skip: page, limit: limit, keyword: '' }));
  }, [page]);

  return (
    <Layout heading={intl.formatMessage({ id: 'webinar' })}>
      <input
        type="text"
        placeholder="Search"
        style={{ marginTop: '48px', padding: '6px', border: '1px solid black', borderRadius: '6px', width: '20%' }}
        onChange={e => handleChange(e)}
      />
      <S.buttonContainer>
        <S.button onClick={() => history.push(ADD_WEBINAR)}>Add Webinar</S.button>
      </S.buttonContainer>
      <S.table className="table">
        <thead className="table-th">
          <S.tr>
            {names?.map(x => (
              <S.th>{x}</S.th>
            ))}
          </S.tr>
        </thead>

        <tbody className="table-body">
          {getWebinarList?.map(x => (
            <S.tr>
              <S.td>{x.uploaderFirstName}</S.td>
              <S.td>{x.uploaderLastName}</S.td>
              <S.td>{x.title}</S.td>
              <img style={{ width: '100px', padding: '20px' }} src={getImageUrl(x?.image)} alt="Article-img" />
              <S.td>{x.link}</S.td>

              <S.td>{moment(x.createdAt).format('MM/DD/YYYY')}</S.td>
              <S.td>
                <S.actionDiv>
                  <AiOutlineEdit style={{ marginRight: '16px' }} size={18} color={'#2196f3'} />
                  <AiOutlineDelete size={18} color={'#ff1931'} />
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

export default Webinar;
