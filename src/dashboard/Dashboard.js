import * as React from "react";

import { alpha } from "@mui/material/styles";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import AppNavbar from "./components/AppNavbar";
import Header from "./components/Header";
import MainGrid from "./components/MainGrid";
import Typography from "@mui/material/Typography";
import Link from "@mui/material/Link";

export default function Dashboard(props) {
  return (
    <Box sx={{ display: "flex" }}>
      <Box
        component="main"
        sx={(theme) => ({
          pt: 12,
          flexGrow: 1,
          backgroundColor: theme.vars
            ? `rgba(${theme.vars.palette.background.defaultChannel} / 1)`
            : alpha(theme.palette.background.default, 1),
          overflow: "auto",
        })}
      >
        <Stack
          spacing={2}
          sx={{
            alignItems: "center",
            mx: 3,
            pb: 5,
            mt: { xs: 8, md: 8 },
          }}
        >
          <Typography
            borderColor="primary.main"
            border={2}
            p={2}
            sx={{
              textAlign: "center",
              color: "text.secondary",
              width: "80%",
              marginTop: "64px",
              fontSize: "16px",
            }}
          >
            Explore pesquisas sobre dissidências sexuais e desobediências de gênero na pós-graduação em História no Brasil, entre 1994 e 2023. Navegue por dados interativos, descubra redes de saberes e analise os dados sobre as investigações que buscam romper silêncios e contar outras histórias
          </Typography>

          <Typography
            sx={{
              textAlign: "center",
              color: "text.secondary",
              width: "100%",
              fontSize: "16px",
            }}
          >
            O projeto também está no{" "}
            <Link
              href="https://www.instagram.com/historiatransviada/"
              target="_blank"
              rel="noreferrer noopener"
            >
              Instagram
            </Link>
            {" "}e no{" "}
            <Link
              href="https://www.youtube.com/@historiatransviada"
              target="_blank"
              rel="noreferrer noopener"
            >
              YouTube
            </Link>.{" "}
            Quer saber mais?{" "}
            <Link
              href="/projeto.html"
              rel="noreferrer noopener"
            >
              Clique aqui
            </Link>.{" "} <br />
            Para acessar a tese que deu origem a tudo,
            <Link
              href="https://repositorio.fgv.br/items/bf06b4a6-e41c-4b46-99dc-3db567a4d60d"
              target="_blank"
              rel="noreferrer noopener"
            >
              Clique aqui
            </Link>.{" "}
          </Typography>

          <MainGrid />

          <Typography
            borderColor="primary.main"
            border={2}
            p={2}
            sx={{
              textAlign: "center",
              color: "text.secondary",
              width: "80%",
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
      </Box>
    </Box>
  );
}
