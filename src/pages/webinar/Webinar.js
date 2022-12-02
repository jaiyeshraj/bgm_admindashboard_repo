import React from 'react';
import { useIntl } from 'react-intl';
import * as S from './webinar.styles';
import { useHistory } from 'react-router-dom';

//component
import Layout from 'components/layout/Layout';

//ROUTES
import { ADD_WEBINAR } from '../../routes/routes';

import { AiOutlineEdit, AiOutlineDelete } from 'react-icons/ai';

const Webinar = () => {
  const intl = useIntl();
  const history = useHistory();

  const names = ['Email Address', 'Phone Number', 'Website', 'Actions'];

  const rows = [
    { email: '', phone: '', website: '', actions: '' },

    { email: '', phone: '', website: '', actions: '' },
  ];

  return (
    <Layout heading={intl.formatMessage({ id: 'webinar' })}>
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
          {rows?.map(x => (
            <S.tr>
              <S.td>{x.email}</S.td>
              <S.td>{x.phone}</S.td>
              <S.td>{x.website}</S.td>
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

export default Webinar;
