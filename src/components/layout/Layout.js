import React from 'react';
import * as S from './layout.styles';

//component
import Sidebar from 'components/sidebar/Sidebar';
import TopBar from 'components/topbar/Topbar';

// Redux
import { useSelector } from 'react-redux';

const Layout = ({ children, heading }) => {
  const toggle = useSelector(state => state.auth.toggle);

  return (
    <div>
      <Sidebar />
      <S.BodyContainer toggled={toggle}>
        <TopBar heading={heading} />
        <S.ChildContainer>{children}</S.ChildContainer>
      </S.BodyContainer>
    </div>
  );
};

export default Layout;
