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
// export const Title = styled.h2`
//   font-size: 16px;
//   font-weight: 500;
//   margin-bottom: 8px;
//   &.introTitle {
//     margin-bottom: -15px;
//   }

//   &.padding {
//     padding-top: 10px;
//   }
// `;
export const AddRitual = styled.div`
  background: #004b30;
  color: #fff;
  padding: 10px;
  height: 28px;
  width: 165px;
  border-radius: 10px;
  display: flex;
  cursor: pointer;
  align-items: center;
  justify-content: space-around;
  margin-bottom: 20px;
`;

export const CreateRitualContainer = styled.div`
  background: #fff;
  border-radius: 8px;
  padding: 25px;
`;

export const AddRitualButton = styled.div`
  padding-bottom: 20px;
  width: 100%;
  position: sticky;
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

// export const Button = styled.button`
//   border: 0;
//   color: #000;
//   font-weight: bold;
//   font-size: 16px;
//   margin-top: 30px;
//   width: 185px;
//   cursor: pointer;
//   border-radius: 10px;
//   padding: 16px;
//   background: #f2ead2;
//   transition: : all 0.3s ease 0s;
//   box-shadow:  0px 8px 15px rgba(0, 0, 0, 0.1);
//   &:hover {
//     color: #000;
//     background: #fff361;
//     transform: translateY(-7px);
//     box-shadow: 0px 15px 20px rgb(197 229 46 / 29%);
//   }
// `;

export const UploadRitual = styled.div`
  height: 7rem;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  border: 1px solid #f2ead2;
  border-radius: 10px;
`;

export const UploadImg = styled.img`
  height: 32px;
  cursor: pointer;
`;

export const Select = styled.select`
  color: #000000;
  font-size: 15px;
  font-weight: 400;
  border: 1px solid #f2ead2;
  width: 100%;
  background: #fff;
  padding: 12px;
  border-radius: 10px;
  outline: none;
  margin: 0 auto;
`;

// export const InputField = styled.div`
//   display: flex;
//   margin-left: 12px;
//   justify-content: center;
//   flex-direction: column-reverse;
//   &.InputField {
//     flex-direction: row;
//   }
// `;

export const Title1 = styled.h2`
  font-weight: 500;
  font-size: 16px;
  margin-bottom: -10px;
`;

export const ExerciseField = styled.button`
  width: 30px;
  color: #fff;
  border: 0;
  height: 30px;
  cursor: pointer;
  border-radius: 2px;
  &.removeExer {
    background: #c9252d;
    margin-right: 10px;
  }
  &.addExer {
    background: #004b30;
  }
`;

export const IntroControl = styled.button`
  border: 0;
  width: 70px;
  color: #fff;
  height: 30px;
  cursor: pointer;
  border-radius: 4px;
  &.removeIntro {
    background: #c9252d;
  }
  &.addIntro {
    background: #004b30;
    margin-bottom: 10px;
  }
`;

export const ErrorMessage = styled.p`
  color: red;
  font-size: 12px;
  margin-top: 5px;
`;

export const Pagination = styled.div`
  margin-top: 20px;
`;

export const RequireField = styled.span`
  font-size: 12px;
  color: red;
`;
