import * as React from "react";
import Box from "@mui/material/Box";
import ButtonBase from "@mui/material/ButtonBase";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

export default function Entrevistas(props) {
  const videoData = [
    {
      id: "8ouAnlVitio",
      title: "Apresentação do projeto e do canal História Transviada",
      link: "https://www.youtube.com/watch?v=8ouAnlVitio",
      preview: "https://img.youtube.com/vi/8ouAnlVitio/maxresdefault.jpg",
    },
    {
      id: "pqIP8ZQ8K34",
      title: "Entrevista com João Gomes Júnior",
      link: "https://www.youtube.com/watch?v=pqIP8ZQ8K34",
      preview: "https://img.youtube.com/vi/pqIP8ZQ8K34/maxresdefault.jpg",
    },
    {
      id: "GkWTztXCLFQ",
      title: "Entrevista com Kyara Vieira",
      link: "https://www.youtube.com/watch?v=GkWTztXCLFQ",
      preview: "https://img.youtube.com/vi/GkWTztXCLFQ/maxresdefault.jpg",
    },
    {
      id: "LsFkSMH4oBk",
      title: "Entrevista com Caio Tedesco",
      link: "https://www.youtube.com/watch?v=LsFkSMH4oBk",
      preview: "https://img.youtube.com/vi/LsFkSMH4oBk/maxresdefault.jpg",
    },
    {
      id: "tKSc0j0lqmU",
      title: "Entrevista com Lauri Miranda Silva",
      link: "https://www.youtube.com/watch?v=tKSc0j0lqmU",
      preview: "https://img.youtube.com/vi/tKSc0j0lqmU/maxresdefault.jpg",
    },
    {
      id: "S9HKeih5DGM",
      title: "Entrevista com Rita Colaço",
      link: "https://www.youtube.com/watch?v=S9HKeih5DGM",
      preview: "https://img.youtube.com/vi/S9HKeih5DGM/maxresdefault.jpg",
    },
    {
      id: "eCSJE_yuSXw",
      title: "Entrevista com Rhanielly Pereira Pinto",
      link: "https://www.youtube.com/watch?v=eCSJE_yuSXw",
      preview: "https://img.youtube.com/vi/eCSJE_yuSXw/maxresdefault.jpg",
    },
    {
      id: "lMRsYtsgI5w",
      title: "Entrevista com Elias Veras",
      link: "https://www.youtube.com/watch?v=lMRsYtsgI5w",
      preview: "https://img.youtube.com/vi/lMRsYtsgI5w/maxresdefault.jpg",
    },
    {
      id: "j7PEUTdCZJk",
      title: "Entrevista com Michele Pires",
      link: "https://www.youtube.com/watch?v=j7PEUTdCZJk",
      preview: "https://img.youtube.com/vi/j7PEUTdCZJk/maxresdefault.jpg",
    },
    {
      id: "XhlwiQDIEYA",
      title: "Entrevista com Paulo Roberto Souto Maior Junior",
      link: "https://www.youtube.com/watch?v=XhlwiQDIEYA",
      preview: "https://img.youtube.com/vi/XhlwiQDIEYA/maxresdefault.jpg",
    },
    {
      id: "v7-Sjepr18E",
      title: "Entrevista com Nádia Nogueira",
      link: "https://www.youtube.com/watch?v=v7-Sjepr18E",
      preview: "https://img.youtube.com/vi/v7-Sjepr18E/maxresdefault.jpg",
    },
  ];

  const [selected, setSelected] = React.useState(videoData[0]);
  // Só dá autoplay depois que o usuário escolhe um vídeo
  const [autoplay, setAutoplay] = React.useState(false);
  const playerRef = React.useRef(null);

  const handleSelect = (video) => {
    setSelected(video);
    setAutoplay(true);
    // No celular a lista fica abaixo do player, então volta até ele
    playerRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  return (
    <Box id="hero">
      <Container
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          pt: { xs: 10, sm: 16 },
          pb: { xs: 0, sm: 0 },
        }}
      >
        <Stack
          spacing={2}
          useFlexGap
          sx={{ alignItems: "center", width: "100%" }}
        >
          <Typography
            variant="h2"
          >
            Entrevistas
          </Typography>
          <Typography
            sx={{
              textAlign: "left",
              color: "text.secondary",
              width: "100%",
              fontSize: "18px",
              marginTop: "0px",
              marginBottom: "36px",
            }}
          >
            Para a realização da pesquisa, conversei com dez pessoas pesquisadoras da área sobre as motivações, as dificuldades e outros detalhes sobre a feitura de suas teses e dissertações. Todas estão disponíveis aqui e no canal do Youtube.
          </Typography>
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "minmax(0, 2fr) minmax(0, 1fr)" },
              gap: 3,
              width: "100%",
              pb: 6,
            }}
          >
            {/* Player */}
            <Box ref={playerRef} sx={{ scrollMarginTop: "100px", alignSelf: "start" }}>
              <Box
                // A key recria o iframe e evita sujar o histórico do navegador
                key={selected.id}
                component="iframe"
                src={`https://www.youtube-nocookie.com/embed/${selected.id}?rel=0${
                  autoplay ? "&autoplay=1" : ""
                }`}
                title={selected.title}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                sx={{
                  display: "block",
                  width: "100%",
                  aspectRatio: "16 / 9",
                  border: 0,
                  borderRadius: 2,
                  bgcolor: "black",
                }}
              />
              <Typography variant="h5" component="h3" aria-live="polite" sx={{ mt: 2 }}>
                {selected.title}
              </Typography>
            </Box>

            {/* Lista de vídeos: rola ao lado do player em telas grandes */}
            <Box sx={{ position: "relative" }}>
              <Box
                component="ul"
                sx={{
                  listStyle: "none",
                  m: 0,
                  p: 0,
                  position: { md: "absolute" },
                  inset: { md: 0 },
                  overflowY: { md: "auto" },
                }}
              >
                {videoData.map((video) => {
                  const active = video.id === selected.id;
                  return (
                    <li key={video.id}>
                      <ButtonBase
                        onClick={() => handleSelect(video)}
                        aria-current={active ? "true" : undefined}
                        focusRipple
                        sx={{
                          width: "100%",
                          justifyContent: "flex-start",
                          gap: 1.5,
                          p: 1,
                          borderRadius: 2,
                          textAlign: "left",
                          bgcolor: active ? "action.selected" : "transparent",
                          "&:hover": { bgcolor: active ? "action.selected" : "action.hover" },
                          "&.Mui-focusVisible": {
                            outline: "2px solid",
                            outlineColor: "primary.main",
                            outlineOffset: "-2px",
                          },
                        }}
                      >
                        <Box
                          component="img"
                          // mqdefault existe para todo vídeo e é leve
                          src={`https://img.youtube.com/vi/${video.id}/mqdefault.jpg`}
                          alt=""
                          loading="lazy"
                          sx={{
                            width: 128,
                            flexShrink: 0,
                            aspectRatio: "16 / 9",
                            objectFit: "cover",
                            borderRadius: 1,
                          }}
                        />
                        <Typography variant="body2" sx={{ fontWeight: active ? 700 : 400 }}>
                          {video.title}
                        </Typography>
                      </ButtonBase>
                    </li>
                  );
                })}
              </Box>
            </Box>
          </Box>
        </Stack>
      </Container>
    </Box>
  );
}