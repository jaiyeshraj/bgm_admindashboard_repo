import styled from 'styled-components';

export const ModalBackdrop = styled.div`
  width: 100%;
  height: 100vh;
  /* background-color: rgb(0, 0, 0, 0.4); */
  position: absolute;
  top: 0;
  overflow: auto;
  display: ${props => (props.show ? 'block' : 'none')};
`;

export const ModalContainer = styled.div`
  width: ${props => (props.width ? props.width : '350px')};
  background-color: ${props => (props.background ? props.background : '')};
  min-height: ${props => (props.height ? props.height : '437px')};
  position: fixed;
  top: 50%;
  left: 58%;
  transform: translate(-50%, -50%);
  z-index: 100;
  border-radius: 10px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
`;

export const ModalInnerContainer = styled.div`
  margin: 0px 0px 20px 0px;
`;

export const ModalHeader = styled.div`
  font-family: RubikMedium;
  font-size: 20px;
  color: #142c1f;
  text-align: center;
  margin-bottom: 30px;
`;

export const ModalBody = styled.div``;
