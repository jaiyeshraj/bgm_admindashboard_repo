import React, { useState, useRef, useEffect } from 'react';
import { useIntl } from 'react-intl';
import * as S from './admin.styles';
import { useHistory } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

//component
import Layout from 'components/layout/Layout';
import * as AuthActions from 'redux/auth/auth.actions';

import { AiOutlineEdit, AiOutlineDelete } from 'react-icons/ai';

//ROUTES
import { ADD_ADMIN } from '../../routes/routes';

const Admin = () => {
  const intl = useIntl();
  const history = useHistory();
  const [searchName, setSearchName] = useState(null);
  const dispatch = useDispatch();
  const getDeptList = useSelector(state => state.auth.getDeptList);
  console.log(getDeptList, 'getDeptList');

  //   useEffect(() => {
  //     dispatch(AuthActions.listDepartmentRequest());
  //   }, []);

  const names = ['company Name', 'Frist Name', 'Last Name', 'Email Address', 'Actions'];
  const rows = [
    {
      name: '',
      companyId: '',
      departmentCode: '',
      email: '',
    },

    {
      name: '',
      companyId: '',
      departmentCode: '',
      email: '',
    },
  ];

  return (
    <Layout heading={intl.formatMessage({ id: 'admin' })}>
      <S.buttonContainer>
        <input
          type="text"
          value={searchName}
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
          {rows.map(x => (
            <S.tr>
              <S.td>{x.name}</S.td>
              <S.td>{x.companyId}</S.td>
              <S.td>{x.departmentCode}</S.td>
              <S.td>{x.email}</S.td>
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
    </Layout>
  );
};

export default Admin;
