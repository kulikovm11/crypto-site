import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

import { EmailInput } from "../FormComponents/EmailInput/EmailInput";
import { PasswordInput } from "../FormComponents/PasswordInput/PasswordInput";
import { PhoneInput } from "../FormComponents/PhoneInput/PhoneInput";
import { FormButtons } from "../FormComponents/Buttons/FormButtons";
import { FormErrorMessage } from "../Helpers/FormErrorMessage";

import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ExpandMoreLess from "@mui/icons-material/ExpandLess";
import Checkbox from "@mui/material/Checkbox";
import { AnimatePresence, motion } from "framer-motion";

import style from "./sign-style.module.css";
import logo from "/LOGO.png";
import bg from "../../assets/form_img/bgV3.png";

const SignUpForm = ({setTypeVerification,setEmail,setPhone,email,phone,}) => {
  
  const [active, setActive] = useState("by_email");
  const [referral, setReferral] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isValid },
  } = useForm({
    defaultValues: {
      emailRequired: email?.email || "",
      password: email?.password || "",
      PhoneRequired: phone?.mobilePhone || "",
    },
    mode:'onChange'
  });

  const toggleOption = (option) => {
    setActive(option);
    setTypeVerification(option);
  };

  const onSubmit = (data) => {
    if (active === "by_email") {
      setEmail({
        email: data.emailRequired,
        password: data.password,
      });
    } else if (active === "by_phone") {
      setPhone(({
        password: data.password,
        mobilePhone: data.PhoneRequired, 
      }));
    }
    navigate("/sign_up/verify");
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
            <EmailInput register={register} errors={errors} />
          )}

          {/* Phone */}
          {active === "by_phone" && (
            <PhoneInput
              phone={phone}
              setPhone={setPhone}
              register={register}
              errors={errors}
              setValue={setValue}
            />
          )}

          {/* Password */}
          <PasswordInput register={register} errors={errors} iconTop={282} />
        </div>
        {/* DropDown */}

        <div className={style.referral_container}>
          <div className={style.referral_toggle}>
            <span
              className={style.referral_title}
              onClick={() => setReferral(!referral)}
            >
              Referral Code {referral ? <ExpandMoreLess /> : <ExpandMoreIcon />}
            </span>
          </div>
          <AnimatePresence>
            {referral && (
              <motion.div
                className={style.toggle_part}
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
              >
                <input type="text" className={style.referral_input} />
              </motion.div>
            )}
          </AnimatePresence>
          <div className={style.referral_toggle}>
            <span className={style.referral_check}>
              <Checkbox
                {...register("termsAccepted", {
                  required: "You must agree!",
                })}
                sx={{ color: "#BDBDBD", width: "24px", height: "24px" }}
              />
              By creating an account, I agree to Zyrix’s Terms and Privacy
              Policy
            </span>
          </div>
          {errors.termsAccepted && (
            <FormErrorMessage text={errors.termsAccepted.message} />
          )}
        </div>

        {/* Buttons */}
        <FormButtons isValid={isValid} typeDescription = 'Sign up'/>
      </form>

      <img src={bg} alt="bg" className={style.main_bg} />
    </div>
  );
};

export { SignUpForm };
