import React, { useState, useEffect } from 'react';
import { useIntl } from 'react-intl';
import * as S from './contactDetails.styles';
import { useHistory } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

//ROUTES
import { ADD_CONTACT } from '../../routes/routes';

//component
import Layout from 'components/layout/Layout';
import * as AuthActions from 'redux/auth/auth.actions';

import { AiOutlineEdit } from 'react-icons/ai';

const ContactDetails = () => {
  const intl = useIntl();
  const history = useHistory();
  const dispatch = useDispatch();
  const getContactList = useSelector(state => state.auth.getContactList);
  console.log(getContactList, 'dfcszfcsf');

  const editContact = editData => {
    history.push({ pathname: ADD_CONTACT, state: editData });
  };

  useEffect(() => {
    dispatch(AuthActions.listContactRequest());
  }, []);

  const names = ['Email Address', 'Phone Number', 'Website', 'Actions'];

  return (
    <Layout heading={intl.formatMessage({ id: 'contact_details' })}>
      <S.table className="table">
        <thead className="table-th">
          <S.tr>
            {names?.map(x => (
              <S.th>{x}</S.th>
            ))}
          </S.tr>
        </thead>

        <tbody className="table-body">
          {getContactList?.map(x => (
            <S.tr>
              <S.td>{x.email}</S.td>
              <S.td>{x.phone}</S.td>
              <S.td>{x.website}</S.td>

              <S.td>
                <S.actionDiv>
                  <AiOutlineEdit style={{ marginRight: '16px' }} size={18} color={'#2196f3'} onClick={() => editContact(x)} />
                </S.actionDiv>
              </S.td>
            </S.tr>
          ))}
        </tbody>
      </S.table>
    </Layout>
  );
};

export default ContactDetails;
