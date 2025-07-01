import * as React from "react";
import { styled, alpha } from "@mui/material/styles";
import Box from "@mui/material/Box";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import Container from "@mui/material/Container";
import MenuItem from "@mui/material/MenuItem";
import Drawer from "@mui/material/Drawer";
import MenuIcon from "@mui/icons-material/Menu";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import ColorModeIconDropdown from "../../shared-theme/ColorModeIconDropdown";
import Menu from "@mui/material/Menu";
import Link from "@mui/material/Link";
import InstagramIcon from "@mui/icons-material/Instagram";
import YouTubeIcon from "@mui/icons-material/YouTube";
import { red, blue } from '@mui/material/colors';
import { useTheme } from "@mui/material/styles";

const StyledToolbar = styled(Toolbar)(({ theme }) => ({
  display: "flex",
  alignItems: "center",
  justifyContent: "space-between",
  flexShrink: 0,
  borderRadius: `calc(${theme.shape.borderRadius}px + 8px)`,
  backdropFilter: "blur(24px)",
  border: "1px solid",
  borderColor: (theme.vars || theme).palette.divider,
  backgroundColor: theme.vars
    ? `rgba(${theme.vars.palette.background.defaultChannel} / 0.4)`
    : alpha(theme.palette.background.default, 0.4),
  boxShadow: (theme.vars || theme).shadows[1],
  padding: "8px 12px",
}));

