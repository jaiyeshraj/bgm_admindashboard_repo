import React from 'react';
import { BrowserRouter as Router, Switch, Route } from 'react-router-dom';

// Routes
import * as routes from 'routes/routes';
import CustomRoute from 'routes/customRoute';

// Pages
import Login from 'pages/login/Login';
import Dashboard from 'pages/dashboard/Dashboard';
import Users from 'pages/users/Users';
import Favorites from 'pages/favorites/Favorites';
import Feedback from 'pages/feedback/Feedback';
import Map from './pages/map/Map';

const App = () => {
  return (
    <div style={{ position: 'relative' }}>
      <Router>
        <Switch>
          <CustomRoute path={routes.LOGIN} exact component={Login} />
          <CustomRoute path={routes.ROOT} exact component={Dashboard} />
          <CustomRoute path={routes.USERS} exact component={Users} />
          <CustomRoute path={routes.FAVORITES} exact component={Favorites} />
          <CustomRoute path={routes.FEEDBACK} exact component={Feedback} />
          <CustomRoute
            // restricted
            path={routes.MAP}
            exact
            component={Map}
          />
          <Route path="/" render={() => 'Route Not Found'} />
        </Switch>
      </Router>
    </div>
  );
};

export default App;
