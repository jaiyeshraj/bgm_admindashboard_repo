import React from 'react';
import { useIntl } from 'react-intl';
import * as S from './users.styles';

//component
import Layout from 'components/layout/Layout';

import { AiOutlineEdit, AiOutlineDelete } from 'react-icons/ai';
import { MdVerified, MdCancel } from 'react-icons/md';

const Users = () => {
  const intl = useIntl();

  const names = ['User Name', 'Email Address', 'Gender', 'Verified', 'Actions'];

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

  return (
    <Layout heading={intl.formatMessage({ id: 'users' })}>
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
                <S.verifiedDiv>
                  {/* <MdVerified size={18} color={'rgb(20 169 65)'} /> */}
                  {x.id === '1' ? <MdVerified size={18} color={'#228B22'} /> : <MdCancel size={18} color={'#EE4B2B'} />}
                  {/* {rows.id === '0' && <MdCancel size={18} color={'rgb(20 169 65)'} />} */}
                </S.verifiedDiv>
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
    </Layout>
  );
};

export default Users;
