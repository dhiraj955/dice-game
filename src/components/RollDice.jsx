import styled from "styled-components";

function RollDice({ currentDice, roleDice }) {
  return (
    <DiceContainer>
      <div className="dice" onClick={roleDice}>
        <img src={`/images/dice/dice_${currentDice}.png`} alt="" />
      </div>
      <p>Click on Dice to Roll</p>
    </DiceContainer>
  );
}

export default RollDice;

const DiceContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 48px;

  .dice {
    cursor: pointer;
  }

  p {
    font-size: 24px;
  }

  @media (max-width: 480px) {
    margin-top: 20px;
    img {
      width: 100px;
      height: 100px;
    }
    p {
      font-size: 16px;
    }
  }
`;
