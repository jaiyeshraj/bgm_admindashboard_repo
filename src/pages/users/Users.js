import React, { useState } from 'react';
import { useIntl } from 'react-intl';
import * as S from './users.styles';
import Pagination from '@material-ui/lab/Pagination';
import { useHistory } from 'react-router-dom';

//component
import Layout from 'components/layout/Layout';

//ROUTES
import { ADD_USER } from '../../routes/routes';

import { AiOutlineEdit, AiOutlineDelete } from 'react-icons/ai';
import { MdVerified, MdCancel } from 'react-icons/md';

const Users = () => {
  const intl = useIntl();
  const history = useHistory();

  const names = ['User Name', 'Email Address', 'Gender', 'Verified', 'Actions'];
  const [page, setPage] = useState(1);

  const rows = [
    {
      id: '1',
      UserName: '',
      EmailAddress: '',
      Gender: 'Male',
    },

    {
      id: '1',
      UserName: '',
      EmailAddress: '',
      Gender: 'Male',
    },
    {
      id: '0',
      UserName: '',
      EmailAddress: '',
      Gender: 'Female',
    },

    {
      id: '1',
      UserName: '',
      EmailAddress: '',
      Gender: 'Female',
    },

    {
      id: '0',
      UserName: '',
      EmailAddress: '',
      Gender: 'Female',
    },
  ];

  const changePage = (_selected, value) => {
    setPage(value);
  };

  return (
    <Layout heading={intl.formatMessage({ id: 'users' })}>
      <S.buttonContainer>
        <input
          type="text"
          value=""
          name="keyword"
          placeholder="Search"
          style={{ marginTop: '48px', padding: '6px', border: '1px solid black', borderRadius: '6px', width: '20%' }}
          onChange={() => {}}
        />
        <S.button onClick={() => history.push(ADD_USER)}>Add User</S.button>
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
              <S.td>{x.UserName}</S.td>

              <S.td>{x.EmailAddress}</S.td>

              <S.td>{x.Gender}</S.td>

              <S.td>
                <S.verifiedDiv>{x.id === '1' ? <MdVerified size={18} color={'#228B22'} /> : <MdCancel size={18} color={'#EE4B2B'} />}</S.verifiedDiv>
              </S.td>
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
        <Pagination onChange={changePage} page={page} variant="outlined" shape="rounded" />
      </S.Pagination>
    </Layout>
  );
};

export default Users;
