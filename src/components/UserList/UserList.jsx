import React, { useState } from "react";
import UserItem from "../UserItem/UserItem";
import { Box, Button } from "@mui/material";

import logo from "../../assets/images/Frame 570.png";
import logo1 from "../../assets/images/Frame 571.png";
import logo2 from "../../assets/images/Frame 570 (1).png";
import logo3 from "../../assets/images/Frame 570 (2).png";

export default function UserList() {
  const [users] = useState([
    {
      fullName: "HAVIT HV-G92 Gamepad",
      status: false,
      avatar: logo,
      price: "159.15",
      id: "4",
    },
    {
      fullName: "AK-900 Wired Keyboard",
      status: false,
      avatar: logo1,
      price: "585.77",
      id: "5",
    },
    {
      fullName: "IPS LCD Gaming Monitor",
      status: true,
      avatar: logo2,
      price: "5.39",
      id: "7",
    },
    {
      fullName: "S-Series Comfort Chair",
      status: false,
      avatar: logo3,
      price: "4.01",
      id: "8",
    },
  ]);

  return (
    <>
    <Box
  sx={{
    display: "flex",
    flexWrap: "wrap",
    gap: "20px",
    justifyContent: "center",
    px: { xs: 2, sm: 3, md: 5 },
  }}
>
  {users.map((item) => (
    <UserItem key={item.id} item={item} />
  ))}
</Box>
<Button
  variant="contained"
  sx={{
    backgroundColor: "#DB4444",
    mt: 5,
    display: "block",
    mx: "auto",
    width: { xs: "90%", sm: "300px" },
  }}
>
  View All Products
</Button>
    </>
  );
}