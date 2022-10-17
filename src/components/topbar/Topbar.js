import React, { useState } from 'react';
import * as S from './topbar.styles';
import { useIntl } from 'react-intl';
import { useHistory } from 'react-router-dom';

//component
import CustomModal from 'components/modal/Modal';
import CustomToggle from 'components/toggle/Toggle';
import TranslationMessage from 'configs/translations/TranslationMessage';

//icon
import { FiMenu } from 'react-icons/fi';
import { AiOutlineLogout } from 'react-icons/ai';

//redux
import { setToggle } from 'redux/auth/auth.actions';
import { useDispatch, useSelector } from 'react-redux';
import * as AuthActions from 'redux/auth/auth.actions';

const Topbar = props => {
  const Intl = useIntl();
  const history = useHistory();
  const dispatch = useDispatch();

  const [show, setShow] = useState(false);
  const handleShow = () => setShow(true);
  const handleCancel = () => setShow(false);

  const toggle = useSelector(state => state.auth.toggle);
  const token = useSelector(state => state.auth.token);

  const toggleDispatch = () => {
    dispatch(setToggle());
  };

  const logoutRedirection = () => history.push('/login');

  const handleLogout = () => {
    dispatch(
      AuthActions.signOutRequest({
        admin_id: token.adminId,
        access_token: token.token,
      })
    );
    logoutRedirection();
  };

  return (
    <S.TopbarMainContainer toggled={toggle}>
      <S.TopbarContainerOne>
        <S.ToggleIcon>
          <CustomToggle switchedOn={toggle} onChange={toggleDispatch} />
          <FiMenu toggled={toggle} />
        </S.ToggleIcon>
        <S.TopRight onClick={handleShow}>
          <AiOutlineLogout size={18} cursor={'pointer'} />
          <S.LogText>
            <TranslationMessage id="button.logout" />
          </S.LogText>
        </S.TopRight>
      </S.TopbarContainerOne>

      <S.TopbarContainerTwo>
        <S.Heading>{props.heading}</S.Heading>
      </S.TopbarContainerTwo>

      <CustomModal
        confirmBtn
        show={show}
        handleOk={handleLogout}
        handleCancel={handleCancel}
        heading={Intl.formatMessage({ id: 'logout_warning' })}
      />
    </S.TopbarMainContainer>
  );
};

export default Topbar;
