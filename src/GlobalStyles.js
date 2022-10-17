import { createGlobalStyle } from 'styled-components';

// Fonts

import Inter from 'assets/fonts/Inter-Regular.ttf';

const GlobalStyles = createGlobalStyle`

    :root {
        --overallBackground: #fff;
        --grey: #343A41;
        --yellow: #E5E16B;
    }
    @font-face {
        font-family: 'Inter';
        src: url(${Inter}) format('truetype')
    }

    body {
        margin: 0;
        padding: 0;
        min-width: 1024px;
        margin: auto;
        background: var(--overallBackground);
  
        font-family: Inter;
        font-weight: 500;
        overflow-x: hidden;
        -webkit-user-select: none;
        -moz-user-select: none;
        -ms-user-select: none;
        user-select: none;
    }
    * {
        box-sizing: border-box;
    }
`;

export default GlobalStyles;
