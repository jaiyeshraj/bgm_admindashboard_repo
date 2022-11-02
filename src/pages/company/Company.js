import React from 'react';
import { useIntl } from 'react-intl';
import * as S from './company.styles';
import { useHistory } from 'react-router-dom';

//component
import Layout from 'components/layout/Layout';

//ROUTES
import { ADD_COMPANY } from '../../routes/routes';

const Company = () => {
  const intl = useIntl();
  const history = useHistory();

  return (
    <Layout heading={intl.formatMessage({ id: 'company' })}>
      <S.buttonContainer>
        <S.button onClick={() => history.push(ADD_COMPANY)}>Add Company Details</S.button>
      </S.buttonContainer>
      <div>Company</div>
    </Layout>
  );
};

export default Company;
