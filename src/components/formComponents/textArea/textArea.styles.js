import styled from 'styled-components';

export const TextAreaContainer = styled.div`
  display: flex;
  flex-direction: row;
`;

export const CustomTextArea = styled.textarea`
  resize: none;
  width: 100%;
  border-radius: 10px;
  border: ${props => {
    if (props.error) return '1px solid red';
    else if (props.filled) return 'none';
    else return '1px solid #f2ead2';
  }};
  color: #000000;
  font-family: ReadexPro;
  padding: 12px 15px;
  outline: none;
  height: 5.5rem;
  margin-top: 10px;
  ::placeholder {
    opacity: 0.5;
  }

  ::focus {
    border: 1px solid #e5e16b87;
    box-shadow: rgb(144 202 249 / 25%) 0 0 0 0.2rem;
    outline: none;
  }

  ::focus-visible {
    border: none;
    overflow: hidden;
    outline: none;
  }
`;
