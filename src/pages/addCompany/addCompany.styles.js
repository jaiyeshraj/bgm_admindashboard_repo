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
  margin: 35px 0px;
`;
export const FormContainer = styled.div`
  margin: 20px;
`;
export const LabelDiv = styled.div`
  top: 35px;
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
  width: fit-content;
  padding: 10px;
`;

export const UploadContentImg = styled.img`
  height: 30px;
  width: 100%;
  height: 100%;
  padding: 0;
  margin: 0;
  cursor: pointer;
  border-radius: 12px;
`;
export const Head = styled.h1`
  font-size: 18px;
  font-family: Inter;
  font-weight: 100;
  color: black;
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
export const UploadContentImage = styled.img`
  height: 35px;
  opacity: 0.4;
  cursor: pointer;
  position: absolute;
`;
export const UploadContentImagePlayer = styled.img`
  // width: 50%;
  cursor: pointer;
  // height: 50%;
`;
export const uploadContent = styled.div`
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
export const head = styled.h1`
  font-size: 18px;
  font-family: Inter;
  font-weight: 100;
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
