import Card from "@mui/material/Card";
import CardActions from "@mui/material/CardActions";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";

export default function UserItem(props) {
  const { item } = props;

  return (
<Card
  sx={{
    width: { xs: "100%", sm: 300 },
    maxWidth: 345,
  }}>
  <CardMedia
    sx={{
      width: "100%",
      height: { xs: 180, sm: 270 },
      objectFit: "contain",
    }}
    image={item.avatar}/>
  <CardContent>
    <Typography gutterBottom variant="h6">
      {item.fullName}
    </Typography>
    <Typography variant="body2" color="text.secondary">
      ${item.price}
    </Typography>
  </CardContent>
</Card>
  );
}