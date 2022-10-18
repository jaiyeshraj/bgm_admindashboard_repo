import styled from 'styled-components';

export const TopbarMainContainer = styled.div`
  z-index: 555;
  position: fixed;
  background: #f1f5f9;
  transition: all 0.8s ease;
  width: ${props => (props.toggled ? 'calc(100% - 75px)' : 'calc(100% - 265px)')};
`;

export const TopbarContainerOne = styled.div`
  background: #fff;
  padding: 8px 15px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  border-bottom: 1px solid #e1e1e1;
`;

export const ToggleIcon = styled.div`
  position: relative;
`;

export const TopRight = styled.nav`
  cursor: pointer;
  display: flex;
  align-items: center;
`;

export const LogText = styled.h2`
  font-size: 14px;
  margin-left: 5px;
  font-weight: 500;
`;

export const TopbarContainerTwo = styled.div`
  background: #0990a6;
  border-radius: 12px;
  margin: 30px;
`;

export const Heading = styled.h2`
  font-size: 22px;
  padding: 15px;
  color: white;
`;
