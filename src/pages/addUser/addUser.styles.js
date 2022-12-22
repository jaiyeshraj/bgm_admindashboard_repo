import styled from 'styled-components';

export const Heading = styled.h1`
  font-family: Inter;
  font-weight: normal;
  color: black;
  font-size: 30px;
`;
export const FormContainer = styled.div`
  margin: 20px;
`;

export const EditInnerContainer = styled.div`
  // width: 370px;
  width: 50%;
  position: relative;
  top: -80px;
  height: 550px;
  background: white;
  padding: 50px;
  border-radius: 1rem;
  // border: 2px solid var(--primary);
`;
export const EditInputContainer = styled.div`
  color: white;
  margin: 35px 0px;
`;
export const Button = styled.button`
border: 0;
color: #fff;
width: 10%;
cursor: pointer;
margin-top: 30px;
border-radius: 8px;
background: #0990A6;
padding: 8px 8px;
font-size: 16px;
font-family: 'Inter';
'&:hover': {
  background-color: #0990A6;
},
`;
export const Form = styled.form`
  // margin-top: 5rem;
  background: white;
  margin-top: 50px;
`;
export const ErrorMessage = styled.p`
  font-size: 12px;
  color: red;
  margin-top: 5px;
`;
export const title = styled.h2`
  margin-bottom: 8px;
  font-weight: 500;

  font-size: 18px;
  color: #000;
  &.firstTitle {
    margin-top: -10px;
  }
  &.title {
    margin-bottom: -15px;
  }

  font-family: Inter;
`;
export const DropInputContainer = styled.div`
  color: black;
  margin: 20px 0px;
`;
export const Title = styled.h2`
  margin-bottom: 8px;
  font-weight: 500;

  font-size: 18px;
  color: #000;
  &.firstTitle {
    margin-top: -10px;
  }
  &.title {
    margin-bottom: -15px;
  }

  font-family: Inter;
`;
export const dropInputContainer = styled.div`
  color: black;
  margin: 20px 0px;
`;
export const Head = styled.h1`
  font-size: 18px;
  font-family: Inter;
  font-weight: 100;
  color: black;
`;
