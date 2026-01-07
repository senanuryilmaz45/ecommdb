import React, { useState } from "react";
import {
  Container,
  Grid,
  Typography,
  TextField,
  Button,
  Paper,
  Box,
  Stack,
  Divider,
  alpha,
} from "@mui/material";
import { useCart } from "../context/CartContext";
import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import SecurityIcon from "@mui/icons-material/Security";

export default function PaymentPage() {
  const { items, clear } = useCart();
  const [isFinished, setIsFinished] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    phone: "",
    address: "",
    cardHolder: "",
    cardNumber: "",
    expiry: "",
    cvc: "",
  });

  const gold = "#c5a059";
  const charcoal = "#1a1a1a";

  const subTotal = items.reduce(
    (sum, it) => sum + Number(it.price) * (it.quantity || 1),
    0
  );
  const tax = subTotal * 0.2;
  const total = subTotal + tax;

  const handleNumberInput = (e, maxLength) => {
    const value = e.target.value.replace(/\D/g, "");
    if (value.length <= maxLength) {
      setFormData({ ...formData, [e.target.name]: value });
    }
  };

  const handleExpiryInput = (e) => {
    let val = e.target.value.replace(/\D/g, "");
    if (val.length > 4) val = val.slice(0, 4);
    if (val.length > 2) val = val.slice(0, 2) + "/" + val.slice(2);
    setFormData({ ...formData, expiry: val });
  };

  const handlePay = (e) => {
    e.preventDefault();
    if (
      formData.cardNumber.length !== 16 ||
      formData.cvc.length !== 3 ||
      formData.expiry.length !== 5
    ) {
      alert("Lütfen kart bilgilerini eksiksiz giriniz.");
      return;
    }
    setIsFinished(true);
    clear();
  };

  if (isFinished) {
    return (
      <Container maxWidth="sm" sx={{ py: 15, textAlign: "center" }}>
        <CheckCircleOutlineIcon sx={{ fontSize: 100, color: gold, mb: 3 }} />
        <Typography
          variant="h3"
          sx={{ fontFamily: "'Playfair Display', serif", mb: 2 }}
        >
          Teşekkür Ederiz!
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4 }}>
          Siparişiniz başarıyla alındı. Doğal taşlarınız en kısa sürede
          hazırlanıp yola çıkacaktır.
        </Typography>
        <Button
          href="/"
          variant="contained"
          sx={{ bgcolor: charcoal, borderRadius: 0, px: 5, py: 1.5 }}
        >
          ANASAYFAYA DÖN
        </Button>
      </Container>
    );
  }

  return (
    <Box sx={{ bgcolor: "#fcfcfc", minHeight: "100vh", py: 8 }}>
      <Container maxWidth="lg">
        <Typography
          variant="h3"
          sx={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 800,
            mb: 5,
            textAlign: "center",
          }}
        >
          Ödeme ve Teslimat
        </Typography>
        <Grid container spacing={4}>
          <Grid item xs={12} md={7}>
            <Paper
              elevation={0}
              sx={{ p: 4, border: "1px solid #eee", borderRadius: 0 }}
            >
              <form onSubmit={handlePay}>
                <Stack spacing={3}>
                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      borderBottom: `2px solid ${gold}`,
                      width: "fit-content",
                    }}
                  >
                    Teslimat Bilgileri
                  </Typography>
                  <TextField
                    fullWidth
                    label="Ad Soyad"
                    required
                    value={formData.fullName}
                    onChange={(e) =>
                      setFormData({ ...formData, fullName: e.target.value })
                    }
                  />
                  <TextField
                    fullWidth
                    label="Telefon"
                    required
                    name="phone"
                    value={formData.phone}
                    onChange={(e) => handleNumberInput(e, 10)}
                  />
                  <TextField
                    fullWidth
                    label="Teslimat Adresi"
                    multiline
                    rows={3}
                    required
                    value={formData.address}
                    onChange={(e) =>
                      setFormData({ ...formData, address: e.target.value })
                    }
                  />

                  <Typography
                    variant="h6"
                    sx={{
                      fontWeight: 700,
                      pt: 2,
                      borderBottom: `2px solid ${gold}`,
                      width: "fit-content",
                    }}
                  >
                    Kart Bilgileri
                  </Typography>
                  <TextField
                    fullWidth
                    label="Kart Üzerindeki İsim"
                    required
                    value={formData.cardHolder}
                    onChange={(e) =>
                      setFormData({ ...formData, cardHolder: e.target.value })
                    }
                  />
                  <TextField
                    fullWidth
                    label="Kart Numarası"
                    required
                    name="cardNumber"
                    value={formData.cardNumber}
                    onChange={(e) => handleNumberInput(e, 16)}
                  />

                  <Grid container spacing={2} sx={{ width: "100%", ml: 0 }}>
                    {" "}
                    {/* ml:0 ile sola yasladık */}
                    <Grid item xs={6} sx={{ pl: "0 !important" }}>
                      {" "}
                      {/* Sol kutuyu tam sola çektik */}
                      <TextField
                        fullWidth
                        label="Son Kullanma (AA/YY)"
                        required
                        placeholder="01/28"
                        value={formData.expiry}
                        onChange={handleExpiryInput}
                        inputProps={{ maxLength: 5 }}
                      />
                    </Grid>
                    <Grid item xs={6}>
                      <TextField
                        fullWidth
                        label="CVC"
                        required
                        name="cvc"
                        placeholder="123"
                        value={formData.cvc}
                        onChange={(e) => handleNumberInput(e, 3)}
                      />
                    </Grid>
                  </Grid>

                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1,
                      color: "success.main",
                      mt: 1,
                    }}
                  >
                    <SecurityIcon fontSize="small" />
                    <Typography variant="caption">
                      256-bit SSL Güvenli Ödeme
                    </Typography>
                  </Box>

                  <Button
                    type="submit"
                    variant="contained"
                    sx={{
                      bgcolor: charcoal,
                      py: 2,
                      fontWeight: 800,
                      borderRadius: 0,
                      "&:hover": { bgcolor: gold },
                    }}
                  >
                    $ {total.toLocaleString()} ÖDEMEYİ TAMAMLA
                  </Button>
                </Stack>
              </form>
            </Paper>
          </Grid>

          <Grid item xs={12} md={5}>
            <Paper
              elevation={0}
              sx={{ p: 4, bgcolor: charcoal, color: "#fff", borderRadius: 0 }}
            >
              <Typography
                variant="h5"
                sx={{
                  fontFamily: "'Playfair Display', serif",
                  mb: 3,
                  color: gold,
                }}
              >
                Sipariş Özeti
              </Typography>
              {items.map((item) => (
                <Box
                  key={item.id}
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    mb: 2,
                  }}
                >
                  <Typography variant="body2">
                    {item.name} x {item.quantity}
                  </Typography>
                  <Typography variant="body2">
                    $ {(item.price * item.quantity).toLocaleString()}
                  </Typography>
                </Box>
              ))}
              <Divider sx={{ bgcolor: alpha("#fff", 0.1), my: 2 }} />
              <Stack spacing={1}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    opacity: 0.6,
                  }}
                >
                  <Typography>Ara Toplam</Typography>
                  <Typography>$ {subTotal.toLocaleString()}</Typography>
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    opacity: 0.6,
                  }}
                >
                  <Typography>KDV (%20)</Typography>
                  <Typography>$ {tax.toLocaleString()}</Typography>
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    mt: 2,
                  }}
                >
                  <Typography variant="h5">Toplam</Typography>
                  <Typography
                    variant="h5"
                    sx={{ color: gold, fontWeight: 900 }}
                  >
                    $ {total.toLocaleString()}
                  </Typography>
                </Box>
              </Stack>
            </Paper>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
