import React from "react";
import {
  Container,
  Grid,
  Typography,
  Box,
  Card,
  CardContent,
  Stack,
  Button,
  alpha,
} from "@mui/material";
import { useNavigate } from "react-router-dom";

// Icons
import HistoryIcon from "@mui/icons-material/History";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";
import PublicIcon from "@mui/icons-material/Public";
import ArrowForwardIcon from "@mui/icons-material/ArrowForward";

export default function About() {
  const navigate = useNavigate();

  // Brand Palette
  const gold = "#C5A059";
  const charcoal = "#1A1A1B";

  // Reusable Section Header
  const SectionHeader = ({ title, subtitle }) => (
    <Box sx={{ mb: 4, textAlign: "center" }}>
      <Typography
        variant="h3"
        sx={{
          fontWeight: 900,
          fontFamily: "'Playfair Display', serif",
          color: charcoal,
          mb: 1,
        }}
      >
        {title}
      </Typography>
      <Box
        sx={{ width: "60px", height: "3px", bgcolor: gold, mx: "auto", mb: 2 }}
      />
      {subtitle && (
        <Typography
          variant="h6"
          sx={{
            fontFamily: "'Montserrat', sans-serif",
            color: "text.secondary",
            maxWidth: "800px",
            mx: "auto",
            lineHeight: 1.6,
            fontWeight: 400,
          }}
        >
          {subtitle}
        </Typography>
      )}
    </Box>
  );

  return (
    <Box sx={{ bgcolor: "#fff", pb: 12 }}>
      {/* 1. Header Hero Section */}
      <Box sx={{ bgcolor: "#f9f9f9", py: 10, mb: 8 }}>
        <Container maxWidth="xl">
          <SectionHeader
            title="Hakkımızda"
            subtitle="Yılmaz Mermer, 1990 yılından beri doğanın milyonlarca yıllık mirasını modern mimariyle buluşturuyor."
          />
        </Container>
      </Box>

      <Container maxWidth="xl">
        {/* 2. Brand Story Section */}
        <Grid container spacing={8} alignItems="center" sx={{ mb: 12 }}>
          <Grid item xs={12} md={6}>
            <Box
              component="img"
              src="/images/background.jpeg"
              alt="Marble Production Facility"
              sx={{
                width: "100%",
                borderRadius: 0,
                boxShadow: `20px 20px 0px ${gold}`,
                height: "500px",
                objectFit: "cover",
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography
              variant="h4"
              sx={{
                fontWeight: 800,
                fontFamily: "'Playfair Display', serif",
                mb: 3,
                color: charcoal,
              }}
            >
              Yarım Asırlık Tecrübe
            </Typography>
            <Typography
              variant="body1"
              sx={{
                fontFamily: "'Montserrat', sans-serif",
                mb: 2,
                lineHeight: 1.9,
                color: "#444",
              }}
            >
              Manisa Akhisar'ın zengin yataklarından çıkan doğal taşlardan,
              dünya standartlarındaki koleksiyonumuza kadar geniş bir yelpazede
              hizmet veriyoruz. Akhisar Kapaklı'daki tesislerimizde, doğanın
              sanatını modern teknolojiyle harmanlıyoruz.
            </Typography>
            <Typography
              variant="body1"
              sx={{
                fontFamily: "'Montserrat', sans-serif",
                lineHeight: 1.9,
                color: "#444",
              }}
            >
              Bugün, Avrupa ve Orta Doğu başta olmak üzere 10'dan fazla ülkeye
              ihracat yaparak yerli üretim gücümüzü dünyaya taşıyoruz. Doğanın
              sanatını, yaşam alanlarınızın merkezine koyuyoruz.
            </Typography>
          </Grid>
        </Grid>

        {/* 3. Mission & Vision Section */}
        <Grid container spacing={4} sx={{ mb: 12 }}>
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                p: 5,
                bgcolor: alpha(gold, 0.05),
                borderLeft: `4px solid ${gold}`,
                height: "100%",
              }}
            >
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 800,
                  fontFamily: "'Playfair Display', serif",
                  mb: 2,
                }}
              >
                Misyonumuz
              </Typography>
              <Typography
                variant="body1"
                sx={{ color: charcoal, opacity: 0.8, lineHeight: 1.8 }}
              >
                Doğal taşın estetiğini en ham haliyle koruyarak, sürdürülebilir
                üretim teknikleriyle modern yaşam alanlarına kalıcı değer
                katmak.
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={6}>
            <Box
              sx={{
                p: 5,
                bgcolor: alpha(charcoal, 0.02),
                borderLeft: `4px solid ${charcoal}`,
                height: "100%",
              }}
            >
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 800,
                  fontFamily: "'Playfair Display', serif",
                  mb: 2,
                }}
              >
                Vizyonumuz
              </Typography>
              <Typography
                variant="body1"
                sx={{ color: charcoal, opacity: 0.8, lineHeight: 1.8 }}
              >
                Mermer sektöründe Akhisar'ın yerel gücünü global bir marka
                haline getirerek, dünya çapındaki prestijli projelerin öncelikli
                çözüm ortağı olmak.
              </Typography>
            </Box>
          </Grid>
        </Grid>

        {/* 4. Production Capacity Banner */}
        <Box
          sx={{
            mb: 12,
            py: 8,
            px: 4,
            bgcolor: charcoal,
            color: gold,
            textAlign: "center",
            borderLeft: `8px solid ${gold}`,
          }}
        >
          <Typography
            variant="h3"
            sx={{
              fontWeight: 900,
              fontFamily: "'Playfair Display', serif",
              mb: 1,
            }}
          >
            50.000 m²
          </Typography>
          <Typography
            variant="h6"
            sx={{
              fontFamily: "'Montserrat', sans-serif",
              letterSpacing: 3,
              textTransform: "uppercase",
              color: "#fff",
            }}
          >
            Aylık Üretim Kapasitesi
          </Typography>
        </Box>

        {/* 5. Core Values Section */}
        <SectionHeader title="Değerlerimiz" />
        <Grid container spacing={4} sx={{ mb: 10 }}>
          {[
            {
              icon: <HistoryIcon sx={{ fontSize: 50, color: gold }} />,
              title: "Köklü Geçmiş",
              desc: "1990'dan beri geleneksel ustalığı ileri teknolojiyle harmanlıyoruz.",
            },
            {
              icon: <VerifiedUserIcon sx={{ fontSize: 50, color: gold }} />,
              title: "Yüksek Kalite",
              desc: "Üretimin her aşamasında sıkı kalite kontrol süreçleri uyguluyoruz.",
            },
            {
              icon: <PublicIcon sx={{ fontSize: 50, color: gold }} />,
              title: "Sürdürülebilirlik",
              desc: "Çevreye duyarlı üretim teknikleri ile doğayı koruyoruz.",
            },
          ].map((item, index) => (
            <Grid item xs={12} md={4} key={index}>
              <Card
                sx={{
                  height: "100%",
                  textAlign: "center",
                  p: 5,
                  borderRadius: 0,
                  border: "1px solid #eee",
                  boxShadow: "none",
                  transition: "0.4s ease",
                  "&:hover": {
                    border: `1px solid ${gold}`,
                    transform: "translateY(-8px)",
                  },
                }}
              >
                <Stack alignItems="center" spacing={2}>
                  {item.icon}
                  <CardContent sx={{ p: 0 }}>
                    <Typography
                      variant="h5"
                      sx={{
                        fontWeight: 800,
                        fontFamily: "'Playfair Display', serif",
                        mb: 2,
                      }}
                    >
                      {item.title}
                    </Typography>
                    <Typography
                      variant="body2"
                      sx={{
                        fontFamily: "'Montserrat', sans-serif",
                        color: "text.secondary",
                        lineHeight: 1.7,
                      }}
                    >
                      {item.desc}
                    </Typography>
                  </CardContent>
                </Stack>
              </Card>
            </Grid>
          ))}
        </Grid>

        {/* 6. Call to Action (CTA) Section */}
        <Box
          sx={{
            textAlign: "center",
            mt: 12,
            py: 10,
            borderTop: `1px solid ${alpha(charcoal, 0.05)}`,
          }}
        >
          <Typography
            variant="h4"
            sx={{
              mb: 4,
              fontWeight: 900,
              fontFamily: "'Playfair Display', serif",
            }}
          >
            Koleksiyonumuzu Keşfedin
          </Typography>
          <Button
            variant="contained"
            size="large"
            endIcon={<ArrowForwardIcon />}
            onClick={() => navigate("/products")}
            sx={{
              bgcolor: gold,
              color: "#fff",
              px: 8,
              py: 2.5,
              borderRadius: 0,
              fontWeight: 800,
              fontSize: "1rem",
              letterSpacing: 1,
              transition: "0.3s ease",
              "&:hover": { bgcolor: charcoal, transform: "scale(1.05)" },
            }}
          >
            ÜRÜNLERE GÖZ AT
          </Button>
        </Box>
      </Container>
    </Box>
  );
}
