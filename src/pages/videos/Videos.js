import React from 'react';
import { useIntl } from 'react-intl';

//component
import Layout from 'components/layout/Layout';

const Videos = () => {
  const intl = useIntl();

  return (
    <Layout heading={intl.formatMessage({ id: 'videos' })}>
      <div>Videos/Clips</div>
    </Layout>
  );
};

export default Videos;
