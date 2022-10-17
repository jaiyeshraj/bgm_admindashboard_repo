import React from 'react';
import { useIntl } from 'react-intl';

//component
import Layout from 'components/layout/Layout';

const Feedback = () => {
  const intl = useIntl();

  return <Layout heading={intl.formatMessage({ id: 'feedback' })}></Layout>;
};

export default Feedback;
