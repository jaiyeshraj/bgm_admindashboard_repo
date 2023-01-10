import styled from 'styled-components';

export const LoginContainer = styled.div`
  height: 100vh;
  display: flex;
  align-items: center;
  background: #999ca0;
  justify-content: center;
`;

export const LoginInnerContainer = styled.div`
  width: 450px;

  // padding: 50px;
  padding: 35px 50px 50px 50px;
  border-radius: 1rem;
  background: linear-gradient(180deg, rgba(16, 16, 16, 0.0001) -19.09%, #101010 100%);
`;

export const InputField = styled.div`
  margin-bottom: 12px;
  font-size: 16px;
`;

export const LoginImage = styled.div`
  padding-top: 50px;
  text-align: center;
`;

export const TitleText = styled.h2`
  margin-top: 30px;
  margin-bottom: 60px;
  text-align: center;
  color: #ddd9d9;
`;

export const Button = styled.button`
border: 0;
color: #fff;
width: 100%;
cursor: pointer;
margin-top: 30px;
border-radius: 12px;
background: #0990A6;
padding: 16px 12px;
font-size: 16px;
font-family: 'Inter';
'&:hover': {
  background-color: #0990A6;
},
`;

export const ErrorMessage = styled.p`
  color: red;
  font-size: 16px;
`;

export const forgetPassword = styled.p`
  color: red;
  font-size: 16px;
  display: flex;
  justify-content: flex-end;
  margin-top: 25px;
  margin-bottom: 0px;
  margin-right: 5px;
  cursor: pointer;
`;
export const ResentOtp = styled.p`
  text-align: center;
  color: #ccc;
  margin-top: 20px;
  font-size: 14px;
  cursor: pointer;
  text-decoration: underline;
`;
