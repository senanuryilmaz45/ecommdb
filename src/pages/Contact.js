import React, { useState } from "react";
import { 
  Container, Grid, Typography, Box, TextField, Button, 
  Stack, alpha, Paper, IconButton, Divider, Alert, Fade
} from "@mui/material";

// Icon imports
import LocationOnIcon from "@mui/icons-material/LocationOn";
import PhoneIcon from "@mui/icons-material/Phone";
import EmailIcon from "@mui/icons-material/Email";
import SendIcon from "@mui/icons-material/Send";
import InstagramIcon from "@mui/icons-material/Instagram";
import FacebookIcon from "@mui/icons-material/Facebook";
import PublicIcon from "@mui/icons-material/Public";

export default function Contact() {
  const gold = "#C5A059";
  const charcoal = "#1A1A1B";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  // Update state when user types in inputs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle form submission logic
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitting form data:", formData);
    
    // Simulate API call and show success message
    setIsSubmitted(true);
    
    // Clear form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: "", email: "", subject: "", message: "" });
    }, 4000);
  };

  const ContactInfo = ({ icon, title, detail }) => (
    <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 4 }}>
      <Box sx={{ 
        p: 1.5, 
        bgcolor: alpha(gold, 0.1), 
        color: gold, 
        display: "flex", 
        border: `1px solid ${alpha(gold, 0.2)}` 
      }}>
        {icon}
      </Box>
      <Box>
        <Typography variant="caption" sx={{ color: alpha(charcoal, 0.4), fontWeight: 700, letterSpacing: 1 }}>
          {title}
        </Typography>
        <Typography variant="body1" sx={{ fontWeight: 600, color: charcoal }}>
          {detail}
        </Typography>
      </Box>
    </Stack>
  );

  return (
    <Box sx={{ bgcolor: "#fff", pb: 10 }}>
      {/* Header Section */}
      <Box sx={{ bgcolor: "#f9f9f9", py: { xs: 8, md: 12 }, mb: 8, textAlign: "center" }}>
        <Container maxWidth="md">
          <Typography variant="overline" sx={{ letterSpacing: 5, color: gold, fontWeight: 700 }}>
            İLETİŞİM
          </Typography>
          <Typography variant="h2" sx={{ fontWeight: 900, fontFamily: "'Playfair Display', serif", color: charcoal, mt: 1, mb: 2 }}>
            Bize Ulaşın
          </Typography>
          <Box sx={{ width: "60px", height: "3px", bgcolor: gold, mx: "auto" }} />
        </Container>
      </Box>

      <Container maxWidth="xl">
        <Grid container spacing={8}>
          <Grid item xs={12} md={5}>
            <Typography variant="h4" sx={{ fontWeight: 800, fontFamily: "'Playfair Display', serif", mb: 4 }}>
              Yılmaz Mermer ile İletişime Geçin
            </Typography>

            <ContactInfo icon={<LocationOnIcon />} title="ADRES" detail="Kapaklı, Devlet Karayolu 14.km, 45200 Akhisar / Manisa" />
            <ContactInfo icon={<PhoneIcon />} title="TELEFON" detail="+90 533 710 48 44" />
            <ContactInfo icon={<EmailIcon />} title="E-POSTA" detail="info@yilmazmermer.com" />

            <Divider sx={{ my: 4 }} />

            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 2, letterSpacing: 1 }}>
              SOSYAL MEDYA
            </Typography>
            <Stack direction="row" spacing={1}>
              {[<InstagramIcon />, <FacebookIcon />, <PublicIcon />].map((icon, index) => (
                <IconButton key={index} sx={{ color: charcoal, border: "1px solid #eee", borderRadius: 0, "&:hover": { color: gold, borderColor: gold } }}>
                  {icon}
                </IconButton>
              ))}
            </Stack>
          </Grid>

          {/* Form Section */}
          <Grid item xs={12} md={7}>
            <Paper elevation={0} sx={{ p: { xs: 3, md: 6 }, bgcolor: "#fcfcfc", border: "1px solid #f0f0f0", borderRadius: 0 }}>
              
              {isSubmitted && (
                <Fade in={isSubmitted}>
                  <Alert severity="success" sx={{ mb: 3, borderRadius: 0 }}>
                    Mesajınız başarıyla iletildi. En kısa sürede size dönüş yapacağız.
                  </Alert>
                </Fade>
              )}

              <form onSubmit={handleSubmit}>
                <Grid container spacing={3}>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Adınız Soyadınız"
                      name="name"
                      variant="standard"
                      required
                      value={formData.name}
                      onChange={handleChange}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="E-posta"
                      name="email"
                      type="email"
                      variant="standard"
                      required
                      value={formData.email}
                      onChange={handleChange}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Konu"
                      name="subject"
                      variant="standard"
                      value={formData.subject}
                      onChange={handleChange}
                    />
                  </Grid>
                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      label="Mesajınız"
                      name="message"
                      multiline
                      rows={4}
                      variant="standard"
                      required
                      value={formData.message}
                      onChange={handleChange}
                    />
                  </Grid>
                  <Grid item xs={12} sx={{ mt: 2 }}>
                    <Button
                      type="submit"
                      variant="contained"
                      disabled={isSubmitted}
                      endIcon={<SendIcon />}
                      sx={{
                        bgcolor: charcoal,
                        color: "#fff",
                        px: 6,
                        py: 2,
                        borderRadius: 0,
                        fontWeight: 700,
                        "&:hover": { bgcolor: gold, color: charcoal },
                      }}
                    >
                      {isSubmitted ? "GÖNDERİLDİ" : "GÖNDER"}
                    </Button>
                  </Grid>
                </Grid>
              </form>
            </Paper>
          </Grid>

          {/* Map Integration */}
          <Grid item xs={12}>
            <Box sx={{ mt: 4, height: "450px", width: "100%", border: `1px solid #eee` }}>
              <iframe
                title="Google Maps Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3106.883712345678!2d27.734!3d38.859!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x14b986c230f16b6f%3A0xf2f811239592703e!2sY%C4%B1lmaz%20Mermer!5e0!3m2!1str!2str!4v123456789"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}