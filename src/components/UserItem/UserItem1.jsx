import { useState } from "react";
import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

export default function UserItem1({ item, onDelete, onEdit, onInfo }) {
  return (
    <Card
    sx={{
    width: { xs: "100%", sm: 300 },
    mx: "auto",
  }}>
  <CardMedia
    sx={{
      width: "100%",
      height: { xs: 180, sm: 200 },
      objectFit: "cover",
    }}
    image={item.avatar}/>
  <CardContent>
    <Typography variant="h6" fontSize={{ xs: 16, sm: 18 }}>
      {item.fullName}
    </Typography>
  </CardContent>
  <CardActions
    sx={{
      flexDirection: { xs: "column", sm: "row" },
      gap: 1,
    }}
  >
    <Button onClick={() => onInfo(item)} fullWidth>
      Info
    </Button>
    <Button onClick={() => onEdit(item)} fullWidth>
      Edit
    </Button>
    <Button color="error" onClick={() => onDelete(item.id)} fullWidth>
      Delete
    </Button>
  </CardActions>
</Card>
  );
}