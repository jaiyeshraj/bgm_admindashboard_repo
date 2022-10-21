import React from 'react';
import { useIntl } from 'react-intl';

//component
import Layout from 'components/layout/Layout';

const Company = () => {
  const intl = useIntl();

  return (
    <Layout heading={intl.formatMessage({ id: 'company' })}>
      <div>Company</div>
    </Layout>
  );
};

export default Company;
