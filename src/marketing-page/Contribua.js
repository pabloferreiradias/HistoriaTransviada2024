import * as React from "react";
import Link from "@mui/material/Link";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

export default function Projeto(props) {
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
          <Typography
            sx={{
              textAlign: "center",
              color: "text.secondary",
              width: "100%",
              fontWeight: "bold",
              fontSize: "22px",
              marginTop: "32px",
            }}
          >
            Contribua com o História Transviada
          </Typography>
          <Typography
            sx={{
              textAlign: "left",
              color: "text.secondary",
              width: "100%",
              fontSize: "18px",
              marginTop: "32px",
            }}
          >
            Fazer história tem um custo. História digital, mais ainda. Mas, acredito que vale cada centavo investido em memória, em presença, em resistência.
          </Typography>
          <Typography
            sx={{
              textAlign: "left",
              color: "text.secondary",
              width: "100%",
              fontSize: "18px",
            }}
          >
            O que oferecemos aqui te ajudou de alguma maneira? Acha importante que o projeto siga on-line e gratuito?
          </Typography>
          <Typography
            sx={{
              textAlign: "left",
              color: "text.secondary",
              width: "100%",
              fontSize: "18px",
            }}
          >
            Desde a criação da marca até o script que extrai dados das pesquisas, o projeto História Transviada já demandou um investimento significativo — de tempo, de corpo, de afeto e, claro, de dinheiro.
          </Typography>

          <Typography
            sx={{
              textAlign: "left",
              color: "text.secondary",
              width: "100%",
              fontSize: "18px",
            }}
          >
            Para que esta pesquisa, este acervo, este site, sejam mais que uma tese: sejam memória viva da historiografia das dissidências, ferramenta de consulta e provocação, espaço de debate e invenção futura, sua contribuição pode ser fundamental.
          </Typography>

          <Typography
            sx={{
              textAlign: "left",
              color: "text.secondary",
              width: "100%",
              fontWeight: "bold",
              fontSize: "22px",
              marginTop: "32px",
            }}
          >
            Por que contribuir?
          </Typography>

          <Typography
            sx={{
              textAlign: "left",
              color: "text.secondary",
              width: "100%",
              fontSize: "18px",
            }}
          >
            Contribuir é apoiar uma historiografia pública, digital, dissidente. É permitir que pesquisas, muitas vezes invisibilizadas, sejam divulgadas e fiquem acessíveis gratuitamente para quem tiver interesse no assunto.<br />
            É apostar em futuros onde nossas histórias não se perdem nas gavetas.<br />
            É fortalecer um sonho de arquivo comum, coletivo, para guardar e fazer circular o que produzimos.
          </Typography>

          <Typography
            sx={{
              textAlign: "left",
              color: "text.secondary",
              width: "100%",
              fontWeight: "bold",
              fontSize: "22px",
              marginTop: "32px",
            }}
          >
            Como apoiar
          </Typography>

          <Typography
            sx={{
              textAlign: "left",
              color: "text.secondary",
              width: "100%",
              fontSize: "18px",
            }}
          >
           Se você acredita neste projeto e pode contribuir financeiramente, qualquer valor ajuda — de verdade. Aqui está minha chave PIX:
          </Typography>

          <Typography
            sx={{
              textAlign: "left",
              color: "text.secondary",
              width: "100%",
              fontWeight: "bold",
              fontSize: "18px",
            }}
          >
            📎 historiatransviada@gmail.com
          </Typography>

          <Typography
            sx={{
              textAlign: "left",
              color: "text.secondary",
              width: "100%",
              fontSize: "18px",
            }}
          >
            Ajude a manter viva essa travessia histórica transviada.<br />
            A História agradece. E eu também. 🏳️‍🌈
          </Typography>


        </Stack>
      </Container>
    </Box>
  );
}
