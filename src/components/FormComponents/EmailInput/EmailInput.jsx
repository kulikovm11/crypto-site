

import { FormErrorMessage } from "../../Helpers/FormErrorMessage";
import style from './email-input-style.module.css'

const EmailInput = ({ register, errors}) => {
  return (
    <>
   
    <input
      type="text"
      placeholder="Email Address"
      className={style.input_style}
      // onChange={(e) => setEmail(e.target.value)}
      {...register("emailRequired", {
        required: "Email is required!",
        pattern: {
          value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
          message: "Invalid email format",
        },
        minLength: { value: 5, message: "Too short!" },
        maxLength: { value: 20, message: "Too long!" },
      })}
    />
    {errors.emailRequired && <FormErrorMessage text={errors.emailRequired.message}/>}
  </> );
};

export { EmailInput };
