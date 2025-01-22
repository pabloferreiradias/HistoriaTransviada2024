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
            Quem são as pessoas pesquisadoras e/ou docentes que mais orientam? E
            as que circulam participando de bancas? Como isso pode nos ajudar a
            entender a rede de intelectuais que orienta e valida esse
            conhecimento produzido?
          </Typography>
          <Typography
            sx={{
              textAlign: "left",
              color: "text.secondary",
              width: "100%",
              fontSize: "18px",
              marginTop: "16px",
              marginBotton: "16px",
            }}
          >
            Visualize a rede de orientadores e bancas nesse gráfico interativo gerado
            no software de exploração de redes, o <Link
              href="https://gephi.org/"
              underline="none"
              target="_blank"
            >Gephi.</Link><br />
            Os nós mais densos são aqueles que tem uma maior importância na rede, por serem orientadores e/ou participantes de bancas mais vezes. As cores indicam as comunidades que se formam dentro dessa rede, permitindo reconhecer pequenos grupos que se aliam e se conectam, mas também observar aquelas comunidades periféricas, que não se ligam às demais.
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
              textAlign: "left",
              color: "text.secondary",
              width: "100%",
              fontSize: "18px",
              marginBottom: '0px',
              paddingBottom: '0px',
              marginTop: "64px",
            }}
          >
            Caso deseje baixar os dados para suas próprias análises estão
            disponíveis no Dataverse da Fundação Getúlio Vargas - FGV. Confira
            abaixo:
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
            }}
          >
            Orientações e bancas de avaliação das teses e dissertações da historiografia 
            das 	dissidências sexuais e desobediências de gênero na pós-graduação em 
            História no 	Brasil – 1994-2022. Disponível em: <Link
              href="https://hdl.handle.net/10438.3/FK2/DXSEBY"
              target="_blank"
              rel="noreferrer noopener"
            >
              https://hdl.handle.net/10438.3/FK2/DXSEBY.
            </Link>
          </Typography>
          <Typography
            sx={{
              textAlign: "left",
              color: "text.secondary",
              width: "100%",
              fontSize: "18px",
              marginTop: "64px",
            }}
          >
            Caso queira conhecer uma análise sobre essa rede de intelectuais, acesse o artigo que escrevi com a professora Maria José Afanador-Lach, publicado na Revista LaPalabra, núm. 48, de 2024, número especial: Literatura y humanidades digitales e inteligencia artificial. 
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
            Historia Transviada e suas comunidades de intelectuais - uma paisagem 	historiográfica a partir da análise de redes sociais. Disponível em: 
            <Link
              href="https://revistas.uptc.edu.co/index.php/la_palabra/article/view/18245"
              target="_blank"
              rel="noreferrer noopener"
            >
              https://revistas.uptc.edu.co/index.php/la_palabra/article/view/18245.
            </Link>
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
