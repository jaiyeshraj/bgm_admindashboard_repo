import React from 'react';
import { useIntl } from 'react-intl';

//component
import Layout from 'components/layout/Layout';

const UserInformation = () => {
  const intl = useIntl();

  return (
    <Layout heading={intl.formatMessage({ id: 'user_info' })}>
      <div>User Information</div>
    </Layout>
  );
};

export default UserInformation;
