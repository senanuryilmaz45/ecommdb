import React from "react";
import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  CardActions,
  Button,
  Box,
} from "@mui/material";
import { useCart } from "../context/CartContext";
import { resolveImageUrl } from "../config";
import { Link } from "react-router-dom";

// İkonlar
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";

export default function ProductCard({ product }) {
  const { add } = useCart();

  const charcoalBlack = "#1A1A1B";
  const goldColor = "#c5a059";

  return (
    <Card
      sx={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        borderRadius: 0,
        border: "1px solid #eee",
        boxShadow: "none",
        transition: "all 0.3s ease",
        "&:hover": {
          transform: "translateY(-8px)",
          boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
        },
      }}
    >
      <Box sx={{ overflow: "hidden" }}>
        <CardMedia
          component="img"
          image={resolveImageUrl(product.imageUrl)}
          alt={product.name}
          sx={{
            height: 250,
            width: "100%",
            objectFit: "cover",
            transition: "transform 0.5s ease",
            "&:hover": { transform: "scale(1.08)" },
          }}
        />
      </Box>

      <CardContent sx={{ flexGrow: 1, p: 3 }}>
        <Typography
          gutterBottom
          variant="h6"
          component="div"
          sx={{ fontWeight: "bold", mb: 1 }}
        >
          {product.name}
        </Typography>

        <Typography
          variant="body2"
          color="text.secondary"
          sx={{
            overflow: "hidden",
            textOverflow: "ellipsis",
            display: "-webkit-box",
            WebkitLineClamp: 2,
            WebkitBoxOrient: "vertical",
            minHeight: "40px",
          }}
        >
          {product.description}
        </Typography>

        <Typography
          variant="h6"
          sx={{ mt: 2, fontWeight: "800", color: charcoalBlack }}
        >
          $
          {product.price.toLocaleString(undefined, {
            minimumFractionDigits: 2,
          })}
        </Typography>
      </CardContent>

      <CardActions sx={{ p: 2, pt: 0, justifyContent: "space-between" }}>
        <Button
          variant="contained"
          size="small"
          onClick={() => add(product)}
          startIcon={<ShoppingBagIcon />}
          sx={{
            bgcolor: "#333",
            color: "#fff",
            borderRadius: 0,
            fontWeight: "bold",
            px: 2,
            "&:hover": {
              bgcolor: "#333",
              color: goldColor,
            },
          }}
        >
          SEPETE EKLE
        </Button>
        <Button
          size="small"
          component={Link}
          to={`/products/${product.id}`}
          startIcon={<InfoOutlinedIcon />}
          sx={{
            color: charcoalBlack,
            borderRadius: 0,
            fontWeight: "bold",
            "&:hover": { color: goldColor },
          }}
        >
          İNCELE
        </Button>
      </CardActions>
    </Card>
  );
}
