import React from 'react';
import { useIntl } from 'react-intl';

//component
import Layout from 'components/layout/Layout';

const Dashboard = () => {
  const intl = useIntl();

  return (
    <Layout heading={intl.formatMessage({ id: 'dashboard' })}>
      <div>Overview</div>
    </Layout>
  );
};

export default Dashboard;
