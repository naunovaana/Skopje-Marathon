import {
  AppBar,
  Box,
  Button,
  Container,
  CssBaseline,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Toolbar,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom"; // 👈
import MenuIcon from "@mui/icons-material/Menu";
import { socialIcons } from "../dataHolder/dataHolder";

type Props = {};

const Header = (props: Props) => {
  const [open, setOpen] = useState(false);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { label: "Home", path: "/" },
    { label: "About", path: "#program" }, 
    { label: "Contestants", path: "/contestants" },
    { label: "Contact", path: "#" },
  ];

  const handleNavClick = (path: string) => {
    if (path.startsWith("#")) {
      const sectionId = path.substring(1); 

    
      if (location.pathname === "/") {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: "smooth" });
        }
      } else {
      
        navigate("/");
        setTimeout(() => {
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior: "smooth" });
          }
        }, 100); 
      }
    } else if (path !== "#") {
      
      navigate(path);
    }
    setOpen(false); 
  };

  return (
    <AppBar position="static" sx={{ bgcolor: "primary.main" }}>
      <CssBaseline />
      <Container maxWidth="lg">
        <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
          <IconButton edge="start" color="inherit" aria-label="logo" component={Link} to="/">
            <img
              src="/navbar.png"
              alt="Skopje Marathon Logo"
              style={{ width: 100, height: 40 }}
            />
          </IconButton>

          {/* Desktop Menu */}
          {!isMobile && (
            <>
              <Box sx={{ display: "flex", gap: 2 }}>
                {navLinks.map((link) => (
                  <Button
                    key={link.label}
                    color="inherit"
                    onClick={() => handleNavClick(link.path)} // 👈
                  >
                    {link.label}
                  </Button>
                ))}
              </Box>
              <Box sx={{ display: "flex", gap: 2 }}>
                {socialIcons.map((icon) => (
                  <IconButton key={icon.alt} edge="start" color="inherit">
                    <img
                      src={icon.src}
                      alt={icon.alt}
                      style={{ width: 25, height: 25 }}
                    />
                  </IconButton>
                ))}
              </Box>
            </>
          )}

          {/* Mobile menu */}
          {isMobile && (
            <IconButton color="inherit" onClick={() => setOpen(true)}>
              <MenuIcon />
            </IconButton>
          )}
        </Toolbar>
      </Container>

      <Drawer anchor="right" open={open} onClose={() => setOpen(false)}>
        <Box sx={{ width: 250 }} role="presentation">
          <List>
            {navLinks.map((link) => (
              <ListItem key={link.label} disablePadding>
                <ListItemButton onClick={() => handleNavClick(link.path)}>
                  <ListItemText primary={link.label} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
          <Divider />
          <Box sx={{ display: "flex", justifyContent: "center", gap: 2, p: 2 }}>
            {socialIcons.map((icon) => (
              <IconButton key={icon.alt} edge="start" color="inherit">
                <img
                  src={icon.src}
                  alt={icon.alt}
                  style={{ width: 25, height: 25 }}
                />
              </IconButton>
            ))}
          </Box>
        </Box>
      </Drawer>
    </AppBar>
  );
};

export default Header;
