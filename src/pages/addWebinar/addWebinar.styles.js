import styled, { createGlobalStyle } from 'styled-components';

export const EditInputContainer = styled.div`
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

export const FormContainer = styled.div`
  margin: 20px;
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

export const FormInput = styled.div`
  left: 15%;
  top: 5px;
}
`;
export const UploadContent = styled.div`
  display: flex;
  height: 8rem;
  justify-content: center;
  border-radius: 10px;
  align-items: center;
  position: relative;
  border: 1px dashed #ced4da;
  flex-direction: column;
  width: 20%;
`;

export const UploadContentImg = styled.img`
  height: 35px;

  cursor: pointer;
`;
export const head = styled.h1`
  font-size: 18px;
  font-family: Inter;
  font-weight: 100;
`;

export const EditInnerContainer = styled.div`
  width: 50%;
  position: relative;
  top: -80px;
  height: 550px;
  background: white;
  padding: 50px;
  border-radius: 1rem;
`;
export const Form = styled.form`
  background: white;
  margin-top: 50px;
`;
export const editInputContainers = styled.div`
  color: white;
  margin: 35px 0px;
`;
export const ErrorMessage = styled.p`
  font-size: 12px;
  color: red;
  margin-top: 5px;
`;

export const Title = styled.h2`
  font-size: 16px;
  font-weight: 500;
  margin-bottom: 8px;
  &.introTitle {
    margin-bottom: -15px;
  }

  &.padding {
    padding-top: 10px;
  }
`;

export const IntroControl = styled.button`
  border: 0;
  width: 70px;
  color: #fff;
  height: 30px;
  cursor: pointer;
  border-radius: 4px;
  margin-top: 50px;
  margin-right: 6px;
  &.removeIntro {
    background: #c9252d;
  }
  &.addIntro {
    background: #0990a6;
    margin-bottom: 10px;
  }
`;

export const RequireField = styled.span`
  font-size: 12px;
  color: red;
`;
export const UploadContentImage = styled.img`
  height: 35px;
  cursor: pointer;
  position: absolute;
`;
export const UploadContentImagePlayer = styled.img`
  width: 50%;
  cursor: pointer;
  height: 50%;
`;
export const DatePickerWrapperStyles = createGlobalStyle`
  .date_picker.full-width {
    width: 100%;
    input[type="text" i]{
      padding: 8px;
      border-radius: 8px;
    border: 1px solid grey;
    font-size: 16px;
    }
}
`;
export const CheckBox = styled.input`
  opacity: 0;
  z-index: 1;
  border-radius: 15px;
  width: 42px;
  height: 26px;
  &:checked + ${CheckBoxLabel} {
    background: #4fbe79;
    &::after {
      background: #4fbe79;
      content: '';
      display: block;
      border-radius: 50%;
      width: 18px;
      height: 18px;
      margin-left: 21px;
      transition: 0.2s;
    }
  }
`;
export const CheckBoxWrapper = styled.div`
  position: relative;
`;
export const CheckBoxLabel = styled.label`
  position: absolute;
  top: 0;
  left: 0;
  width: 42px;
  height: 26px;
  border-radius: 15px;
  background: #bebebe;
  cursor: pointer;
  &::after {
    content: '';
    display: block;
    border-radius: 50%;
    width: 18px;
    height: 18px;
    margin: 3px;
    background: #ffffff;
    box-shadow: 1px 3px 3px 1px rgba(0, 0, 0, 0.2);
    transition: 0.2s;
  }
`;
export const Head = styled.h1`
  font-size: 18px;
  font-family: Inter;
  font-weight: 100;
`;
