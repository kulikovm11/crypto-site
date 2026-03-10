import { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import {FormErrorMessage} from "../Helpers/FormErrorMessage"

import style from '../Verify/verify-style.module.css'
import logo from '/LOGO.png'
import back from '../Verify/Vector.png'

const verifyCode = '121212'

const Verify = ({ typeVerification, setTypeVerification, email, phone, setIsUser }) => {
  const inputsRef = useRef([]);
  const navigate = useNavigate();
  
  const [time, setTime] = useState(50);
  const [canResend, setCanResend] = useState(false);
  const [code, setCode] = useState(Array(6).fill(""))
  const [isWrongCode,setIsWrongCode] = useState(false)

  const getBack = () => {
    navigate(-1);
    setTypeVerification('by_email');
  };


  useEffect(() => {
    if (time === 0) {
      setCanResend(true);
      return;
    }

    const interval = setInterval(() => {
      setTime(prev => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [time]);

  const handleResend = () => {
    if (!canResend) return;
    setTime(50);
    setCanResend(false);

  };

  const handleChange = (e, idx) => {
  const val = e.target.value;
  if (!/^\d*$/.test(val)) return;

  const digit = val.slice(-1);

  const newCode = [...code];
  newCode[idx] = digit;
  setCode(newCode);

  if (digit && idx < inputsRef.current.length - 1) {
    inputsRef.current[idx + 1].focus();
  }
};

useEffect(() => {
  if (code.every(d => d !== "")) {
    const enteredCode = code.join("");

    if (enteredCode === verifyCode) {
      setIsWrongCode(false);
      setIsUser(true)
      navigate("/");
    } else {
      setIsWrongCode(true);
      
    }
  }
}, [code]);


  const handleKeyDown = (e, idx) => {
    if (e.key === "Backspace" && !e.target.value && idx > 0) {
      inputsRef.current[idx - 1].focus();
    }
  };

  const formattedTime = time < 10 ? `0${time}` : time;


  return (
    <div className={style.verify_wrap}>
      <div className={style.code_container}>

        <div className={style.v_top}>
          <img src={back} className={style.v_back_btn} alt="back" onClick={getBack} />
          <img src={logo} alt="logo" style={{ marginLeft: '147px' }} />
        </div>

        <div className={style.v_mid}>
          <h2>{typeVerification === "by_email" ? 'Email verification code' : 'Phone verification code'}</h2>
          <p>Please enter the verification code sent to <span style={{ color: '#FFC107' }}>{typeVerification === "by_email" ? `${email.email}` : `${phone.mobilePhone}`}</span></p>
        </div>

        <div className={style.v_inputs}>
          {Array.from({ length: 6 }).map((_, idx) => (
            <input
              key={idx}
              className={`${style.positive_input} ${isWrongCode ? style.error_input : ''}`}
              type="text"
              inputMode="numeric"
              maxLength={1}
              ref={el => (inputsRef.current[idx] = el)}
              onChange={e => {handleChange(e, idx)}}
              onKeyDown={e => handleKeyDown(e, idx)}
            />
          ))}
        </div>

        <div className={style.v_bottom}>
          
          {isWrongCode? <span style={{ color: '#D32F2F' }}>The code you entered is incorrect</span> : <span style={{ color: '#FFC107' }}>Didn’t receive ?</span>}
          
          <div style={{ width: '109px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: '#BDBDBD' }} id="timer">00:{formattedTime}</span>
            <span
              style={{ color: canResend ? '#FFC107' : '#6F6F6F', cursor: canResend ? 'pointer' : 'default' }}
              onClick={handleResend}
            >
              Resend
            </span>
          </div>
        </div>

        

      </div>
    </div>
  );
};

export { Verify };
