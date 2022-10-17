import React, { useState, useEffect } from 'react';
import { useIntl } from 'react-intl';
import * as S from './users.styles';

//component
import Layout from 'components/layout/Layout';

import { AiOutlineEdit, AiOutlineDelete } from 'react-icons/ai';

const Users = () => {
  const intl = useIntl();

  const names = ['Users', 'Edit', 'Delete'];

  const rows = [
    {
      Users: '',

      Edit: <AiOutlineEdit />,

      Delete: <AiOutlineDelete />,
    },

    {
      Users: '',

      Edit: <AiOutlineEdit />,

      Delete: <AiOutlineDelete />,
    },

    {
      Users: '',

      Edit: <AiOutlineEdit />,

      Delete: <AiOutlineDelete />,
    },

    {
      Users: '',

      Edit: <AiOutlineEdit />,

      Delete: <AiOutlineDelete />,
    },

    {
      Users: '',

      Edit: <AiOutlineEdit />,

      Delete: <AiOutlineDelete />,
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
              <S.td>{x.Machines}</S.td>

              <S.td>{x.Edit}</S.td>

              <S.td>{x.Delete}</S.td>
            </S.tr>
          ))}
        </tbody>
      </S.table>
    </Layout>
  );
};

export default Users;
