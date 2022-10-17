import styled from 'styled-components';

export const BodyContainer = styled.div`
  transition: all 0.8s ease;
  padding-left: ${props => (props.toggled ? '75px' : '265px')};
`;

export const ChildContainer = styled.div`
  padding: 175px 30px 30px 30px;
`;
