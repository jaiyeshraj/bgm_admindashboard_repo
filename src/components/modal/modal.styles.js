import styled from 'styled-components';

export const ModalBackdrop = styled.div`
  width: 100%;
  height: 100vh;
  position: fixed;
  top: 0;
  inset: 0px;
  z-index: 999999999;
  overflow: auto;
  background-color: rgb(0, 0, 0, 0.2);
  display: ${props => (props.show ? 'block' : 'none')};
`;

export const ModalContainer = styled.div`
  width: ${props => (props.width ? props.width : '420px')};
  background-color: white;
  height: ${props => (props.height ? props.height : '190px')};
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 999999;
  border-radius: 10px;
`;

export const ModalInnerContainer = styled.div`
  margin: 38px 45px;
`;

export const ModalHeader = styled.div`
  font-size: 18px;
  color: #142c1f;
  text-align: center;
  margin-bottom: 30px;
`;

export const BtnConfirm = styled.div`
  display: flex;
  justify-content: space-between;
`;
