import React, { useEffect, useState } from "react";
import {
  Container,
  Grid,
  Typography,
  Box,
  Skeleton,
  Fade,
  Stack,
  alpha,
  TextField,
  InputAdornment,
} from "@mui/material";
import ProductCard from "../components/ProductCard";
import { getAllProducts } from "../services/productService";
import SearchIcon from "@mui/icons-material/Search";

export default function AllProducts() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const gold = "#C5A059";
  const charcoal = "#1A1A1B";
  const marbleWhite = "#F9F9F9";

  useEffect(() => {
    let mounted = true;
    window.scrollTo(0, 0);
    getAllProducts()
      .then((data) => {
        if (mounted) {
          setProducts(data);
          setFilteredProducts(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        console.error("Veri çekme hatası:", err);
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, []);

  useEffect(() => {
    const results = products.filter((p) => {
      return (
        !searchTerm || p.name?.toLowerCase().includes(searchTerm.toLowerCase())
      );
    });
    setFilteredProducts(results);
  }, [searchTerm, products]);

  return (
    <Box sx={{ bgcolor: marbleWhite, minHeight: "100vh", pb: 10 }}>
      <Box
        sx={{
          pt: { xs: 15, md: 20 },
          pb: { xs: 8, md: 10 },
          textAlign: "center",
          bgcolor: charcoal,
          color: "#fff",
          mb: 0,
        }}
      >
        <Container maxWidth="md">
          <Typography
            variant="overline"
            sx={{
              letterSpacing: 6,
              color: gold,
              fontWeight: 700,
              mb: 2,
              display: "block",
            }}
          >
            ÖZEL KOLEKSİYON
          </Typography>
          <Typography
            variant="h2"
            sx={{
              fontWeight: 800,
              fontFamily: '"Playfair Display", serif',
              fontSize: { xs: "2.5rem", md: "4rem" },
              mb: 3,
            }}
          >
            Doğal Taşın Sanatı
          </Typography>
          <Box
            sx={{ width: "60px", height: "3px", bgcolor: gold, mx: "auto" }}
          />
        </Container>
      </Box>

      <Box
        sx={{
          position: "sticky",
          top: 0,
          zIndex: 100,
          bgcolor: alpha("#fff", 0.8),
          backdropFilter: "blur(15px)",
          borderBottom: `1px solid ${alpha(charcoal, 0.08)}`,
          py: 2.5,
        }}
      >
        <Container maxWidth="xl">
          <Stack
            direction={{ xs: "column", md: "row" }}
            justifyContent="space-between"
            alignItems="center"
            spacing={3}
          >
            <Typography
              variant="body2"
              sx={{ color: charcoal, fontWeight: 600, letterSpacing: 1 }}
            >
              <span style={{ color: gold, fontSize: "1.1rem" }}>
                {filteredProducts.length}
              </span>{" "}
              ADET ÜRÜN BULUNDU
            </Typography>

            <TextField
              placeholder="Mermer ismi ile arayın..."
              size="small"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              variant="standard"
              InputProps={{
                disableUnderline: false,
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon sx={{ color: gold, mr: 1 }} />
                  </InputAdornment>
                ),
                sx: {
                  width: { xs: "100%", md: 350 },
                  fontSize: "0.9rem",
                  py: 1,
                  "&:after": { borderBottomColor: gold },
                },
              }}
            />
          </Stack>
        </Container>
      </Box>

      <Container maxWidth="xl" sx={{ mt: 6 }}>
        {loading ? (
          <Grid container spacing={3}>
            {[...Array(10)].map((_, n) => (
              <Grid item key={n} xs={12} sm={6} md={4} lg={2.4}>
                <Skeleton
                  variant="rectangular"
                  height={350}
                  sx={{ borderRadius: 0 }}
                />
              </Grid>
            ))}
          </Grid>
        ) : (
          <Fade in={true} timeout={1000}>
            <Grid container spacing={3} alignItems="stretch">
              {filteredProducts.length > 0 ? (
                filteredProducts.map((p) => (
                  <Grid
                    item
                    key={p.id}
                    xs={12}
                    sm={6}
                    md={4}
                    lg={2.4}
                    sx={{ display: "flex" }}
                  >
                    <Box
                      sx={{
                        width: "100%",
                        display: "flex",
                        flexDirection: "column",
                        bgcolor: "#fff",
                        transition: "all 0.4s cubic-bezier(0.4, 0, 0.2, 1)",
                        "&:hover": {
                          transform: "translateY(-8px)",
                          boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
                        },
                      }}
                    >
                      <ProductCard product={p} />

                      <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="center"
                        sx={{
                          p: 2,
                          mt: "auto",
                          borderTop: `1px solid ${alpha(charcoal, 0.05)}`,
                          borderBottom: `3px solid ${gold}`,
                        }}
                      >
                        <Box>
                          <Typography
                            variant="caption"
                            sx={{
                              color: alpha(charcoal, 0.4),
                              fontWeight: 700,
                              display: "block",
                              mb: 0.5,
                            }}
                          >
                            KATEGORİ
                          </Typography>
                          <Typography
                            variant="body2"
                            sx={{
                              fontWeight: 800,
                              textTransform: "uppercase",
                              letterSpacing: 1,
                            }}
                          >
                            {p.category || "Mermer"}
                          </Typography>
                        </Box>
                        <Typography
                          variant="caption"
                          sx={{
                            px: 1,
                            py: 0.5,
                            bgcolor: alpha("#4caf50", 0.1),
                            color: "#2e7d32",
                            fontWeight: 900,
                            fontSize: "0.65rem",
                            letterSpacing: 1,
                          }}
                        >
                          STOKTA
                        </Typography>
                      </Stack>
                    </Box>
                  </Grid>
                ))
              ) : (
                <Grid item xs={12}>
                  <Box sx={{ py: 15, textAlign: "center" }}>
                    <SearchIcon
                      sx={{ fontSize: 60, color: alpha(charcoal, 0.1), mb: 2 }}
                    />
                    <Typography variant="h5" color="text.secondary">
                      "{searchTerm}" aramasına uygun bir ürün bulamadık.
                    </Typography>
                  </Box>
                </Grid>
              )}
            </Grid>
          </Fade>
        )}
      </Container>
    </Box>
  );
}
