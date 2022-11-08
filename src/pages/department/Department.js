import React from 'react';
import { useIntl } from 'react-intl';
import * as S from './depatment.styles';
import { useHistory } from 'react-router-dom';

//component
import Layout from 'components/layout/Layout';

import { AiOutlineEdit, AiOutlineDelete } from 'react-icons/ai';

//ROUTES
import { ADD_DEPARTMENT } from '../../routes/routes';

const Department = () => {
  const intl = useIntl();
  const history = useHistory();

  const names = ['Department Name', 'Company Id', 'Department Code', 'Actions'];
  const rows = [
    {
      Department: '',
      CompanyId: '',
      DepartmentCode: '',
    },

    {
      Department: '',
      CompanyId: '',
      DepartmentCode: '',
    },
  ];

  return (
    <Layout heading={intl.formatMessage({ id: 'department' })}>
      <S.buttonContainer>
        <S.button onClick={() => history.push(ADD_DEPARTMENT)}>Add Department</S.button>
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
              <S.td>{x.Department}</S.td>

              <S.td>{x.CompanyId}</S.td>

              <S.td>{x.DepartmentCode}</S.td>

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

export default Department;
