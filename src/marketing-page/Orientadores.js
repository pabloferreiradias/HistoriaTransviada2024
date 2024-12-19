import * as React from "react";
import Link from "@mui/material/Link";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

export default function Orientadores(props) {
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
              fontSize: "18px",
              marginTop: "32px",
            }}
          >
            Quem são as pessoas pesquisadoras e/ou docentes que mais orientam? E
            as que circulam participando de bancas? Como isso pode nos ajudar a
            entender a rede de intelectuais que orienta e valida esse
            conhecimento produzido?
          </Typography>
          <Typography
            sx={{
              textAlign: "center",
              color: "text.secondary",
              width: "100%",
              fontSize: "18px",
              marginTop: "16px",
            }}
          >
            Visualize a rede de orientadores e bancas nesse gráfico interativo
            gerado no Gephi.
          </Typography>
          <Typography
            sx={{
              textAlign: "center",
              color: "text.secondary",
              width: "100%",
              fontSize: "18px",
              marginTop: "16px",
            }}
          >
            Os nós mais densos são aqueles que tem uma maior importância na
            rede, por serem orientadores e/ou participantes de bancas mais
            vezes.
          </Typography>
          <Typography
            sx={{
              textAlign: "center",
              color: "text.secondary",
              width: "100%",
              fontSize: "18px",
              marginTop: "16px",
            }}
          >
            As cores indicam as comunidades que se formam dentro dessa rede,
            permitindo reconhecer pequenos grupos que se aliam e se conectam,
            mas também observar aquelas comunidades periféricas, que não se
            ligam às demais
          </Typography>
          <iframe
            width="800px"
            height="600px"
            frameBorder="0"
            title="Retina"
            allowFullScreen
            src="https://ouestware.gitlab.io/retina/beta/#/graph/?url=https://gist.githubusercontent.com/ronaldcanabarro/072700187942930593e63f4a338fcf16/raw/19ebcb250725eb39240dc491ba1c7ca9ef3283e4/network-e41e3c29-21d.gexf"
          ></iframe>
          <Typography
            sx={{
              textAlign: "center",
              color: "text.secondary",
              width: "100%",
              fontSize: "18px",
            }}
          >
            Caso deseje baixar os dados para suas próprias análises estão
            disponíveis no Dataverse da Fundação Getúlio Vargas - FGV. Confira
            abaixo:
          </Typography>
          <Typography
            sx={{
              textAlign: "center",
              color: "text.secondary",
              width: "100%",
              marginTop: "64px",
            }}
          >
            CANABARRO, Ronald, 2024, "Orientações e bancas de avaliação das teses
            e dissertações da historiografia das dissidências sexuais e
            desobediências de gênero na pós-graduação em História no Brasil -
            1994-2022",
            <Link
              href="https://hdl.handle.net/10438.3/FK2/DXSEBY"
              target="_blank"
              rel="noreferrer noopener"
            >
              https://hdl.handle.net/10438.3/FK2/DXSEBY
            </Link>
            , FGV, V1
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
