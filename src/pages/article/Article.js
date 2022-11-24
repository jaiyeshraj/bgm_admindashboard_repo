import React from 'react';
import { useIntl } from 'react-intl';
import * as S from './article.styles';
import { useHistory } from 'react-router-dom';

//component
import Layout from 'components/layout/Layout';

//ROUTES
import { ADD_ARTICLE } from '../../routes/routes';

import { AiOutlineEdit, AiOutlineDelete } from 'react-icons/ai';

const Article = () => {
  const intl = useIntl();
  const history = useHistory();

  const names = ['Email Address', 'Phone Number', 'Website', 'Actions'];

  const rows = [
    { email: '', phone: '', website: '', actions: '' },

    { email: '', phone: '', website: '', actions: '' },
  ];

  return (
    <Layout heading={intl.formatMessage({ id: 'article' })}>
      <S.buttonContainer>
        <S.button onClick={() => history.push(ADD_ARTICLE)}>Add Articles</S.button>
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
                  <AiOutlineDelete
                    size={18}
                    color={'#ff1931'}
                    // onClick={() => {
                    //   deleteItem(x._id);
                    // }}
                  />
                </S.actionDiv>
              </S.td>
            </S.tr>
          ))}
        </tbody>
      </S.table>
    </Layout>
  );
};

export default Article;
