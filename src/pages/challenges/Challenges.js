import React from 'react';
import { useIntl } from 'react-intl';

//component
import Layout from 'components/layout/Layout';

const Challenges = () => {
  const intl = useIntl();

  return (
    <Layout heading={intl.formatMessage({ id: 'challenges' })}>
      <div>New Challenges</div>
    </Layout>
  );
};

export default Challenges;
