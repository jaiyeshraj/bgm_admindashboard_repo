import React, { useState, useEffect } from 'react';
import { useIntl } from 'react-intl';
import * as S from './contactDetails.styles';
import { useHistory } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import CustomModal from 'components/modal/Modal';

//ROUTES
import { ADD_CONTACT } from '../../routes/routes';

//component
import Layout from 'components/layout/Layout';
import * as AuthActions from 'redux/auth/auth.actions';

import { AiOutlineEdit, AiOutlineDelete } from 'react-icons/ai';

const ContactDetails = () => {
  const intl = useIntl();
  const history = useHistory();
  const dispatch = useDispatch();
  const getContactList = useSelector(state => state.auth.getContactList);
  console.log(getContactList, 'dfcszfcsf');

  const [show, setShow] = useState(false);

  const handleCancel = () => setShow(false);
  const [contactId, setContactId] = useState('');

  console.log(contactId, 'contactId');

  const deleteItem = val => {
    setContactId(val);
    setShow(true);
  };

  // const handleDelete = () => {
  //   dispatch(
  //     AuthActions.deleteContactRequest({
  //       id: contactId,
  //     })
  //   );
  //   setShow(false);
  // };

  const handleDelete = () => {
    const functionStateUpdate = () => {
      dispatch(AuthActions.listContactRequest());
    };

    dispatch(
      AuthActions.deleteContactRequest({
        id: contactId,
        functionStateUpdate,
      })
    );
    setShow(false);
  };

  const editContact = editData => {
    history.push({ pathname: ADD_CONTACT, state: editData });
  };

  useEffect(() => {
    dispatch(AuthActions.listContactRequest());
  }, []);

  const names = ['Email Address', 'Phone Number', 'Website', 'Actions'];

  return (
    <Layout heading={intl.formatMessage({ id: 'contact_details' })}>
      <CustomModal
        confirmBtn
        show={show}
        handleOk={handleDelete}
        handleCancel={handleCancel}
        heading={intl.formatMessage({ id: 'delete_warning' })}
      />
      <S.buttonContainer>
        <S.button onClick={() => history.push(ADD_CONTACT)}>Add Contacts</S.button>
      </S.buttonContainer>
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
                  <AiOutlineDelete
                    size={18}
                    color={'#ff1931'}
                    onClick={() => {
                      deleteItem(x._id);
                    }}
                  />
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
