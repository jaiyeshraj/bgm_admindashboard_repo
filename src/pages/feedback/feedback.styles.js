// import styled from 'styled-components';

// export const FeedbackContainer = styled.div`
//   border: 1px solid rgb(144 202 249 / 31%);
//   border-radius: 8px;
//   background: #fff;
//   padding: 20px;
// `;
// export const FeedbackCard = styled.div`
//   border: 1px solid #ecf3fa;
//   padding: 10px 15px;
// `;

// export const FeedbackReply = styled.div`
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
// `;
// export const FeedbackUserName = styled.h2`
//   font-size: 16px;
//   font-weight: 400;
// `;
// export const ReplyButton = styled.button`
//   height: 25px;
//   cursor: pointer;
//   border: none;
//   background: #0990a6;
//   color: #fff;
// `;
// export const FeedbackUserText = styled.span`
//   font-size: 12px;
//   color: #686868;
// `;
// export const FeedbackUserEmail = styled.h2`
//   font-size: 0.775rem;
//   font-weight: 400;
//   margin-top: -5px;
//   color: #404040;
// `;
// export const ModalContainer = styled.div`
//   z-index: 9999;
//   position: fixed;
//   border-radius: 10px;
//   background-color: #fff;
//   transform: translate(-50%, -50%);
//   width: 500px;
//   height: 280px;
//   padding: 10px 30px 30px 30px;
//   top: 50%;
//   left: 50%;
// `;
// export const InnerContainer = styled.div`
//   display: flex;
//   align-items: center;
//   justify-content: space-between;
// `;
// export const PopupHeading = styled.h2`
//   text-align: center;
//   margin-bottom: 35px;
//   font-weight: 500;
// `;
// export const Close = styled.div`
//   font-size: 25px;
//   cursor: pointer;
// `;
// export const ButtonDiv = styled.div`
//   margin-top: 20px;
// `;
// export const SendBtn = styled.button`
//   display: flex;
//   background: #0990a6;
//   cursor: pointer;
//   border-radius: 6px;
//   padding: 14px 40px;
//   border: none;
//   font-size: 15px;
//   color: #fff;
//   align-items: center;
// `;

import styled from 'styled-components';

export const buttonContainer = styled.div`
  display: flex;
  justify-content: space-between;
  margin: 20px 20px 30px 0px;
`;

export const button = styled.button`
  background-color: #0990a6;
  color: white;
  height: 40px;
  border-radius: 5px;
  font-family: 'Inter';
  margin-top: 46px;
`;
export const td = styled.td`
  border: 1px solid #dddddd;
  text-align: center;
  padding: 8px;
  font-size: 16px;
`;

export const tr = styled.tr`
  border: 1px solid #dddddd;
  padding: 5px;
  text-align: left;
  font-family: Inter;
  font-size: 20px;
`;

export const th = styled.th`
  text-align: center;
  border: 1px solid #dddddd;
  padding: 8px;
  font-family: Inter;
  background-color: #0990a6;
  color: #fff;
`;

export const table = styled.table`
  border-collapse: collapse;
  font-family: Inter;
  width: 100%;
  margin-top: 40px;
`;
export const actionDiv = styled.div`
  cursor: pointer;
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
  width: 50%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: absolute;
  top: 43%;
`;
export const Pagination = styled.div`
  margin-top: 20px;
`;
