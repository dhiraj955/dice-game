import React from "react";
import styled from "styled-components";

function TotalScore({ score }) {
  return (
    <ScoreContainer>
      <h1>{score}</h1>
      <p>Total Score</p>
    </ScoreContainer>
  );
}

export default TotalScore;

const ScoreContainer = styled.div`
  max-width: 200px;
  text-align: center;
  border: 2px solid black;
  padding: 10px;
  border-radius: 5px;
  h1 {
    font-size: 100px;
    line-height: 100px;
  }
  p {
    font-size: 24px;
    font-weight: 500px;
  }

  @media (max-width: 480px) {
    margin: 0 auto;

    h1 {
      font-size: 50px;
      line-height: 50px;
    }
    p {
      font-size: 18px;
    }
  }
`;
