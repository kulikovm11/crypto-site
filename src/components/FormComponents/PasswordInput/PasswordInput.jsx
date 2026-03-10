import { useState } from "react";

import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";

import { FormErrorMessage } from "../../Helpers/FormErrorMessage";
import style from "../PasswordInput/password-input-style.module.css";

const PasswordInput = ({ register, errors, iconTop = 366}) => {
  const [showPassword, setShowPassword] = useState(false);
 

;
 
    
    
  return (
    <>
      <input
        type={showPassword ? "text" : "password"}
        placeholder="Password"
        className={style.input_style}
        {...register("password", {
          required: "Password is required!",
          minLength: {
            value: 6,
            message: "Password must be at least 6 characters",
          },
          pattern: {
            value: /^[A-Za-z0-9]+$/,
            message: "Password must contain only Latin letters and numbers",
          },
        })}
      />
      
      
      <span
        onClick={() => setShowPassword(!showPassword)}
        style={{
          position: "absolute",
          right: "10px",
          top: `${iconTop}px`,
          transform: "translateY(-50%)",
          cursor: "pointer",
          zIndex:'8'
        }}
      >
        {showPassword ? <VisibilityOffIcon /> : <VisibilityIcon />}
      </span>

      {errors.password && <FormErrorMessage text={errors.password.message} />}
    </>
  );
};

export { PasswordInput };
