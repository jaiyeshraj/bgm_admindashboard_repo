import React from 'react';
import { useIntl } from 'react-intl';

//component
import Layout from 'components/layout/Layout';

const ContactDetails = () => {
  const intl = useIntl();

  return (
    <Layout heading={intl.formatMessage({ id: 'contact_details' })}>
      <div>Contact Details</div>
    </Layout>
  );
};

export default ContactDetails;
