import styled from 'styled-components';

export const CustomSwitch = styled.input.attrs({ type: 'checkbox' })`
  width: 20px;
  height: 20px;
  left: -3px;
  top: -3px;
  cursor: pointer;
  position: absolute;
  opacity: 0;
`;
