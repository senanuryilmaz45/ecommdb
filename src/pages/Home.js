import React, { useEffect, useState } from "react";
import {
  Container,
  Grid,
  Typography,
  Box,
  Button,
  Divider,
  Paper,
  Stack,
  CircularProgress,
} from "@mui/material";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { getAllProducts } from "../services/productService";

// İkonlar
import LocalShippingIcon from "@mui/icons-material/LocalShipping";
import WorkspacePremiumIcon from "@mui/icons-material/WorkspacePremium";
import PrecisionManufacturingIcon from "@mui/icons-material/PrecisionManufacturing";
import KitchenIcon from "@mui/icons-material/Kitchen";
import BathtubIcon from "@mui/icons-material/Bathtub";
import FoundationIcon from "@mui/icons-material/Foundation";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const gold = "#c5a059";
  const charcoal = "#1a1a1a";

  useEffect(() => {
    let mounted = true;
    getAllProducts()
      .then((data) => {
        if (mounted) {
          console.log("Anasayfa Verileri:", data);
          setProducts(data);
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

  const favoriteProducts = products
    .filter(
      (p) =>
        p.featured === true ||
        p.featured === "true" ||
        p.featured === 1 ||
        p.featured === "t"
    )
    .slice(0, 5);

  const bestSellers = [...products]
    .filter((p) => p.price && !isNaN(p.price))
    .sort((a, b) => Number(b.price) - Number(a.price))
    .slice(0, 5);

  const newArrivals = [...products].slice(-5).reverse();

  const SectionHeader = ({ title, subtitle }) => (
    <Box sx={{ mb: 4, textAlign: "center" }}>
      <Typography
        variant="h4"
        sx={{
          fontWeight: 800,
          textTransform: "uppercase",
          mb: 1,
          fontFamily: "'Playfair Display', serif",
        }}
      >
        {title}
      </Typography>
      <Box
        sx={{
          width: "60px",
          height: "3px",
          bgcolor: gold,
          mx: "auto",
          mb: 1.5,
        }}
      />
      {subtitle && (
        <Typography variant="body1" color="text.secondary">
          {subtitle}
        </Typography>
      )}
    </Box>
  );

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
        <CircularProgress sx={{ color: gold }} />
      </Box>
    );

  return (
    <Box sx={{ bgcolor: "#fff", color: charcoal }}>
      <Box
        sx={{
          position: "relative",
          height: "75vh",
          display: "flex",
          alignItems: "center",
          color: "white",
          backgroundImage:
            'linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.7)), url("/images/background.jpeg")',
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        <Container maxWidth="xl">
          <Box sx={{ maxWidth: "800px" }}>
            <Typography
              variant="overline"
              sx={{ letterSpacing: "4px", color: gold, fontWeight: "bold" }}
            >
              Mermerin Sanatla Buluştuğu Nokta
            </Typography>
            <Typography
              variant="h1"
              sx={{
                fontWeight: 900,
                mb: 2,
                fontSize: { xs: "2.5rem", md: "5rem" },
                lineHeight: 1.1,
                fontFamily: "'Playfair Display', serif",
              }}
            >
              Doğanın En Saf <br /> Mirası
            </Typography>
            <Typography
              variant="h5"
              sx={{ mb: 4, opacity: 0.8, fontWeight: 300, lineHeight: 1.6 }}
            >
              Yılmaz Mermer, milyonlarca yıllık hikayeyi usta işçilikle taşıyor.
            </Typography>
            <Button
              variant="contained"
              component={Link}
              to="/products"
              sx={{
                bgcolor: gold,
                color: "white",
                fontWeight: "bold",
                px: 5,
                py: 2,
                borderRadius: 0,
                "&:hover": { bgcolor: "#a68549" },
              }}
            >
              KOLEKSİYONU KEŞFET
            </Button>
          </Box>
        </Container>
      </Box>

      <Box sx={{ bgcolor: charcoal, py: 3 }}>
        <Container maxWidth="xl">
          <Grid container spacing={2} textAlign="center">
            {[
              {
                icon: <WorkspacePremiumIcon sx={{ color: gold }} />,
                title: "Sertifikalı Taşlar",
              },
              {
                icon: <PrecisionManufacturingIcon sx={{ color: gold }} />,
                title: "Hassas İşçilik",
              },
              {
                icon: <LocalShippingIcon sx={{ color: gold }} />,
                title: "Güvenli Sevkiyat",
              },
            ].map((item, i) => (
              <Grid item xs={12} md={4} key={i}>
                <Stack
                  direction="row"
                  alignItems="center"
                  justifyContent="center"
                  spacing={2}
                >
                  {item.icon}
                  <Typography
                    color="white"
                    variant="h6"
                    sx={{ fontWeight: 400 }}
                  >
                    {item.title}
                  </Typography>
                </Stack>
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>

      <Container maxWidth="xl" sx={{ py: 8 }}>
        <SectionHeader title="Kullanım Alanları" />
        <Grid container spacing={3}>
          {[
            {
              title: "Mutfak & Tezgah",
              icon: <KitchenIcon fontSize="large" />,
              desc: "Dayanıklı ve hijyenik",
            },
            {
              title: "Banyo & Zemin",
              icon: <BathtubIcon fontSize="large" />,
              desc: "Modern ve ferah",
            },
            {
              title: "Dış Cephe",
              icon: <FoundationIcon fontSize="large" />,
              desc: "Görkemli ve kalıcı",
            },
          ].map((cat, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Paper
                elevation={0}
                sx={{
                  p: 4,
                  textAlign: "center",
                  borderRadius: 0,
                  bgcolor: "#f9f9f9",
                  border: "1px solid #eee",
                  transition: "0.4s",
                  "&:hover": {
                    bgcolor: "#fff",
                    boxShadow: "0 10px 20px rgba(0,0,0,0.05)",
                    transform: "translateY(-5px)",
                  },
                }}
              >
                <Box sx={{ color: gold, mb: 2 }}>{cat.icon}</Box>
                <Typography variant="h5" sx={{ fontWeight: "bold", mb: 1 }}>
                  {cat.title}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {cat.desc}
                </Typography>
              </Paper>
            </Grid>
          ))}
        </Grid>
      </Container>

      {favoriteProducts.length > 0 && (
        <Box sx={{ bgcolor: "#f5f5f5", py: 8 }}>
          <Container maxWidth="xl">
            <SectionHeader
              title="Editörün Seçkisi"
              subtitle="Sizin için özenle seçtiğimiz premium dokular"
            />
            <Grid container spacing={2}>
              {favoriteProducts.map((p) => (
                <Grid item key={p.id} xs={12} sm={6} md={4} lg={2.4}>
                  <ProductCard product={p} />
                </Grid>
              ))}
            </Grid>
          </Container>
        </Box>
      )}

      <Container maxWidth="xl" sx={{ py: 8 }}>
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="flex-end"
          sx={{ mb: 3 }}
        >
          <Box>
            <Typography
              variant="h4"
              sx={{ fontWeight: 800, fontFamily: "'Playfair Display', serif" }}
            >
              Popüler Koleksiyonlar
            </Typography>
            <Typography variant="body1" color="text.secondary">
              En yüksek fiyatlı ve lüks ürünlerimiz
            </Typography>
          </Box>
          <Button
            component={Link}
            to="/products"
            endIcon={<ArrowForwardIcon />}
            sx={{ color: gold, fontWeight: "bold" }}
          >
            Tümünü Gör
          </Button>
        </Stack>

        <Grid container spacing={2}>
          {bestSellers.length > 0 ? (
            bestSellers.map((p) => (
              <Grid item key={p.id} xs={12} sm={6} md={4} lg={2.4}>
                <ProductCard product={p} />
              </Grid>
            ))
          ) : (
            <Grid item xs={12}>
              <Typography align="center" py={5}>
                Yükleniyor...
              </Typography>
            </Grid>
          )}
        </Grid>

        <Divider sx={{ my: 8 }} />

        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="flex-end"
          sx={{ mb: 3 }}
        >
          <Box>
            <Typography
              variant="h4"
              sx={{ fontWeight: 800, fontFamily: "'Playfair Display', serif" }}
            >
              Yeni Gelen Ürünler
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Koleksiyonumuza katılan en son taşlar
            </Typography>
          </Box>
          <Button
            component={Link}
            to="/products"
            endIcon={<ArrowForwardIcon />}
            sx={{ color: gold, fontWeight: "bold" }}
          >
            Tümünü Gör
          </Button>
        </Stack>
        <Grid container spacing={2}>
          {newArrivals.map((p) => (
            <Grid item key={p.id} xs={12} sm={6} md={4} lg={2.4}>
              <ProductCard product={p} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
