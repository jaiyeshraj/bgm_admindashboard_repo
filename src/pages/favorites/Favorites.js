import React from 'react';
import { useIntl } from 'react-intl';

//component
import Layout from 'components/layout/Layout';

const Favorites = () => {
  const intl = useIntl();

  return <Layout heading={intl.formatMessage({ id: 'favorites' })}></Layout>;
};

export default Favorites;
