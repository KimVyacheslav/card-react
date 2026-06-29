import {createGlobalStyle} from "styled-components";

export const GlobalStyles = createGlobalStyle`
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@500;700&display=swap');
	
  :root {
    --font-family: "Inter", sans-serif;
  }
  
  *,
  *::before,
  *::after {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
    border: none;
    list-style: none;
  }
  
  body {
    font-family: var(--font-family);
    background-color: #fafafa;
    color: #1f2626;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 100vh;
    background-color: #f5f5f5;
  }
`;