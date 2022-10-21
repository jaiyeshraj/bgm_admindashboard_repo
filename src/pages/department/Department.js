import React from 'react';
import { useIntl } from 'react-intl';

//component
import Layout from 'components/layout/Layout';

const Department = () => {
  const intl = useIntl();

  return (
    <Layout heading={intl.formatMessage({ id: 'department' })}>
      <div>Department</div>
    </Layout>
  );
};

export default Department;
