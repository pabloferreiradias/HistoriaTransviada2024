import * as React from "react";
import Link from "@mui/material/Link";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

export default function Citados(props) {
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
            sx={{
              textAlign: "left",
              color: "text.secondary",
              width: "100%",
              fontSize: "18px",
              marginTop: "0px",
            }}
          >
            Visualize a rede de autores citados nesse gráfico interativo gerado 
            no software de exploração de redes, o <Link
              href="https://gephi.org/"
              underline="none"
              target="_blank"
            >Gephi.</Link>
          </Typography>
          <Typography
            sx={{
              textAlign: "left",
              color: "text.secondary",
              width: "100%",
              fontSize: "18px",
              marginTop: "16px",
              marginBottom: "16px",
            }}
          >
            Os nós maiores são aqueles que tem mais importância na rede, por 
            serem citados mais vezes e se conectarem com o maior número de pessoas. 
            As cores indicam as comunidades que se formam dentro dessa rede, 
            permitindo reconhecer pequenos grupos que se aliam e se conectam, 
            mas também observar aquelas comunidades periféricas.
          </Typography>
          <iframe
            width="800px"
            height="600px"
            frameBorder="0"
            title="Retina"
            allowFullScreen
            src="https://ouestware.gitlab.io/retina/beta/#/graph/?url=https://gist.githubusercontent.com/ronaldcanabarro/891fa85384052a71961af7b409088963/raw/afd83cef435c47333da1cdecb29526842b94bc95/network-2ef1a423-fe2.gexf"
          ></iframe>
          <Typography
            sx={{
              textAlign: "left",
              color: "text.secondary",
              width: "100%",
              fontSize: "18px",
              marginTop: "64px",
            }}
          >
            Caso deseje baixar os dados para suas próprias análises estão disponíveis no Dataverse da Fundação Getúlio Vargas - FGV:
          </Typography>
          <Typography
            borderColor="primary.main"
            border={2}
            p={2}
            sx={{
              textAlign: "center",
              color: "text.secondary",
              width: "100%",
              marginTop: "0px",
              marginBottom: "32px",
            }}
          >
            Historiografia das dissidências sexuais e desobediências de gênero na pós-graduação em História no Brasil. Disponível em:{" "}
            <Link
              href="https://hdl.handle.net/10438.3/FK2/TXAZ56"
              target="_blank"
              rel="noreferrer noopener"
            >
              https://hdl.handle.net/10438.3/FK2/TXAZ56.
            </Link>
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
