import * as React from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import IconButton from "@mui/material/IconButton";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import InstagramIcon from "@mui/icons-material/Instagram";
import YouTubeIcon from "@mui/icons-material/YouTube";
import { useTheme } from "@mui/material/styles";
import { red, blue } from "@mui/material/colors";

function Copyright() {
  return (
    <Typography variant="body2" sx={{ color: "text.secondary", mt: 1 }}>
      {"Criado Por: "}
      <Link
        color="text.secondary"
        target="_blank"
        href="https://www.linkedin.com/in/pablo-dias-aa023599/"
      >
        Pablo Dias
      </Link>
      &nbsp;
      {new Date().getFullYear()}
    </Typography>
  );
}

export default function Footer() {
  const theme = useTheme();

  return (
    <div>
      <Container
        id="footer_main_container"
        sx={{
          display: "flex",
          flexDirection: { sm: "column", md: "row" },
          gap: { xs: 4, sm: 8 },
          pt: { xs: 8, sm: 10 },
          alignItems: "flex-start",
          justifyContent: "center",
        }}
      >
        <Box
          id="footer_first_box"
          sx={{
            display: "flex",
            flexDirection: { xs: "row", sm: "column" },
            width: "40%",
            justifyContent: "center",
          }}
        >
          <Stack
            direction="row"
            spacing={"64px"}
            alignItems="center"
            mb={"64px"}
          >
            <Link
              href="https://www.faperj.br/"
              underline="none"
              target="_blank"
            >
              <img
                srcSet={
                  theme.palette.mode === "light"
                    ? `img/faperj.png`
                    : `img/faperj_branco.png`
                }
                src={
                  theme.palette.mode === "light"
                    ? `img/faperj.png`
                    : `img/faperj_branco.png`
                }
                alt={"Faperj"}
                loading="lazy"
                style={{ objectFit: "contain" }}
                width={"150px"}
              />
            </Link>
            <Link href="https://cpdoc.fgv.br/" underline="none" target="_blank">
              <img
                srcSet={`${`img/fgv.png`}?w=164&h=164&fit=crop&auto=format&dpr=2 1x`}
                src={`${`img/fgv.png`}?w=164&h=164&fit=crop&auto=format`}
                alt={"FGV"}
                loading="lazy"
                style={{ objectFit: "contain" }}
                width={"150px"}
              />
            </Link>
          </Stack>
          <Stack direction="row" spacing={"64px"} alignItems="center">
            <Link
              href="https://www.gov.br/capes/pt-br"
              underline="none"
              target="_blank"
            >
              <img
                srcSet={`${`img/capes.jpg`}?w=164&h=164&fit=crop&auto=format&dpr=2 2x`}
                src={`${`img/capes.jpg`}?w=164&h=164&fit=crop&auto=format`}
                alt={"Capes"}
                loading="lazy"
                style={{ objectFit: "contain" }}
                width={"150px"}
              />
            </Link>
            <Link
              href="https://www.forumsabereshistoricos.com/selo-saberes-historicos"
              underline="none"
              target="_blank"
            >
              <img
                srcSet={`${`img/saberes-historicos.png`}?w=164&h=164&fit=crop&auto=format&dpr=2 2x`}
                src={`${`img/saberes-historicos.png`}?w=164&h=164&fit=crop&auto=format`}
                alt={"Saberes Historicos"}
                loading="lazy"
                style={{ objectFit: "contain" }}
                width={"150px"}
              />
            </Link>
          </Stack>
        </Box>
        <Box
          sx={{
            display: "flex",
            flexDirection: { xs: "column", sm: "column" },
            width: "60%",
            justifyContent: "space-between",
          }}
        >
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              width: "100%",
              justifyContent: "space-between",
            }}
          >
            <Box
              sx={{
                display: { xs: "none", sm: "flex" },
                flexDirection: "column",
                gap: 1,
              }}
            >
              <Typography variant="body2" sx={{ fontWeight: "medium" }}>
                Dados
              </Typography>
              <Link
                color="text.secondary"
                variant="body2"
                href="/dashboad.html"
              >
                Dashboard de Pesquisas
              </Link>
              <Link
                color="text.secondary"
                variant="body2"
                href="/entrevistas.html"
              >
                Entrevistas
              </Link>
            </Box>
            <Box
              sx={{
                display: { xs: "none", sm: "flex" },
                flexDirection: "column",
                gap: 1,
              }}
            >
              <Typography variant="body2" sx={{ fontWeight: "medium" }}>
                Redes e Dados Textuais
              </Typography>
              <Link color="text.secondary" variant="body2" href="/voyant.html">
                Voyant Tools
              </Link>
              <Link
                color="text.secondary"
                variant="body2"
                href="/orientadores.html"
              >
                Rede de Orientadores e Bancas
              </Link>
              <Link color="text.secondary" variant="body2" href="/citados.html">
                Rede de Autorias Citadas
              </Link>
            </Box>
            <Box
              sx={{
                display: { xs: "none", sm: "flex" },
                flexDirection: "column",
                gap: 1,
              }}
            >
              <Typography variant="body2" sx={{ fontWeight: "medium" }}>
                Sobre
              </Typography>
              <Link color="text.secondary" variant="body2" href="/projeto.html">
                Projeto
              </Link>
              <Link color="text.secondary" variant="body2" href="/autoria.html">
                Autoria
              </Link>
              <Link color="text.secondary" variant="body2" href="/contribua.html">
                Contribua
              </Link>
            </Box>
          </Box>
          <Box
            sx={{
              display: "flex",
              flexDirection: { xs: "column", sm: "row" },
              width: "100%",
              justifyContent: "space-between",
              marginTop: "64px",
            }}
          >
            <iframe
              src="https://open.spotify.com/embed/playlist/46ub5PpYGNNmcNDLLCqrhn?utm_source=generator&theme=0"
              width="100%"
              height="152"
              frameBorder="0"
              allowfullScreen=""
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              style={{ borderRadius: "16px" }}
            ></iframe>
          </Box>
        </Box>
      </Container>
      <Container
        sx={{
          display: "flex",
          flexDirection: "row",
          alignItems: "left",
          gap: { xs: 4, sm: 8 },
          pt: { xs: 4, sm: 4 },
          textAlign: { sm: "center", md: "left" },
        }}
      >
        <Stack
          direction="column"
          spacing={1}
          useFlexGap
          sx={{
            justifyContent: "right",
            color: "text.secondary",
            width: "50%",
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: "medium" }}>
            Nota
          </Typography>
          <Typography variant="body2" sx={{ fontWeight: "medium" }}>
            Todo o conteúdo aqui disposto está presente em plataformas com informações públicas, não ferindo assim nenhuma legislação sobre privacidade.
          </Typography>
        </Stack>
        <Stack
          direction="column"
          spacing={1}
          useFlexGap
          sx={{
            justifyContent: "right",
            color: "text.secondary",
            width: "50%",
          }}
        >
          <Typography variant="body2" sx={{ fontWeight: "medium" }}>
            Licença de uso e compartilhamento
          </Typography>
          <Link
            href="http://creativecommons.org/licenses/by-sa/4.0/"
            underline="none"
            target="_blank"
          >
            <img
              srcSet={`${`img/creative.png`}`}
              src={`${`img/creative.png`}`}
              alt={"Creative Commons Atribuição-CompartilhaIgual 4.0 Internacional"}
              loading="lazy"
              style={{ objectFit: "contain" }}
              width={"80px"}
            />
          </Link>
          <Typography variant="body2" sx={{ fontWeight: "medium" }}>
            Esta obra possui uma Licença <Link
              href="http://creativecommons.org/licenses/by-sa/4.0/"
              underline="none"
              target="_blank"
            >Creative Commons Atribuição-CompartilhaIgual 4.0 Internacional</Link>
          </Typography>
        </Stack>
      </Container>
      <Container
        sx={{
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          gap: { xs: 4, sm: 8 },
          py: { xs: 8, sm: 10 },
          textAlign: { sm: "center", md: "left" },
        }}
      >
        <Copyright />
        <Stack
          direction="row"
          spacing={1}
          useFlexGap
          sx={{
            justifyContent: "right",
            color: "text.secondary",
            width: "75%",
          }}
        >
          <IconButton
            color="inherit"
            size="small"
            href="https://www.instagram.com/historiatransviada/"
            target="_blank"
            aria-label="Instagram"
            sx={{ alignSelf: "center" }}
          >
            <InstagramIcon sx={{ color: blue[900] }} />
          </IconButton>
          <IconButton
            color="inherit"
            size="small"
            href="https://www.youtube.com/@historiatransviada"
            aria-label="Youtube"
            target="_blank"
            sx={{ alignSelf: "center" }}
          >
            <YouTubeIcon sx={{ color: red[900] }} />
          </IconButton>
        </Stack>
      </Container>
    </div>
  );
}
