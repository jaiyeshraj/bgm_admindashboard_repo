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
  border-radius: 6px;
  font-family: 'Inter';
  border: none;
  padding: 12px;
  margin-top: 38px;
  font-size: 16px;
`;
export const td = styled.td`
  border: 1px solid #dddddd;
  text-align: center;
  padding: 8px;
  font-size: 14px;
`;

export const tr = styled.tr`
  border: 1px solid #dddddd;
  padding: 5px;
  text-align: left;
  font-family: Inter;
  font-size: 18px;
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
