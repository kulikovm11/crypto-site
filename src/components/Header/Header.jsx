import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {Link, NavLink} from 'react-router-dom'

import style from '../Header/header-style.module.css';
import logo from '/LOGO.png';
import { User } from '../User/User';

const Header = ({isUser}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null); 

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };


  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 769 && menuOpen) {
        setMenuOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [menuOpen]);

 
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuOpen && menuRef.current && !menuRef.current.contains(event.target) &&
          !event.target.closest(`.${style.burger}`)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [menuOpen]);

  return (
    <header className={style.header}>
      <div className={style.menu}>
        <Link to="/"><img src={logo} alt="Logo" /></Link>

        <ul className={style.menu_list}>
          <motion.li whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}><NavLink  style={({ isActive }) => ({color: isActive ? "#FFC107" : "#BDBDBD",textDecoration: "none",})} to="market">Market</NavLink></motion.li>
          <motion.li whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>Spot</motion.li>
          <motion.li whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>Support</motion.li>
          <motion.li whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>Learn</motion.li>
        </ul>
      </div>

      {isUser?<User/> : <div className={style.tools}>
        <Link to="/sign_up"><motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} className={style.signup_btn}>
          Sign up
        </motion.button></Link>

        <Link to="/log_in"><motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} className={style.login_btn}>
          Log in
        </motion.button></Link>
      </div>}

      

      <div className={style.burger} onClick={toggleMenu}>
        <div></div>
        <div></div>
        <div></div>
      </div>

      
      <motion.div
        ref={menuRef}
        className={`${style.mobile_menu} ${menuOpen ? style.show : ''}`}
      >
        <ul className={style.mobile_menu_list}>
          <motion.li whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>Market</motion.li>
          <motion.li whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>Spot</motion.li>
          <motion.li whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>Support</motion.li>
          <motion.li whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }}>Learn</motion.li>
          <motion.li whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }} style={{ color: '#FFC107' }}>Sign up</motion.li>
          <motion.li whileHover={{ scale: 1.05 }} transition={{ duration: 0.2 }} style={{ color: '#F5F5F5' }}>Log in</motion.li>
        </ul>
      </motion.div>
    </header>
  );
};

export { Header };
