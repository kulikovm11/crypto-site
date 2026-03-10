

import style from '../Buttons/btns-style.module.css'
import google from "../../../assets/form_img/Google.png";

const FormButtons = ({isValid, typeDescription}) => {
  return (
     <div className={style.btns_container}>
          <button
              type="submit"
              className={isValid ? style.login_btn : style.login_btn_disabled}
              
            >
              {typeDescription} to your account
          </button>

          <button className={style.continue_btn}type="submit" >Continue with<img src={google} alt="google" style={{ width: "25px", height: "25px", marginLeft: "10px" }}/></button>
        </div>
  );
};

export  {FormButtons};