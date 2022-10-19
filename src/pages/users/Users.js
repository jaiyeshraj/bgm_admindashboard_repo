import React from 'react';
import { useIntl } from 'react-intl';
import * as S from './users.styles';

//component
import Layout from 'components/layout/Layout';

import { AiOutlineEdit, AiOutlineDelete } from 'react-icons/ai';

const Users = () => {
  const intl = useIntl();

  const names = ['User Name', 'Description', 'Image', 'Actions'];

  const rows = [
    {
      UserName: '',

      Description: '',

      Image: '',
    },

    {
      UserName: '',

      Description: '',

      Image: '',
    },
    {
      UserName: '',

      Description: '',

      Image: '',
    },

    {
      UserName: '',

      Description: '',

      Image: '',
    },

    {
      UserName: '',

      Description: '',

      Image: '',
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

              <S.td>{x.Description}</S.td>

              <S.td>{x.Image}</S.td>
              <S.td>
                <S.actionDiv>
                  <AiOutlineEdit style={{ marginRight: '16px' }} />
                  <AiOutlineDelete />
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
