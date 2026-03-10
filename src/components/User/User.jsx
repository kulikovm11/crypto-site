import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import Badge from "@mui/material/Badge";
import NotificationsNoneIcon from "@mui/icons-material/NotificationsNone";

import style from "../User/user-style.module.css";
import userPhoto from "/userPhoto.png";

const User = () => {
  return (
    <div className={style.user_wrap}>
      <Box sx={{ color: "action.active" }}>
        <Badge color="error" variant="dot">
          <NotificationsNoneIcon
            sx={{ color: "#F5F5F5", transform: "scale(1.2)", cursor:'pointer' }}
          />
        </Badge>
      </Box>
      <Avatar alt="Remy Sharp" src={userPhoto} />
    </div>
  );
};

export { User };
