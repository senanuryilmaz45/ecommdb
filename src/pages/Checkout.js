import React from "react";
import { useCart } from "../context/CartContext";
import {
  Container,
  Typography,
  Box,
  Grid,
  Button,
  Divider,
  CardMedia,
  IconButton,
  Paper,
  Stack,
  alpha,
} from "@mui/material";
import { Link } from "react-router-dom";
import { resolveImageUrl } from "../config";
import ShoppingBagOutlinedIcon from "@mui/icons-material/ShoppingBagOutlined";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";

export default function Checkout() {
  const { items, add, decrement, remove, clear } = useCart();
  const gold = "#c5a059"; //
  const charcoal = "#1a1a1a";

  const totalPrice = items.reduce(
    (sum, it) => sum + Number(it.price) * (it.quantity || 1),
    0
  );

  if (items.length === 0) {
    return (
      <Container maxWidth="md" sx={{ py: 15, textAlign: "center" }}>
        <ShoppingBagOutlinedIcon sx={{ fontSize: 80, color: "#eee", mb: 2 }} />
        <Typography
          variant="h4"
          sx={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 700,
            mb: 2,
          }}
        >
          Sepetiniz Boş
        </Typography>
        <Button
          variant="contained"
          component={Link}
          to="/products"
          sx={{ bgcolor: charcoal, borderRadius: 0 }}
        >
          ALIŞVERİŞE BAŞLA
        </Button>
      </Container>
    );
  }

  return (
    <Box sx={{ bgcolor: "#fcfcfc", minHeight: "90vh", py: 8 }}>
      <Container maxWidth="lg">
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{ mb: 5 }}
        >
          <Typography
            variant="h3"
            sx={{ fontFamily: "'Playfair Display', serif", fontWeight: 800 }}
          >
            Sepetim
          </Typography>
          <Button
            onClick={clear}
            startIcon={<DeleteOutlineIcon />}
            color="error"
          >
            Temizle
          </Button>
        </Stack>
        <Grid container spacing={4}>
          <Grid item xs={12} lg={8}>
            <Paper
              elevation={0}
              sx={{ border: "1px solid #eee", borderRadius: 0 }}
            >
              {items.map((item, index) => (
                <Box
                  key={item.id}
                  sx={{
                    p: 3,
                    borderBottom:
                      index !== items.length - 1 ? "1px solid #eee" : "none",
                  }}
                >
                  <Grid container alignItems="center" spacing={2}>
                    <Grid item xs={3}>
                      <CardMedia
                        component="img"
                        image={resolveImageUrl(item.image_url || item.imageUrl)}
                        sx={{ height: 80, objectFit: "cover" }}
                      />
                    </Grid>
                    <Grid item xs={4}>
                      <Typography sx={{ fontWeight: 700 }}>
                        {item.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        $ {item.price} / m²
                      </Typography>
                    </Grid>
                    <Grid item xs={3} sx={{ textAlign: "right" }}>
                      <Typography sx={{ fontWeight: 800 }}>
                        $ {(item.price * item.quantity).toLocaleString()}
                      </Typography>
                    </Grid>
                    <Grid item xs={2} sx={{ textAlign: "right" }}>
                      <IconButton onClick={() => remove(item.id)}>
                        <DeleteOutlineIcon />
                      </IconButton>
                    </Grid>
                  </Grid>
                </Box>
              ))}
            </Paper>
          </Grid>
          <Grid item xs={12} lg={4}>
            <Paper
              elevation={0}
              sx={{ p: 4, bgcolor: charcoal, color: "#fff", borderRadius: 0 }}
            >
              <Typography
                variant="h5"
                sx={{ mb: 3, fontFamily: "'Playfair Display', serif" }}
              >
                Toplam: $ {(totalPrice * 1.2).toLocaleString()}
              </Typography>
              <Button
                component={Link}
                to="/payment"
                fullWidth
                variant="contained"
                sx={{ bgcolor: gold, py: 2, fontWeight: 800, borderRadius: 0 }}
              >
                ÖDEMEYE GEÇ
              </Button>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
