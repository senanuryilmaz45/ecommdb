import React from "react";
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Badge,
  Button,
  Box,
  Container,
  alpha,
} from "@mui/material";
import ShoppingCartIcon from "@mui/icons-material/ShoppingCart";
import { useCart } from "../context/CartContext";
import { Link, useLocation } from "react-router-dom";

export default function Header() {
  const { items } = useCart();
  const location = useLocation();

  // Calculate total items in basket
  const totalCount = items.reduce((sum, item) => sum + (item.quantity || 1), 0);

  const goldColor = "#c5a059";
  const logoUrl =
    "https://meslektasassetsaws.s3.eu-central-1.amazonaws.com/uploads/bad9dfde-2169-451d-9317-eb10dc88fdd8.png";

  const navItems = [
    { label: "Anasayfa", path: "/" },
    { label: "Ürünler", path: "/products" },
    { label: "Hakkımızda", path: "/about" },
    { label: "Fabrikamız", path: "/factory" },
    { label: "İletişim", path: "/contact" }, 
  ];

  return (
    <AppBar
      position="sticky"
      sx={{
        backgroundColor: alpha("#1a1a1a", 0.95),
        backdropFilter: "blur(10px)",
        boxShadow: `0 4px 20px ${alpha("#000", 0.4)}`,
        borderBottom: `1px solid ${alpha(goldColor, 0.3)}`,
      }}
    >
      <Container maxWidth="xl">
        <Toolbar sx={{ py: 0.5, px: 0 }}>
          {/* Brand Identity Section */}
          <Box
            component={Link}
            to="/"
            sx={{
              display: "flex",
              alignItems: "center",
              textDecoration: "none",
              flexGrow: 1,
            }}
          >
            <Box
              component="img"
              src={logoUrl}
              alt="Yılmaz Mermer Logo"
              sx={{
                height: { xs: "55px", md: "75px" },
                width: { xs: "55px", md: "75px" },
                borderRadius: "50%",
                objectFit: "cover",
                mr: 2,
                backgroundColor: "#fff",
                p: 0.5,
                border: `1px solid ${goldColor}`,
                transition: "0.4s ease",
                "&:hover": {
                  boxShadow: `0 0 20px ${alpha(goldColor, 0.6)}`,
                  transform: "rotate(5deg)",
                },
              }}
            />
            <Box>
              <Typography
                variant="h6"
                sx={{
                  color: "#fff",
                  fontWeight: 900,
                  letterSpacing: "2px",
                  textTransform: "uppercase",
                  fontSize: { xs: "0.9rem", md: "1.3rem" },
                  lineHeight: 1,
                }}
              >
                Yılmaz Mermer
              </Typography>
              <Typography
                variant="caption"
                sx={{
                  color: goldColor,
                  letterSpacing: "3px",
                  fontSize: "0.6rem",
                  display: { xs: "none", sm: "block" },
                }}
              >
                DOĞAL TAŞIN SANATI
              </Typography>
            </Box>
          </Box>

          {/* Desktop Navigation */}
          <Box
            sx={{
              display: { xs: "none", md: "flex" },
              alignItems: "center",
              gap: 1,
            }}
          >
            {navItems.map((item) => (
              <Button
                key={item.label}
                component={Link}
                to={item.path}
                sx={{
                  px: 2,
                  color: location.pathname === item.path ? goldColor : "#fff",
                  fontWeight: 600,
                  fontSize: "0.85rem",
                  letterSpacing: "1px",
                  position: "relative",
                  "&::after": {
                    content: '""',
                    position: "absolute",
                    bottom: 6,
                    left: "20%",
                    width: location.pathname === item.path ? "60%" : "0%",
                    height: "2px",
                    backgroundColor: goldColor,
                    transition: "width 0.3s ease",
                  },
                  "&:hover": {
                    color: goldColor,
                    backgroundColor: "transparent",
                    "&::after": { width: "60%" },
                  },
                }}
              >
                {item.label}
              </Button>
            ))}
          </Box>

          {/* Cart and User Actions */}
          <Box
            sx={{ ml: { xs: 1, md: 4 }, display: "flex", alignItems: "center" }}
          >
            <IconButton
              component={Link}
              to="/checkout"
              sx={{
                color: "#fff",
                transition: "0.3s ease",
                "&:hover": {
                  color: goldColor,
                  transform: "scale(1.1)",
                },
              }}
            >
              <Badge
                badgeContent={totalCount}
                sx={{
                  "& .MuiBadge-badge": {
                    backgroundColor: goldColor,
                    color: "#000",
                    fontWeight: "bold",
                  },
                }}
              >
                <ShoppingCartIcon sx={{ fontSize: "1.8rem" }} />
              </Badge>
            </IconButton>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
