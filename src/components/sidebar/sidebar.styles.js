import styled from 'styled-components';

export const SidebarContainer = styled.div`
  // background: #f2ead2;
  background: linear-gradient(180deg, rgba(16, 16, 16, 0.0001) -19.09%, #101010 100%);
  min-height: 100vh;
  position: fixed;
  width: ${props => (props.toggled ? '75px' : '265px')};
  transition: all 0.8s ease;
`;

export const SidebarLogo = styled.div`
  text-align: center;
  padding: ${props => (props.toggled ? '10px' : '20px 50px')};
`;

export const LogoImage = styled.img`
  transition: all 0.9s ease;
  width: ${props => (props.toggled ? '50px' : '120px')};
`;

export const SidebarMenu = styled.div`
  padding: 12px;
`;

export const MenuItem = styled.nav`
  color: ${props => (props.toggled ? '#0990A6' : ' #fff')};
  display: flex;
  cursor: pointer;
  border-radius: 25px;
  background: ${props => (props.toggled ? '#fff' : '#0990A6')};
  height: 40px;
  padding: ${props => (props.toggled ? '0 13px' : '0 30px')};
  margin-bottom: 12px;
  align-items: center;
`;

export const MenuTitle = styled.h2`
  font-size: 16px;
  font-weight: 500;
  overflow: hidden;
  margin: -2px 0 0 15px;
  :hover {
    color: #1b0e0b;
  }
`;

export const Icon = styled.div`
  margin-top: 5px;
  font-size: ${props => (props.toggled ? '25px' : '20px')};
`;
