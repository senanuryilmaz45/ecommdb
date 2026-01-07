import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getProductById } from "../services/productService";
import { useCart } from "../context/CartContext";
import { resolveImageUrl } from "../config";
import {
  Container,
  Grid,
  Typography,
  Button,
  Box,
  CircularProgress,
  Divider,
  Stack,
  Chip,
  Fade,
  alpha,
} from "@mui/material";

// İkonlar
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import WestIcon from "@mui/icons-material/West";
import SquareFootIcon from "@mui/icons-material/SquareFoot";
import DiamondIcon from "@mui/icons-material/Diamond";
import AutoAwesomeIcon from "@mui/icons-material/AutoAwesome"; // Detay ikonu

export default function ProductDetail() {
  const { id } = useParams();
  const { add } = useCart();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  // Tema Renkleri
  const gold = "#C5A059";
  const charcoal = "#1A1A1B";

  useEffect(() => {
    window.scrollTo(0, 0);
    getProductById(id).then((data) => {
      setProduct(data);
      setLoading(false);
    });
  }, [id]);

  if (loading)
    return (
      <Box
        sx={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "80vh",
        }}
      >
        <CircularProgress thickness={2} sx={{ color: charcoal }} />
      </Box>
    );

  return (
    <Fade in={true} timeout={1000}>
      <Box sx={{ bgcolor: "#fff", pb: 10 }}>
        {/* Navigasyon */}
        <Container maxWidth="xl" sx={{ py: 2 }}>
          <Button
            component={Link}
            to="/products"
            startIcon={<WestIcon />}
            sx={{
              color: charcoal,
              fontWeight: 600,
              "&:hover": { color: gold },
            }}
          >
            KOLEKSİYONA DÖN
          </Button>
        </Container>

        <Container maxWidth="xl">
          <Grid container spacing={6} alignItems="flex-start">
            {/* Left Column: Image Area */}
            <Grid item xs={12} md={6}>
              <Box sx={{ position: "relative" }}>
                <Box
                  component="img"
                  src={resolveImageUrl(product.image_url || product.imageUrl)}
                  alt={product.name}
                  sx={{
                    width: "100%",
                    height: "60vh",
                    minHeight: "450px",
                    objectFit: "cover",
                    borderRadius: 0,
                    border: "1px solid #eee",
                  }}
                />
                <Chip
                  label="DOĞAL TAŞ SERTİFİKALI"
                  sx={{
                    position: "absolute",
                    top: 20,
                    left: 20,
                    bgcolor: charcoal,
                    color: gold,
                    fontWeight: "bold",
                    borderRadius: 0,
                    letterSpacing: 1,
                  }}
                />
              </Box>
            </Grid>

            {/* Right Column: Info Area */}
            <Grid item xs={12} md={6}>
              <Box>
                <Typography
                  variant="overline"
                  sx={{ letterSpacing: 3, color: gold, fontWeight: 700 }}
                >
                  YILMAZ MERMER • PRESTİJ SERİSİ
                </Typography>

                <Typography
                  variant="h1"
                  sx={{
                    fontSize: { xs: "2.5rem", md: "4rem" },
                    fontWeight: 900,
                    lineHeight: 1.1,
                    mt: 1,
                    mb: 2,
                    fontFamily: '"Playfair Display", serif',
                    color: charcoal,
                  }}
                >
                  {product.name}
                </Typography>

                <Typography
                  variant="h3"
                  sx={{ fontWeight: 300, mb: 3, color: charcoal }}
                >
                  $ {product.price?.toLocaleString()}
                  <Typography
                    component="span"
                    variant="h6"
                    sx={{ ml: 1, color: "#999", fontWeight: 300 }}
                  >
                    / m²
                  </Typography>
                </Typography>

                <Typography
                  variant="body1"
                  sx={{
                    fontSize: "1.1rem",
                    lineHeight: 1.8,
                    color: "#444",
                    mb: 4,
                    fontFamily: "'Montserrat', sans-serif",
                  }}
                >
                  {product.description}
                </Typography>

                {/* Usage Advice and Details */}
                {product.details && (
                  <Box
                    sx={{
                      mb: 4,
                      p: 3,
                      bgcolor: alpha(gold, 0.05),
                      borderLeft: `4px solid ${gold}`,
                      position: "relative",
                    }}
                  >
                    <Stack
                      direction="row"
                      spacing={1}
                      alignItems="center"
                      sx={{ mb: 1 }}
                    >
                      <AutoAwesomeIcon
                        sx={{ color: gold, fontSize: "1.2rem" }}
                      />
                      <Typography
                        variant="subtitle2"
                        sx={{ fontWeight: 800, color: gold, letterSpacing: 1 }}
                      >
                        KULLANIM ÖNERİSİ & DETAY
                      </Typography>
                    </Stack>
                    <Typography
                      variant="body1"
                      sx={{
                        fontStyle: "italic",
                        color: charcoal,
                        lineHeight: 1.6,
                      }}
                    >
                      {product.details}
                    </Typography>
                  </Box>
                )}

                <Divider sx={{ mb: 4 }} />

                <Grid container spacing={3} sx={{ mb: 5 }}>
                  <Grid item xs={6}>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Box sx={{ p: 1, bgcolor: "#f5f5f5", color: gold }}>
                        <SquareFootIcon />
                      </Box>
                      <Box>
                        <Typography
                          variant="caption"
                          display="block"
                          color="text.secondary"
                        >
                          YÜZEY
                        </Typography>
                        <Typography variant="body2" fontWeight="800">
                          Yüksek Parlaklık
                        </Typography>
                      </Box>
                    </Stack>
                  </Grid>
                  <Grid item xs={6}>
                    <Stack direction="row" spacing={2} alignItems="center">
                      <Box sx={{ p: 1, bgcolor: "#f5f5f5", color: gold }}>
                        <DiamondIcon />
                      </Box>
                      <Box>
                        <Typography
                          variant="caption"
                          display="block"
                          color="text.secondary"
                        >
                          KALİTE
                        </Typography>
                        <Typography variant="body2" fontWeight="800">
                          A+ Premium Seçim
                        </Typography>
                      </Box>
                    </Stack>
                  </Grid>
                </Grid>

                <Button
                  variant="contained"
                  fullWidth
                  size="large"
                  onClick={() => add(product)}
                  startIcon={<ShoppingBagIcon />}
                  sx={{
                    bgcolor: charcoal,
                    color: "#fff",
                    py: 2.5,
                    borderRadius: 0,
                    fontWeight: 800,
                    fontSize: "1.1rem",
                    transition: "0.3s",
                    "&:hover": {
                      bgcolor: charcoal,
                      color: gold,
                      boxShadow: `0 10px 20px ${alpha(charcoal, 0.2)}`,
                    },
                  }}
                >
                  SEPETE EKLE
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Fade>
  );
}
