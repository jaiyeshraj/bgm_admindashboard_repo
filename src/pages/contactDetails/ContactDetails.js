import React from 'react';
import { useIntl } from 'react-intl';
import * as S from './contactDetails.styles';

//component
import Layout from 'components/layout/Layout';

//images
import Web from 'assets/images/webLogo.svg';
import Phone from 'assets/images/phoneLogo.svg';
import Mail from 'assets/images/mailLogo.svg';

const ContactDetails = () => {
  const intl = useIntl();

  return (
    <Layout heading={intl.formatMessage({ id: 'contact_details' })}>
      <S.buttonContainer>
        <S.button onClick={() => history.push()}>Add Contacts</S.button>
      </S.buttonContainer>

      <S.MainContactContainer>
        <S.LogoContainer>
          <img src={Mail} alt="Mail Logo"></img>
        </S.LogoContainer>
        <S.TextContainer>
          <h3>Kontakt@bgm-by.drhierl.de</h3>
        </S.TextContainer>
      </S.MainContactContainer>
      <S.MainContactContainer>
        <S.LogoContainer>
          <img src={Phone} alt="Contact Logo"></img>
        </S.LogoContainer>
        <S.TextContainer>
          <h3>+49 9421/568380</h3>
        </S.TextContainer>
      </S.MainContactContainer>
      <S.MainContactContainer>
        <S.LogoContainer>
          <img src={Web} alt="Website Logo"></img>
        </S.LogoContainer>
        <S.TextContainer>
          <h3>www.bgm-by.drhierl.de</h3>
        </S.TextContainer>
      </S.MainContactContainer>
    </Layout>
  );
};

export default ContactDetails;