export default function AppAppBar() {
  const [open, setOpen] = React.useState(false);

  const [anchorEl, setAnchorEl] = React.useState(null);
  const open2 = Boolean(anchorEl);

  const [anchorEl3, setAnchorEl3] = React.useState(null);
  const open3 = Boolean(anchorEl3);

  const toggleDrawer = (newOpen) => () => {
    setOpen(newOpen);
  };

  const handleClick = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleClick3 = (event) => {
    setAnchorEl3(event.currentTarget);
  };

  const handleClose3 = () => {
    setAnchorEl3(null);
  };

  const theme = useTheme();

  return (
    <AppBar
      position="fixed"
      enableColorOnDark
      sx={{
        boxShadow: 0,
        bgcolor: "transparent",
        backgroundImage: "none",
        mt: "calc(var(--template-frame-height, 0px) + 28px)",
      }}
    >
      <Container maxWidth="lg">
        <StyledToolbar variant="dense" disableGutters>
          <Box
            sx={{
              flexGrow: 1,
              display: "flex",
              alignItems: "center",
              px: 0,
              alignContent: "center",
            }}
          >
            <Box
              sx={{
                width: "100%",
                display: { xs: "none", md: "flex" },
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <img
                src={
                  theme.palette.mode === "light"
                    ? `img/logo.png`
                    : `img/capa_youtube_cut.png`
                }
                alt={"Historia Transviada"}
                loading="lazy"
                width={"100px"}
              />
              
              <Button variant="text" color="info" size="large" href="/dashboad.html">
                HOME
              </Button>

              <Button
                variant="text"
                color="info"
                size="large"
                id="dados-externos-button"
                aria-controls={open2 ? "dados-externos-menu" : undefined}
                aria-haspopup="true"
                aria-expanded={open2 ? "true" : undefined}
                onClick={handleClick}
              >
                REDES E DADOS TEXTUAIS
              </Button>
              <Menu
                id="dados-externos-menu"
                anchorEl={anchorEl}
                open={open2}
                onClose={handleClose}
                MenuListProps={{
                  "aria-labelledby": "dados-externos-button",
                }}
              >
                <MenuItem onClick={handleClose}>
                  <Link underline="none" href="/voyant.html">
                    VOYANT TOOLS
                  </Link>
                </MenuItem>
                <MenuItem onClick={handleClose}>
                  <Link underline="none" href="/orientadores.html">
                    REDE DE ORIENTADORES E BANCAS
                  </Link>
                </MenuItem>
                <MenuItem onClick={handleClose}>
                  <Link underline="none" href="/citados.html">
                    REDE DE AUTORIAS CITADAS
                  </Link>
                </MenuItem>
              </Menu>

              <Button
                variant="text"
                color="info"
                size="large"
                href="/entrevistas.html"
              >
                ENTREVISTAS
              </Button>

              {/* <img
                src={
                  theme.palette.mode === "light"
                    ? `img/logo.png`
                    : `img/capa_youtube_cut.png`
                }
                alt={"Historia Transviada"}
                loading="lazy"
                width={"100px"}
              /> */}

              <Button
                variant="text"
                color="info"
                size="large"
                id="sobre-button"
                aria-controls={open3 ? "sobre-menu" : undefined}
                aria-haspopup="true"
                aria-expanded={open3 ? "true" : undefined}
                onClick={handleClick3}
              >
                SOBRE
              </Button>
              <Menu
                id="sobre-menu"
                anchorEl={anchorEl3}
                open={open3}
                onClose={handleClose3}
                MenuListProps={{
                  "aria-labelledby": "sobre-button",
                }}
              >
                <MenuItem onClick={handleClose3}>
                  <Link underline="none" href="/projeto.html">
                    O PROJETO
                  </Link>
                </MenuItem>
                <MenuItem onClick={handleClose3}>
                  <Link underline="none" href="/autoria.html">
                    A AUTORIA
                  </Link>
                </MenuItem>
              </Menu>
              <Button variant="text" color="info" size="large" href="/contribua.html">
                CONTRIBUA
              </Button>

              <Button variant="text" color="info" size="large" href="/contato.html">
                CONTATO
              </Button>

              <IconButton
                color="inherit"
                size="large"
                target="_blank"
                href="https://www.instagram.com/historiatransviada/"
                aria-label="Instagram"
                sx={{ alignSelf: "center" }}
              >
                <InstagramIcon sx={{ color: blue[900] }} />
              </IconButton>
              <IconButton
                color="inherit"
                size="large"
                target="_blank"
                href="https://www.youtube.com/@historiatransviada"
                aria-label="Youtube"
                sx={{ alignSelf: "center" }}
              >
                <YouTubeIcon sx={{ color: red[900] }} />
              </IconButton>

              <ColorModeIconDropdown />

            </Box>


          </Box>
          <Box sx={{ display: { xs: "flex", md: "none" }, gap: 1 }}>
            <ColorModeIconDropdown size="medium" />
            <IconButton aria-label="Menu button" onClick={toggleDrawer(true)}>
              <MenuIcon />
            </IconButton>
            <Drawer
              anchor="top"
              open={open}
              onClose={toggleDrawer(false)}
              PaperProps={{
                sx: {
                  top: "var(--template-frame-height, 0px)",
                },
              }}
            >
              <Box sx={{ p: 2, backgroundColor: "background.default" }}>
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                  }}
                >
                  <IconButton onClick={toggleDrawer(false)}>
                    <CloseRoundedIcon />
                  </IconButton>
                </Box>

                <MenuItem>
                  <Link underline="none" href="/">
                    Home
                  </Link>
                </MenuItem>
                <MenuItem>
                  <Link underline="none" href="/dashboad.html">
                    Dashboad de Pesquisas
                  </Link>
                </MenuItem>
                <MenuItem>
                  <Link underline="none" href="/voyant.html">
                    Redes e Dados Textuais - Voyant Tools
                  </Link>
                </MenuItem>
                <MenuItem>
                  <Link underline="none" href="/orientadores.html">
                    Redes e Dados Textuais - Rede de Orientadores e Bancas
                  </Link>
                </MenuItem>
                <MenuItem>
                  <Link underline="none" href="/citados.html">
                    Redes e Dados Textuais - Rede de Autorias Citadas
                  </Link>
                </MenuItem>
                <MenuItem>
                  <Link underline="none" href="/entrevistas.html">
                    Entrevistas
                  </Link>
                </MenuItem>
                <MenuItem>
                  <Link underline="none" href="/projeto.html">
                    Sobre - O Projeto
                  </Link>
                </MenuItem>
                <MenuItem>
                  <Link underline="none" href="/autoria.html">
                    Sobre - A Autoria
                  </Link>
                </MenuItem>
                <MenuItem>
                  <Link
                    underline="none"
                    href="/contribua.html">
                    Contribua
                  </Link>
                </MenuItem>
                <MenuItem>
                  <Link
                    underline="none"
                    href="mailto:historiatransviada@gmail.com"
                  >
                    Contato
                  </Link>
                </MenuItem>

              </Box>
            </Drawer>
          </Box>
        </StyledToolbar>
      </Container>
    </AppBar>
  );
}
