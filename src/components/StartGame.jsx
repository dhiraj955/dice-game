import React from "react";
import styled from "styled-components";
import { Button } from "../styled/Button";

function StartGame({ toggle }) {
  return (
    <Container>
      <div>
        <img src="/images/dices.png" alt="" />
      </div>
      <div className="content">
        <h1>Dice Game</h1>
        <Button onClick={toggle}>Play Now</Button>
      </div>
    </Container>
  );
}

export default StartGame;

const Container = styled.div`
  max-width: 1180px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 100vh;
  margin: 0 auto;
  padding: 0 20px;

  img {
    max-width: 100%;
    height: auto;
  }

  .content h1 {
    font-size: 96px;
    white-space: nowrap;
  }

  /* 📱 Mobile screens */
  @media (max-width: 768px) {
    flex-direction: column;
    justify-content: center;
    text-align: center;
    gap: 20px;

    .content h1 {
      font-size: 48px;
      white-space: normal;
    }

    img {
      width: 250px;
    }
  }

  /* 📱 Small phones */
  @media (max-width: 480px) {
    .content h1 {
      font-size: 36px;
    }

    img {
      width: 200px;
    }
  }
`;
