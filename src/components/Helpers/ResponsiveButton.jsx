import { useState, useEffect } from 'react';
import Button from './Button';
import ButtonMobile from './Button_mobile';

const ResponsiveButton = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 480);
  

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 480 || window.innerWidth <= 768);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return isMobile ? <ButtonMobile /> : <Button />;
};

export default ResponsiveButton;
