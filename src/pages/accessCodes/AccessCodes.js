import React from 'react';
import { useIntl } from 'react-intl';

//component
import Layout from 'components/layout/Layout';

const AccessCodes = () => {
  const intl = useIntl();

  return <Layout heading={intl.formatMessage({ id: 'accesscodes' })}></Layout>;
};

export default AccessCodes;
