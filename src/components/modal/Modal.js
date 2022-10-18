import React from 'react';
import * as S from './modal.styles';

//component
import OutsideAlerter from 'components/OutsideAlerter';
import Button from 'components/formComponents/button/Button';
import TranslationMessage from 'configs/translations/TranslationMessage';

const Modal = props => {
  return (
    <S.ModalBackdrop show={props.show}>
      <OutsideAlerter Close={props.setShow}>
        <S.ModalContainer width={props.width} height={props.height}>
          <S.ModalInnerContainer>
            <S.ModalHeader>{props.heading}</S.ModalHeader>
            {props.confirmBtn && (
              <>
                <S.BtnConfirm>
                  <Button color="#004B30" textColor="#fff" onClick={props.handleOk}>
                    <TranslationMessage id="yes" />
                  </Button>
                  <Button color="rgb(209 12 32 / 78%)" textColor="#fff" onClick={props.handleCancel}>
                    <TranslationMessage id="no" />
                  </Button>
                </S.BtnConfirm>
              </>
            )}
          </S.ModalInnerContainer>
        </S.ModalContainer>
      </OutsideAlerter>
    </S.ModalBackdrop>
  );
};

export default Modal;
