import {useEffect} from 'react'

import { animate, motion, useMotionValue, useTransform } from 'framer-motion';

import style from '../Hero/hero-style.module.css'

import stratosphere from '../../assets/hero_img/stratosphere.png'
import atmosphere from '../../assets/hero_img/atmosphere.png'
import core from '../../assets/hero_img/core.png'
import blur from '../../assets/hero_img/Blur.png'
import ResponsiveButton from '../Helpers/ResponsiveButton';



const Hero = (props) => {

  const countries = useMotionValue(0);
  const investors = useMotionValue(0);
  const coins = useMotionValue(0);
  const volume = useMotionValue(0);


  const fCountries = useTransform(countries, v => Math.round(v)); // 100

  const fInvestors = useTransform(investors, v =>
    v >= 1_000_000 ? (v / 1_000_000).toFixed(0) + "M" : Math.round(v)
  ); 

  const fCoins = useTransform(coins, v => Math.round(v) + "+"); // 700+

  const fVolume = useTransform(volume, v =>
    v >= 1_000_000_000 ? (v / 1_000_000_000).toFixed(2) + "B" : Math.round(v)
  ); 


  useEffect(() => {
    const animations = [
      animate(countries, 100, { duration: 3 }),
      animate(investors, 30_000_000, { duration: 3 }),
      animate(coins, 700, { duration: 3 }),
      animate(volume, 1_540_000_000, { duration: 3 }),
    ];

    return () => animations.forEach(a => a.stop());
  }, []);
  
  return (
    <div className={style.hero_wrap}>

       <div className={style.text_part}>
            <h1 style={{color:'#F5F5F5'}} className={style.main_text}>Trade, Invest and Build Your <span style={{color:'#FFC107'}} >Future</span>!</h1>
            <h3>Safe Fast Stable Reliable</h3>
           

           <ResponsiveButton/>
            
       </div>

       <div className={style.planet}>
            <motion.img 
                src={stratosphere} 
                alt="" 
                className={style.strat} 
                initial={{ rotateZ: -15 }}
                animate={{ rotateZ: 0 }}
                transition={{ duration: .7 }}
                />
            <motion.img 
                src={atmosphere} 
                alt="" 
                className={style.atm} 
                initial={{ rotateZ: -10 }}
                animate={{ rotateZ: 0 }}
                transition={{ duration: .9 }}
                />
            <motion.img 
                src={core} 
                alt="" 
                className={style.core} 
                initial={{ rotateZ: -20 }}
                animate={{ rotateZ: 0 }}
                transition={{ duration: 1 }}
                />
            <motion.img 
                src={blur} 
                alt="" 
                className={style.blur_effect} 
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{
                duration: 4,
                scale: { type: "spring", visualDuration: .9, bounce: 0.5 },
                }}
                />
       </div>

       <div className={style.facts}>
  <div className={style.facts_card}>
    <motion.h4>{fCountries}</motion.h4>
    <span>Countries Covered</span>
  </div>

  <div className={`${style.facts_card} ${style.facts_card_border}`}>
    <motion.h4>{fInvestors}</motion.h4>
    <span>Global Investors</span>
  </div>

  <div className={`${style.facts_card} ${style.facts_card_border}`}>
    <motion.h4>{fCoins}</motion.h4>
    <span>Coins</span>
  </div>

  <div className={`${style.facts_card} ${style.facts_card_border}`}>
    <motion.h4>{fVolume}</motion.h4>
    <span>24H Trading Volume</span>
  </div>
</div>

    </div>
  );
};

export  {Hero};