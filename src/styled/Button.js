import styled from "styled-components";

export const Button = styled.button`
border-radius: 5px;
padding-top: 10px;
padding-right: 18px;
padding-bottom: 10px;
padding-left: 18px;
background: #000;
color: white;
width: 220px;
border: none;
font-size: 16px;
border: 1px solid transparent;
transition: 0.2s  ease-in ;

&:hover{
    background-color: white;
    color: #000;
    border: 1px solid black;
    transition: 0.1s  ease-in ;
    cursor: pointer;
}
`;

export const OutlineButton = styled(Button)`
background-color: white;
border: 1px solid black;
color: black;
&:hover{
    background-color: black;
    color: white;
    border: 1px solid transparent;
    cursor: pointer;
}
`;