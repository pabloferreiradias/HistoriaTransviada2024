import * as React from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useTheme } from "@mui/material/styles";

export default function Entrevistas(props) {
  const theme = useTheme();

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
          <div>
            <ul
              style={{
                listStyle: "none",
                padding: 0,
                display: "flex",
                flexWrap: "wrap",
              }}
            >
              {videoData.map((video) => (
                <li
                  key={video.id}
                  style={{
                    margin: "10px",
                    flex: "0 0 30%",
                    minWidth: "200px",
                  }}
                >
                  <a
                    href={video.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <img
                      src={video.preview}
                      alt={video.title}
                      style={{ width: "80%", height: "auto" }}
                    />
                    <p>{video.title}</p>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </Stack>
      </Container>
    </Box>
  );
}
