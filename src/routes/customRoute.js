import React from 'react';
import { Redirect, Route } from 'react-router-dom';

const CustomRoute = ({ component: Component, restricted, ...rest }) => {
  const userAuthenticated = localStorage.getItem('token') !== null;

  return (
    <Route {...rest} render={props => (!restricted || (userAuthenticated && restricted) ? <Component {...props} /> : <Redirect to="/login" />)} />
  );
};

export default CustomRoute;
