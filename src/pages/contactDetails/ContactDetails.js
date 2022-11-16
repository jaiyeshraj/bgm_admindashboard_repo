import React, { useState, useRef, useEffect } from 'react';
import { useIntl } from 'react-intl';
import * as S from './contactDetails.styles';
import { useHistory } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

//ROUTES
import { ADD_CONTACT } from '../../routes/routes';

//component
import Layout from 'components/layout/Layout';
import * as AuthActions from 'redux/auth/auth.actions';

import { AiOutlineEdit, AiOutlineDelete } from 'react-icons/ai';
// import { MdVerified, MdCancel } from 'react-icons/md';

//images
import Web from 'assets/images/webLogo.svg';
import Phone from 'assets/images/phoneLogo.svg';
import Mail from 'assets/images/mailLogo.svg';

const ContactDetails = () => {
  const intl = useIntl();
  const history = useHistory();
  const dispatch = useDispatch();
  const getContactList = useSelector(state => state.auth.getContactList);
  console.log(getContactList, 'dfcszfcsf');

  useEffect(() => {
    dispatch(AuthActions.listContactRequest());
  }, []);

  const names = ['Email Address', 'Phone Number', 'Website', 'Actions'];

  return (
    <Layout heading={intl.formatMessage({ id: 'contact_details' })}>
      <S.buttonContainer>
        <S.button onClick={() => history.push(ADD_CONTACT)}>Add Contacts</S.button>
      </S.buttonContainer>

      <S.table className="table">
        <thead className="table-th">
          <S.tr>
            {names.map(x => (
              <S.th>{x}</S.th>
            ))}
          </S.tr>
        </thead>

        <tbody className="table-body">
          {getContactList.map(x => (
            <S.tr>
              <S.td>{x.email}</S.td>

              <S.td>{x.phone}</S.td>

              <S.td>{x.website}</S.td>

              <S.td>
                <S.actionDiv>
                  <AiOutlineEdit style={{ marginRight: '16px' }} size={18} color={'#2196f3'} />
                  <AiOutlineDelete size={18} color={'#ff1931'} />
                </S.actionDiv>
              </S.td>
            </S.tr>
          ))}
        </tbody>
      </S.table>

      {/* <S.MainContactContainer>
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
      </S.MainContactContainer> */}
    </Layout>
  );
};

export default ContactDetails;
