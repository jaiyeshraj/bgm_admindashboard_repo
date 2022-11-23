import React, { useEffect, useState } from 'react';
import { useIntl } from 'react-intl';
import * as S from './admin.styles';
import { useHistory } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import Pagination from '@material-ui/lab/Pagination';

//component
import Layout from 'components/layout/Layout';
import * as AuthActions from 'redux/auth/auth.actions';
import { AiOutlineEdit, AiOutlineDelete } from 'react-icons/ai';

//ROUTES
import { ADD_ADMIN } from '../../routes/routes';

const Admin = () => {
  const intl = useIntl();
  const history = useHistory();
  const dispatch = useDispatch();
  const [page, setPage] = useState(1);

  const changePage = (_selected, value) => {
    setPage(value);
  };

  const getAdminList = useSelector(state => state.auth.getAdminList);
  console.log(getAdminList, 'getAdminList');

  const names = ['Frist Name', 'Last Name', 'company Id', 'Email Address', 'Actions'];

  const editAdmin = editData => {
    history.push({ pathname: ADD_ADMIN, state: editData });
  };

  useEffect(() => {
    dispatch(AuthActions.listAdminRequest());
  }, []);

  return (
    <Layout heading={intl.formatMessage({ id: 'admin' })}>
      <S.buttonContainer>
        <input
          type="text"
          value=""
          name="keyword"
          placeholder="Search"
          style={{ marginTop: '14px', padding: '6px', border: '1px solid black', borderRadius: '6px', width: '20%' }}
          onChange={() => {}}
        />
        <S.button onClick={() => history.push(ADD_ADMIN)}>Create Admin</S.button>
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
          {getAdminList.map(x => (
            <S.tr>
              <S.td>{x.firstName}</S.td>
              <S.td>{x.lastName}</S.td>
              <S.td>{x.companyId}</S.td>
              <S.td>{x.email}</S.td>
              <S.td>
                <S.actionDiv>
                  <AiOutlineEdit style={{ marginRight: '16px' }} size={18} color={'#2196f3'} onClick={() => editAdmin(x)} />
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

export default Admin;
