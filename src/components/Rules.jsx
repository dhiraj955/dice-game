import React from "react";
import styled from "styled-components";

function Rules() {
  return (
    <RulesCont>
      <h2>How to play dice game</h2>
      <ul className="text">
        <li>Select any number</li>
        <li>Click on dice image</li>
        <li>
          After click on dice if selected number is equal to dice number you
          will get same point as dice
        </li>
        <li>If you get wrong guess then 2 point will be dedcuted</li>
      </ul>
    </RulesCont>
  );
}

export default Rules;

const RulesCont = styled.div`
  background-color: #fbf1f1;
  padding: 20px;
  max-width: 800px;
  margin: 0 auto;
  margin-top: 40px;
  border-radius: 10px;
  h2 {
    font-size: 24px;
  }

  .text {
    margin-top: 24px;
  }

  @media (max-width: 480px) {
    border-bottom-left-radius: 0;
    border-bottom-right-radius: 0;
  }
`;
