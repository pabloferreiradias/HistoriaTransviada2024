import * as React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useTheme } from "@mui/material/styles";
import Divider from '@mui/material/Divider';

export default function Hero() {
  const theme = useTheme();

  return (
    <Box id="hero">
      <Container
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          pt: { xs: 14, sm: 20 },
          pb: { xs: 8, sm: 12 },
        }}
      >
        <Stack
          spacing={2}
          useFlexGap
          sx={{ alignItems: "center", width: "100%" }}
        >
          <img
            src={
              theme.palette.mode === "light"
                ? `img/logo.png`
                : `img/capa_youtube_cut.png`
            }
            alt={"Historia Transviada"}
            loading="lazy"
            width={"200px"}
          />
          <Typography
            sx={{
              textAlign: "center",
              color: "text.secondary",
              width: "100%",
              fontSize: "18px",
              marginTop: "32px",
            }}
          >
            Está chegando agora? Aqui você encontra uma curadoria de dados de
            teses e dissertações defendidas no Brasil, na pós-graduação em
            História, e que versam sobre as dissidências sexuais e
            desobediências de gênero. Os dados textuais minerados das teses e
            dissertações e as visualizações dispostas, estão organizados para
            auxiliar novas pesquisas e, ao mesmo tempo, serem um espaço de
            memória de parte da história da historiografia brasileira.
          </Typography>
          <Typography
            sx={{
              textAlign: "center",
              color: "text.secondary",
              width: "100%",
              fontSize: "18px",
            }}
          >
            Explore os dados aqui no site e conheça as redes sociais do projeto
            no{" "}
            <Link
              href="https://www.youtube.com/@historiatransviada"
              target="_blank"
              rel="noreferrer noopener"
            >
              YouTube
            </Link>{" "}
            e no{" "}
            <Link
              href="https://www.instagram.com/historiatransviada/"
              target="_blank"
              rel="noreferrer noopener"
            >
              Instagram
            </Link>
            . <br />
            Temos também um vídeo explicativo sobre o funcionamento das ferramentas do site, <Link
              href="https://www.youtube.com/@historiatransviada"
              target="_blank"
              rel="noreferrer noopener"
            >
              clique aqui.
            </Link>
          </Typography>
          <Typography
            sx={{
              textAlign: "center",
              color: "text.secondary",
              width: "100%",
              fontSize: "18px",
            }}
          >
            Esse portal e suas redes sociais, nasceram a partir de uma Tese de
            doutorado em História, Política e Bens Culturais defendida na
            Fundação Getúlio Vargas - FGV, do Rio de Janeiro - RJ.
          </Typography>
          <Typography
            sx={{
              textAlign: "center",
              color: "text.secondary",
              width: "100%",
              fontSize: "18px",
            }}
          >
            Caso queira visualizar a tese,{" "}
            <Link
              href="https://repositorio.fgv.br/items/bf06b4a6-e41c-4b46-99dc-3db567a4d60d"
              target="_blank"
              rel="noreferrer noopener"
            >
              clique aqui
            </Link>
            .
          </Typography>
          <Typography
            borderColor="primary.main"
            border={2}
            p={2}
            sx={{
              textAlign: "center",
              color: "text.secondary",
              width: "100%",
              marginTop: "64px",
            }}
          >
            Como citar esse projeto: (formato ABNT): CANABARRO, Ronald.
            historiatransviada.com - dar a ver uma historiografia pública
            digital. Rio de Janeiro, 2024. Disponível em:
            https://www.historiotransviada.com/. Acesso em: (insira a data do
            seu acesso)
          </Typography>
        </Stack>
      </Container>
      <Divider />
    </Box>
  );
}
