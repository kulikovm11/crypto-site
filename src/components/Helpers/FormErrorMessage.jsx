import { AnimatePresence, motion } from "framer-motion";
import ReportGmailerrorredIcon from '@mui/icons-material/ReportGmailerrorred';

const FormErrorMessage = ({ text }) => {
  return (
    <AnimatePresence >
      {text && (
        <motion.div
          key="error-message"
          style={{
            width: "100%",
            height: "50px",
            backgroundColor: "#322A11",
            borderRadius: "32px",
            color: "#FFC571",
            display: "flex",
            alignItems: "center",
            paddingLeft: "15px",
            boxSizing: "border-box",
            position: "absolute",
            zIndex:"10"
          }}
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10  }}
          transition={{ duration: 0.25 }}
        >
          <ReportGmailerrorredIcon sx={{paddingRight:'10px'}}/> {text}
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export { FormErrorMessage };
