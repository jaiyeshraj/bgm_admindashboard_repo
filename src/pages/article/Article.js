import React from 'react';
import { useIntl } from 'react-intl';

//component
import Layout from 'components/layout/Layout';

const Article = () => {
  const intl = useIntl();

  return <Layout heading={intl.formatMessage({ id: 'article' })}></Layout>;
};

export default Article;
