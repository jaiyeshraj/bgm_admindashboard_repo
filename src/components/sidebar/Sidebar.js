import React from 'react';
import * as S from './sidebar.styles';
import { useIntl } from 'react-intl';
import { MenuList } from '@material-ui/core';
import { useHistory } from 'react-router-dom';

// Images
import LogoOne from 'assets/images/logo.svg';

//route
import {
  ROOT,
  USERS,
  DEPARTMENT,
  FEEDBACK,
  CHALLENGES,
  ACCESSCODES,
  ARTICLE,
  USER_INFORMATION,
  COMPANY,
  CONTACT_DETAILS,
  VIDEOS,
} from 'routes/routes';

//icon
import { MdDashboardCustomize, MdOutlineArticle, MdOutlineInfo, MdVideoLibrary } from 'react-icons/md';
import { HiOutlineUsers, HiOutlineOfficeBuilding } from 'react-icons/hi';
import { AiOutlineTrophy, AiOutlineHome } from 'react-icons/ai';
import { RiFeedbackLine, RiContactsLine } from 'react-icons/ri';
import { TbLockAccess } from 'react-icons/tb';

//redux
import { useSelector } from 'react-redux';

const Sidebar = () => {
  const intl = useIntl();
  const history = useHistory();
  const toggle = useSelector(state => state.auth.toggle);

  const sidebarMenu = [
    {
      src: <MdDashboardCustomize />,
      title: intl.formatMessage({ id: 'dashboard' }),
      route: ROOT,
    },
    {
      src: <HiOutlineOfficeBuilding />,
      title: intl.formatMessage({ id: 'company' }),
      route: COMPANY,
    },
    {
      src: <HiOutlineUsers />,
      title: intl.formatMessage({ id: 'users' }),
      route: USERS,
    },
    {
      src: <AiOutlineHome />,
      title: intl.formatMessage({ id: 'department' }),
      route: DEPARTMENT,
    },
    {
      src: <TbLockAccess />,
      title: intl.formatMessage({ id: 'accesscodes' }),
      route: ACCESSCODES,
    },
    {
      src: <MdOutlineArticle />,
      title: intl.formatMessage({ id: 'article' }),
      route: ARTICLE,
    },
    {
      src: <MdVideoLibrary />,
      title: intl.formatMessage({ id: 'videos' }),
      route: VIDEOS,
    },
    {
      src: <AiOutlineTrophy />,
      title: intl.formatMessage({ id: 'challenges' }),
      route: CHALLENGES,
    },
    {
      src: <MdOutlineInfo />,
      title: intl.formatMessage({ id: 'user_info' }),
      route: USER_INFORMATION,
    },
    {
      src: <RiContactsLine />,
      title: intl.formatMessage({ id: 'contact_details' }),
      route: CONTACT_DETAILS,
    },
    {
      src: <RiFeedbackLine />,
      title: intl.formatMessage({ id: 'feedback' }),
      route: FEEDBACK,
    },
  ];

  const handleMenuClick = clickedMenu => {
    history.push(clickedMenu);
  };

  return (
    <S.SidebarContainer toggled={toggle}>
      <S.SidebarLogo toggled={toggle}>
        <S.LogoImage toggled={toggle} src={LogoOne} aria-label="ResilYou Logo" />
      </S.SidebarLogo>

      <S.SidebarMenu>
        <MenuList>
          {sidebarMenu &&
            sidebarMenu.map(item => (
              <S.MenuItem toggled={toggle} onClick={() => handleMenuClick(item.route)}>
                <S.Icon toggled={toggle}>{item.src}</S.Icon>
                <S.MenuTitle>{item.title}</S.MenuTitle>
              </S.MenuItem>
            ))}
        </MenuList>
      </S.SidebarMenu>
    </S.SidebarContainer>
  );
};

export default Sidebar;
