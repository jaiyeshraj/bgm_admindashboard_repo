import styled from 'styled-components';

export const loginContainer = styled.div`
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
`;

export const loginInnerContainer = styled.div`
  width: 400px;
  height: 500px;
  border-radius: 20px;
  height: auto;
  background: #0990a6;
  padding: 50px;
`;

export const LoginInputContainer = styled.div`
  console.log('%c [ oginInputContainer ]-20', 'font-size:13px; background:pink; color:#bf2c9f;', oginInputContainer)
  margin: 0 0 16px 0;
`;

export const CompanyLogo = styled.img`
  margin: auto 56px;
`;
export const CompanyLogoContainer = styled.div`
  display: flex;
  margin: 90px 100px 100px;
  justify-content: center;
`;
export const WelcomeHeading = styled.div`
  font-size: 32px;
`;

export const ForgotPassword = styled.div`
  font-size: 16px;
  color: var(--yellow);
  text-align: right;
  cursor: pointer;
`;

export const WelcomeSubHeading = styled.div`
  font-size: 16px;
  color: var(--whiteOpacity);
  line-height: 22px;
  margin: 12px 0 32px 0;
`;

export const LoginButtonContainer = styled.div`
  margin: 50px 0 0 0;
`;
export const LoginFillEmptySpaces = styled.div`
  height: calc(100vh - 800px);
`;

export const NoAccountContainer = styled.div`
  margin: 24px 0 50px 0;
  text-align: center;
`;

export const SignUpButton = styled.span`
  cursor: pointer;
  margin: 0 0 0 5px;
  color: var(--yellow);
`;
