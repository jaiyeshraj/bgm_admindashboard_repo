import styled from 'styled-components';

export const button = styled.button`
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
  width: 20%;
`;

export const UploadContentVideo = styled.img`
  height: 35px;
  opacity: 0.4;
  cursor: pointer;
  position: absolute;
`;

export const UploadContentVideoPlayer = styled.video`
  width: 100%;
  cursor: pointer;
`;
export const Head = styled.h1`
  font-size: 18px;
  font-family: Inter;
  font-weight: 100;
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
