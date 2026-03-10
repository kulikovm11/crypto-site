

import style from '../Footer/footer-style.module.css'

import logo from '/LOGO.png'
import line from '../../assets/footer_img/Vector 900.png'
import inst from '../../assets/footer_img/inst.png'
import fb from '../../assets/footer_img/fb.png'
import x from '../../assets/footer_img/x.png'
import lin from '../../assets/footer_img/in.png'
import tg from '../../assets/footer_img/tg.png'




const Footer = (props) => {
  return (
    <footer className={style.footer_wrap}>

       <div className={style.f_top}>
            <img src={logo} alt="logo" />
            <img src={line} alt="line" className={style.line}/>
            <div className={style.socials}>
                <img src={inst} alt="inst" />
                <img src={fb} alt="fb" />
                <img src={x} alt="x" />
                <img src={lin} alt="in" />
                <img src={tg} alt="tg" />
            </div>
        
       </div>

       <div className={style.copy}>
            <span>Copy Right 2013-2025 Zyrix lnc. All Rights Reserved.</span>
       </div>

    </footer>
  );
};

export  {Footer};