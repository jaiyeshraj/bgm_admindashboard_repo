import React, { useState, useEffect } from 'react';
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
  REPORT,
  ACCESSCODES,
  ARTICLE,
  COMPANY,
  CONTACT_DETAILS,
  VIDEOS,
  ADMIN,
  WEBINAR,
  CHALLENGES,
  LIKE_WEBINAR,
  ACTIVE_CODES,
  VIDEO_VIEWS,
} from 'routes/routes';

//icon
import { MdDashboardCustomize, MdOutlineArticle, MdVideoLibrary } from 'react-icons/md';
import { HiOutlineUsers, HiOutlineOfficeBuilding } from 'react-icons/hi';
import { AiOutlineHome, AiFillTrophy, AiFillLike, AiOutlineEye } from 'react-icons/ai';
import { BiWebcam } from 'react-icons/bi';
import { RiFeedbackLine, RiContactsLine, RiAdminLine } from 'react-icons/ri';
import { TbLockAccess, TbFileCode } from 'react-icons/tb';

//redux
import { useSelector } from 'react-redux';

const Sidebar = () => {
  const [roleData, setRoleData] = useState([]);
  const intl = useIntl();
  const history = useHistory();
  const toggle = useSelector(state => state.auth.toggle);
  const userType = localStorage.getItem('user_role');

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
      src: <BiWebcam />,
      title: intl.formatMessage({ id: 'webinar' }),
      route: WEBINAR,
    },
    {
      src: <MdVideoLibrary />,
      title: intl.formatMessage({ id: 'videos' }),
      route: VIDEOS,
    },
    {
      src: <RiAdminLine />,
      title: intl.formatMessage({ id: 'admin' }),
      route: ADMIN,
    },
    {
      src: <AiFillTrophy />,
      title: intl.formatMessage({ id: 'challenges' }),
      route: CHALLENGES,
    },
    {
      src: <RiContactsLine />,
      title: intl.formatMessage({ id: 'contact_details' }),
      route: CONTACT_DETAILS,
    },
    {
      src: <RiFeedbackLine />,
      title: intl.formatMessage({ id: 'report' }),
      route: REPORT,
    },
    {
      src: <AiFillLike />,
      title: intl.formatMessage({ id: 'webinar_likes' }),
      route: LIKE_WEBINAR,
    },
    {
      src: <TbFileCode />,
      title: intl.formatMessage({ id: 'active_codes' }),
      route: ACTIVE_CODES,
    },
    {
      src: <AiOutlineEye />,
      title: intl.formatMessage({ id: 'video_view' }),
      route: VIDEO_VIEWS,
    },
  ];

  useEffect(() => {
    let adminData;
    if (userType === '3') {
      adminData = sidebarMenu.filter(val => val.title !== intl.formatMessage({ id: 'users' }));

      setRoleData(adminData);
    } else if (userType === '2') {
      adminData = sidebarMenu.filter(val => val.title === intl.formatMessage({ id: 'users' }));

      setRoleData(adminData);
    } else {
      setRoleData(sidebarMenu);
    }
  }, [userType]);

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
            roleData.map(item => (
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
