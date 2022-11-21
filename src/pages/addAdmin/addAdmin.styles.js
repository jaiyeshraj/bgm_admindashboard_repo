import styled from 'styled-components';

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

export const Heading = styled.h1`
  font-family: Inter;
  font-weight: normal;
  color: black;
  font-size: 30px;
`;
export const InputField = styled.div`
  margin-bottom: 20px;
  font-size: 16px;
`;

export const EditInputContainer = styled.div`
  color: white;
  margin: 20px 0px;
`;
export const FormContainer = styled.div`
  margin: 20px;
`;
export const LabelDiv = styled.div`
  position: relative;
  top: 35px;
`;
export const FormInput = styled.div`
 

  position: relative;
  left: 15%;
  top: 5px;
}
`;
export const ErrorMessage = styled.p`
  font-size: 12px;
  color: red;
  margin-top: 5px;
`;

export const Form = styled.form`
  background: white;
  margin-top: 50px;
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
