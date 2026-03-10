import styled from 'styled-components';
import { useNavigate } from 'react-router-dom';

const ButtonMobile = () => {
  const navigate = useNavigate()
  const handleNavigate = () => {
    navigate("market")
  }
  return (
    <StyledWrapper>
      <button onClick={handleNavigate}>
        <span>Start Trading</span>
      </button>
    </StyledWrapper>
  );
}

const StyledWrapper = styled.div`
  button {
   display: inline-block;
   border-radius: 32px;
   background-color: #FFC107;
   border: none;
   color: #141414;
   text-align: center;
   font-size: 17px;
   padding: 16px;
   width: 230px;
   height:66px;
   transition: all 0.5s;
   cursor: pointer;
   margin: 5px;
   font-weight: 600;
   z-index: 5;
  }

  button span {
   cursor: pointer;
   display: inline-block;
   position: relative;
   transition: 0.5s;
  }

  button span:after {
   content: '»';
   position: absolute;
   opacity: 0;
   top: 0;
   right: -15px;
   transition: 0.5s;
  }

  button:hover span {
   padding-right: 15px;
  }

  button:hover span:after {
   opacity: 1;
   right: 0;
  }`;

export default ButtonMobile;
