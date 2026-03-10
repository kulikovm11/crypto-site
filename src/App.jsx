import {useState} from 'react';
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from 'framer-motion';


import { Header } from "./components/Header/Header";
import { Hero } from "./components/Hero/Hero";
import { Footer } from "./components/Footer/Footer";
import { LoginForm } from "./components/LoginForm/LoginForm";
import { SignUpForm } from "./components/SignUpForm/SignUpForm";
import { Verify } from "./components/Verify/Verify";
import { MarketPage } from './components/Market/MarketPage';
import { PageWrapper } from './components/PageWrapper/PageWrapper';

const App = () => {
  const location = useLocation();
  const [typeVerification, setTypeVerification] = useState('by_email')
  const [email, setEmail] = useState({email:'', password:''})
  const [phone, setPhone] = useState({mobilePhone:'', password:''})
  const [isUser, setIsUser] = useState(false)
 

console.log(phone.mobilePhone);



  return (
    <>
      <Header isUser={isUser}/>
      <AnimatePresence mode='wait'>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageWrapper initialProps={{ opacity: 0, x: 50 }}  animateProps={{ opacity: 1, x: 0 }} exitProps={{ opacity: 0, x: -50 }}><Hero/></PageWrapper>}/>


          <Route path="log_in" element={<PageWrapper><LoginForm setTypeVerification={setTypeVerification} email={email} setEmail={setEmail} phone={phone} setPhone={setPhone}/></PageWrapper>}/>
          <Route path="sign_up" element={<PageWrapper><SignUpForm setTypeVerification={setTypeVerification} email={email} setEmail={setEmail} phone={phone} setPhone={setPhone}/></PageWrapper>}/>
          <Route path="log_in/verify" element={<PageWrapper><Verify typeVerification={typeVerification} setTypeVerification={setTypeVerification} email={email} phone={phone} setIsUser={setIsUser}/></PageWrapper>} />
          <Route path="sign_up/verify" element={<PageWrapper><Verify typeVerification={typeVerification} setTypeVerification={setTypeVerification} email={email} phone={phone} setIsUser={setIsUser}/></PageWrapper>} />

           <Route path="market" element={<PageWrapper initialProps={{ opacity: 0, x: 50 }}  animateProps={{ opacity: 1, x: 0 }} exitProps={{ opacity: 0, x: -50 }}><MarketPage/></PageWrapper>}/>
        </Routes>
      </AnimatePresence>
      <Footer />
    </>
  );
};

export { App };
