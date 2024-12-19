import * as React from "react";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Link from "@mui/material/Link";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

export default function Hero() {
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
          sx={{ alignItems: "center",width:"100%", }}
        >
          <img
            src={`img/logo.png`}
            alt={"Historia Transviada"}
            loading="lazy"
            width={"260px"}
          />
          <Typography
            sx={{
              textAlign: "center",
              color: "text.secondary",
             width:"100%",
              fontSize: "18px",
              marginTop: "64px"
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
              width:"100%",
              fontSize: "18px",
            }}
          >
            Explore os dados aqui no site e conheça as redes sociais do projeto
            no YouTube e no Instagram.
          </Typography>
          <Typography
            sx={{
              textAlign: "center",
              color: "text.secondary",
              width:"100%",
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
              width:"100%",
              fontSize: "18px",
            }}
          >
            Caso queria visualizar a tese, clique aqui.
          </Typography>
          <Typography
            sx={{
              textAlign: "center",
              color: "text.secondary",
              width:"100%",
              marginTop: "64px"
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
    </Box>
  );
}
