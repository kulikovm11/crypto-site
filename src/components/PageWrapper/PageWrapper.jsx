import { motion } from "framer-motion";

const PageWrapper = ({
  children,
  initialProps = { opacity: 0, y: -50 },   
  animateProps = { opacity: 1, y: 0 },      
  exitProps = { opacity: 0, y: 50 },        
  transitionProps = { duration: 0.4 }      
}) => {
  return (
    <motion.div
      initial={initialProps}
      animate={{ ...animateProps, transition: transitionProps }}
      exit={{ ...exitProps, transition: transitionProps }}
    >
      {children}
    </motion.div>
  );
};

export { PageWrapper };
