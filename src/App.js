import React from 'react';
import { BrowserRouter as Router, Switch, Route } from 'react-router-dom';

// Routes
import * as routes from 'routes/routes';
import CustomRoute from 'routes/customRoute';

// Pages
import Login from 'pages/login/Login';
import Dashboard from 'pages/dashboard/Dashboard';
import Users from 'pages/users/Users';
import Department from 'pages/department/Department';
import Report from 'pages/report/Report';
import AccessCodes from 'pages/accessCodes/AccessCodes';
import Article from 'pages/article/Article';
import Company from 'pages/company/Company';
import ContactDetails from 'pages/contactDetails/ContactDetails';
import Videos from 'pages/videos/Videos';
import AddContacts from 'pages/addContacts/AddContacts';
import AddCompany from 'pages/addCompany/AddCompany';
import AddDepartment from 'pages/addDepartment/AddDepartment';
import AddVideos from 'pages/addVideos/AddVideos';
import Admin from 'pages/admin/Admin';
import AddAdmin from 'pages/addAdmin/AddAdmin';
import AddArticle from 'pages/addArticle/AddArticle';
import AddUser from 'pages/addUser/AddUser';
import Webinar from 'pages/webinar/Webinar';
import AddWebinar from 'pages/addWebinar/AddWebinar';
import Challenges from 'pages/challenges/Challenges';
import WebinarLikes from 'pages/webinarLikes/WebinarLikes';
import ActiveCodes from 'pages/activeCodes/ActiveCodes';
import VideoView from 'pages/videoView/VideoView';
import AddAccessCode from 'pages/addAccessCode/AddAccessCode';
import AddChallenges from 'pages/addChallanges/AddChallanges';

const App = () => {
  return (
    <div style={{ position: 'relative' }}>
      <Router>
        <Switch>
          <CustomRoute path={routes.LOGIN} exact component={Login} />
          <CustomRoute path={routes.ROOT} exact component={Dashboard} />
          <CustomRoute path={routes.USERS} exact component={Users} />
          <CustomRoute path={routes.DEPARTMENT} exact component={Department} />
          <CustomRoute path={routes.REPORT} exact component={Report} />
          <CustomRoute path={routes.ACCESSCODES} exact component={AccessCodes} />
          <CustomRoute path={routes.ARTICLE} exact component={Article} />
          <CustomRoute path={routes.COMPANY} exact component={Company} />
          <CustomRoute path={routes.CONTACT_DETAILS} exact component={ContactDetails} />
          <CustomRoute path={routes.VIDEOS} exact component={Videos} />
          <CustomRoute path={routes.ADD_CONTACT} exact component={AddContacts} />
          <CustomRoute path={routes.ADD_COMPANY} exact component={AddCompany} />
          <CustomRoute path={routes.ADD_DEPARTMENT} exact component={AddDepartment} />
          <CustomRoute path={routes.ADD_VIDEOS} exact component={AddVideos} />
          <CustomRoute path={routes.ADMIN} exact component={Admin} />
          <CustomRoute path={routes.ADD_ADMIN} exact component={AddAdmin} />
          <CustomRoute path={routes.ADD_ARTICLE} exact component={AddArticle} />
          <CustomRoute path={routes.ADD_USER} exact component={AddUser} />
          <CustomRoute path={routes.WEBINAR} exact component={Webinar} />
          <CustomRoute path={routes.ADD_WEBINAR} exact component={AddWebinar} />
          <CustomRoute path={routes.CHALLENGES} exact component={Challenges} />
          <CustomRoute path={routes.LIKE_WEBINAR} exact component={WebinarLikes} />
          <CustomRoute path={routes.ACTIVE_CODES} exact component={ActiveCodes} />
          <CustomRoute path={routes.VIDEO_VIEWS} exact component={VideoView} />
          <CustomRoute path={routes.ADD_ACCESS_CODE} exact component={AddAccessCode} />
          <CustomRoute path={routes.ADD_CHALLENGES} exact component={AddChallenges} />
          <Route path="/" render={() => 'Route Not Found'} />
        </Switch>
      </Router>
    </div>
  );
};

export default App;
