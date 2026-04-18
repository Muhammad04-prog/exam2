import React from "react";
import Dialog from "@mui/material/Dialog";
import { Box, Button, Avatar, Typography } from "@mui/material";

export default function InfoModal(props) {
  const { openInfo, setOpenInfo, user } = props;

  return (
    <Dialog
      open={openInfo}
      onClose={() => setOpenInfo(false)}
      maxWidth="xs"
      fullWidth
      PaperProps={{
        sx: {
          borderRadius: "24px",
          overflow: "hidden",
          boxShadow: "0px 10px 40px rgba(0,0,0,0.2)",
        }
      }}
    >
      <Box sx={{
        height: "140px",
        background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
        position: "relative",
        display: "flex",
        justifyContent: "center"
      }}>
        <Avatar
          alt={user?.fullName || "User Avatar"}
          src={user?.avatar}
          sx={{
            width: 110,
            height: 110,
            position: "absolute",
            bottom: "-55px",
            border: "5px solid white",
            boxShadow: "0px 8px 20px rgba(0,0,0,0.15)",
            backgroundColor: "white"
          }}
        />
      </Box>
      <Box sx={{ mt: 9, px: 4, pb: 4, textAlign: "center" }}>
        <Typography variant="h5" fontWeight="800" sx={{ color: "#2d3748", mb: 0.5 }}>
          {user?.fullName}
        </Typography>
        <Typography variant="body2" sx={{ color: "#718096", mb: 4, fontWeight: "600", textTransform: "uppercase", letterSpacing: "1.5px", fontSize: "0.75rem" }}>
          {user?.status ? "Active Member" : "Inactive Member"}
        </Typography>
        <Button
          variant="contained"
          fullWidth
          sx={{
            borderRadius: "30px",
            textTransform: "none",
            fontWeight: "bold",
            fontSize: "16px",
            background: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
            color: "white",
            boxShadow: "0px 4px 15px rgba(102, 126, 234, 0.4)",
            py: 1.5,
            "&:hover": {
              boxShadow: "0px 6px 20px rgba(102, 126, 234, 0.6)",
              transform: "translateY(-2px)"
            },
            transition: "all 0.3s ease"
          }}
          onClick={() => setOpenInfo(false)}
        >
          Close Profile
        </Button>
      </Box>
    </Dialog>
  );
}
