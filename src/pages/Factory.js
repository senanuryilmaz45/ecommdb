import React, { useState } from "react";
import {
  Container,
  Typography,
  Box,
  MobileStepper,
  Button,
  Stack,
  Divider,
} from "@mui/material";
import KeyboardArrowLeft from "@mui/icons-material/KeyboardArrowLeft";
import KeyboardArrowRight from "@mui/icons-material/KeyboardArrowRight";
import { useTheme } from "@mui/material/styles";

const factoryImages = [
  { label: "Fabrika Dış", imgPath: "/images/disfabrika.jpeg" },
  { label: "İç Mekan", imgPath: "/images/fabrika.jpeg" },
  { label: "Mermer İşleme", imgPath: "/images/fabrikamermer.jpeg" },
  { label: "Makine Hattı 1", imgPath: "/images/makina.jpeg" },
  { label: "Makine Hattı 2", imgPath: "/images/makina2.jpeg" },
  { label: "Makine Hattı 3", imgPath: "/images/makina3.jpeg" },
  { label: "Kesim Makinesi", imgPath: "/images/makina4.jpeg" },
  { label: "Cila Hattı", imgPath: "/images/makina5.jpeg" },
  { label: "Üretim Bandı", imgPath: "/images/makina6.jpeg" },
  { label: "Paketleme Alanı", imgPath: "/images/makina7.jpeg" },
  { label: "Sevkiyat", imgPath: "/images/makina8.jpeg" },
  { label: "Makine Hattı 4", imgPath: "/images/makina9.jpeg" },
  { label: "Makine Hattı 5", imgPath: "/images/makina10.jpeg" },
  { label: "Cila Makinesi", imgPath: "/images/makina12.jpeg" },
  { label: "Üretim Alanı", imgPath: "/images/makina13.jpeg" },
  { label: "Paketleme Hattı", imgPath: "/images/makina14.jpeg" },
  { label: "Sevkiyat Alanı 1", imgPath: "/images/makina15.jpeg" },
  { label: "Sevkiyat Alanı 2", imgPath: "/images/makina16.jpeg" },
];

export default function Factory() {
  const theme = useTheme();
  const [activeStep, setActiveStep] = useState(0);
  const maxSteps = factoryImages.length;

  // Theme Colors
  const gold = "#C5A059";
  const charcoal = "#1A1A1B";

  const handleNext = () => setActiveStep((prev) => prev + 1);
  const handleBack = () => setActiveStep((prev) => prev - 1);
  const handleStepChange = (step) => setActiveStep(step);

  // Reusable Section Header Component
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
      <Box sx={{ width: "60px", height: "3px", bgcolor: gold, mx: "auto", mb: 2 }} />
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
    <Box sx={{ bgcolor: "#fff", pb: 10 }}>
      {/* 1. Page Banner Section */}
      <Box sx={{ bgcolor: "#f9f9f9", py: 8, mb: 6 }}>
        <Container maxWidth="xl">
          <SectionHeader
            title="Fabrikamız"
            subtitle="Yılmaz Mermer olarak en son teknoloji İtalyan kesim makinelerimizle doğanın estetiğini işliyoruz."
          />
        </Container>
      </Box>

      <Container maxWidth="xl">
        {/* 2. Media Gallery Section */}
        <Box sx={{ maxWidth: 1000, mx: "auto" }}>
          {/* Main Image Display */}
          <Box
            sx={{
              height: { xs: 350, md: 600 },
              width: "100%",
              overflow: "hidden",
              borderRadius: 0,
              border: `1px solid #eee`,
              position: "relative",
              backgroundColor: "#f0f0f0",
            }}
          >
            <img
              src={factoryImages[activeStep].imgPath}
              alt={factoryImages[activeStep].label}
              style={{
                height: "100%",
                width: "100%",
                objectFit: "cover",
                objectPosition: "center",
              }}
            />
          </Box>

          {/* Stepper Controls */}
          <MobileStepper
            steps={maxSteps}
            position="static"
            activeStep={activeStep}
            sx={{
              borderRadius: 0,
              bgcolor: charcoal,
              color: "#fff",
              p: 2,
              "& .MuiMobileStepper-dot": { bgcolor: "rgba(255,255,255,0.3)" },
              "& .MuiMobileStepper-dotActive": { bgcolor: gold },
            }}
            nextButton={
              <Button
                size="large"
                onClick={handleNext}
                disabled={activeStep === maxSteps - 1}
                sx={{ color: gold, fontWeight: "bold" }}
              >
                İLERİ{" "}
                {theme.direction === "rtl" ? <KeyboardArrowLeft /> : <KeyboardArrowRight />}
              </Button>
            }
            backButton={
              <Button
                size="large"
                onClick={handleBack}
                disabled={activeStep === 0}
                sx={{ color: gold, fontWeight: "bold" }}
              >
                {theme.direction === "rtl" ? <KeyboardArrowRight /> : <KeyboardArrowLeft />}{" "}
                GERİ
              </Button>
            }
          />

          {/* 3. Thumbnail Navigation */}
          <Box
            sx={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: 1,
              mt: 4,
              p: 2,
              bgcolor: "#f9f9f9",
            }}
          >
            {factoryImages.map((step, index) => (
              <Box
                key={index}
                component="img"
                src={step.imgPath}
                alt={`thumb-${index}`}
                onClick={() => handleStepChange(index)}
                sx={{
                  width: 80,
                  height: 60,
                  objectFit: "cover",
                  borderRadius: 0,
                  cursor: "pointer",
                  transition: "0.3s",
                  border: index === activeStep ? `3px solid ${gold}` : "1px solid #ddd",
                  opacity: index === activeStep ? 1 : 0.5,
                  "&:hover": { opacity: 1 },
                }}
              />
            ))}
          </Box>
        </Box>

        {/* 4. Technical Specs Bar */}
        <Stack
          direction={{ xs: "column", md: "row" }}
          spacing={4}
          divider={
            <Divider
              orientation="vertical"
              flexItem
              sx={{ display: { xs: "none", md: "block" }, bgcolor: gold }}
            />
          }
          sx={{
            mt: 10,
            textAlign: "center",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Box>
            <Typography
              variant="h5"
              sx={{ fontFamily: "'Playfair Display', serif", fontWeight: 800 }}
            >
              İtalyan Teknolojisi
            </Typography>
            <Typography
              variant="body2"
              sx={{ fontFamily: "'Montserrat', sans-serif", color: "text.secondary" }}
            >
              Hassas kesim ve cila hatları
            </Typography>
          </Box>
          <Box>
            <Typography
              variant="h5"
              sx={{ fontFamily: "'Playfair Display', serif", fontWeight: 800 }}
            >
              Sıfır Hata
            </Typography>
            <Typography
              variant="body2"
              sx={{ fontFamily: "'Montserrat', sans-serif", color: "text.secondary" }}
            >
              Lazer ölçümleme sistemleri
            </Typography>
          </Box>
          <Box>
            <Typography
              variant="h5"
              sx={{ fontFamily: "'Playfair Display', serif", fontWeight: 800 }}
            >
              Yüksek Verim
            </Typography>
            <Typography
              variant="body2"
              sx={{ fontFamily: "'Montserrat', sans-serif", color: "text.secondary" }}
            >
              7/24 Kesintisiz üretim gücü
            </Typography>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}