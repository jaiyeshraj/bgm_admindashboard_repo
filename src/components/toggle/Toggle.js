import React from 'react';
import * as S from './toggle.styles';

const Toggle = ({ switchedOn, small, ...props }) => {
  return (
    <>
      <S.CustomSwitch small={small} checked={switchedOn} {...props} />
    </>
  );
};

export default Toggle;
