import styled from "styled-components";

const arrayNumber = [1, 2, 3, 4, 5, 6];

const NumberSelector = ({
  selectedNumber,
  setSelectedNumber,
  error,
  setError,
}) => {
  console.log(selectedNumber);

  const numberSelectorHandle = (number) => {
    setSelectedNumber(number);
    setError("");
  };
  return (
    <Numberselect>
      <p className="error">{error}</p>
      <div className="flex">
        {arrayNumber.map((number) => (
          <Box
            isSelected={number === selectedNumber}
            key={number}
            onClick={() => numberSelectorHandle(number)}
          >
            {number}
          </Box>
        ))}
      </div>
      <p>Select Number</p>
    </Numberselect>
  );
};

export default NumberSelector;

const Numberselect = styled.div`
  display: flex;
  flex-direction: column;
  align-items: end;
  .flex {
    display: flex;
    gap: 24px;
  }
  p {
    font-size: 24px;
    font-weight: 700px;
  }
  .error {
    color: red;
    margin-bottom: 5px;
  }
  @media (max-width: 480px) {
    align-items: center;
    margin: 0 auto;
    p {
      font-size: 16px;
    }
  }
`;

const Box = styled.div`
  height: 72px;
  width: 72px;
  border: 1px solid black;
  display: grid;
  place-items: center;
  font-size: 24px;
  font-weight: 700;
  background-color: ${(props) => (props.isSelected ? "black" : "white")};
  /* color: ${(props) => (props.isSelected ? "white" : "black")}; or */
  color: ${(props) => (!props.isSelected ? "black" : "white")};

  /* 📱 Small phones */
  @media (max-width: 480px) {
    height: 30px;
    width: 30px;
    font-size: 16px;
  }
`;
