import { useState } from "react";
import {useNavigate } from 'react-router-dom'
import {useForm} from 'react-hook-form'



import { EmailInput } from "../FormComponents/EmailInput/EmailInput";
import { PasswordInput } from "../FormComponents/PasswordInput/PasswordInput";
import { PhoneInput } from "../FormComponents/PhoneInput/PhoneInput";

import style from "./form-style.module.css";
import logo from "/LOGO.png";
import bg from "../../assets/form_img/bgV3.png";

import { FormButtons } from "../FormComponents/Buttons/FormButtons";



const LoginForm = ({setTypeVerification, email, setEmail, phone, setPhone}) => {

  const [active, setActive] = useState("by_email");
 


  const {register, handleSubmit, formState:{errors, isValid}} = useForm({
    defaultValues:{
      emailRequired:email.email || '',
      password:email.password || '',
      PhoneRequired:phone.mobilePhone || ''
    },
    mode:'onChange'
  })

const navigate = useNavigate()

  const toggleOption = (option) => {
    setActive(option);
    setTypeVerification(option)
  };

  const onSubmit = (data) => {
  if (active === "by_email") {
    setEmail({
      email: data.emailRequired,
      password: data.password
    });
  } else if (active === "by_phone") {
  setPhone(({
    mobilePhone: data.PhoneRequired,
    password: data.password
  }));
}

  navigate(active === "by_email" ? "/log_in/verify" : "/log_in/verify");
};



  return (
    <div className={style.form_wrap}>
      <form className={style.form_container} onSubmit={handleSubmit(onSubmit)}>
        <img src={logo} alt="logo" className={style.logo} />

        {/* Toggle Email/Phone */}
        <div className={style.toggle_btn}>
          <div
            className={`${style.choice_btn} ${
              active === "by_email" ? style.active_choice : ""
            }`}
            onClick={() => toggleOption("by_email")}
          >
            <span>Email</span>
          </div>
          <div
            className={`${style.choice_btn} ${
              active === "by_phone" ? style.active_choice : ""
            }`}
            onClick={() => toggleOption("by_phone")}
          >
            <span>Phone number</span>
          </div>
        </div>

        <div className={style.inputs_container}>
          {/* Email */}
          {active === "by_email" && (
            <EmailInput 
              register={register} 
              errors={errors}
              />
          )}
          
          

          {/* Phone */}
          {active === "by_phone" && <PhoneInput phone={phone} setPhone={setPhone} register={register} errors={errors}/>}

          {/* Password */}

         
            <PasswordInput register={register} errors={errors} />
        </div>

      

        <FormButtons isValid={isValid} typeDescription='Log in'/>

      </form>

      <img src={bg} alt="bg" className={style.main_bg} />
    </div>
  );
};

export { LoginForm };
