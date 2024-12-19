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
              fontSize: "18px",
              marginTop: "32px",
            }}
          >
            História Transviada é um local, uma ideia, um espaço. Mas também
            aspira ser um aglutinador. Uma forma de cartografar, ver, pensar
            sobre e, mesmo, produzir pesquisa na área de História, com ênfase
            nas dissidências sexuais e desobediências de gênero. Faz parte da
            construção da tese de Doutorado em História, Política e Bens
            Culturais, defendida junto ao CPDOC da FGV-RJ.
          </Typography>
          <Typography
            sx={{
              textAlign: "center",
              color: "text.secondary",
              width: "100%",
              fontSize: "18px",
              marginTop: "64px",
            }}
          >
            O objetivo principal é mapear, catalogar e disponibilizar os dados
            principais das dissertações e teses defendidas nos programas de
            pós-graduação em História no Brasil, sobre as dissidências sexuais e
            desobediências de gênero.
          </Typography>
          <Typography
            sx={{
              textAlign: "center",
              color: "text.secondary",
              width: "100%",
              fontSize: "18px",
              marginTop: "64px",
            }}
          >
            Todos os dados minerados, sistematizados e transformados em
            visualizações podem ser utilizados para análises em pesquisas, sendo
            permitido seu uso e/ou remixagem desde que citada a devida fonte.
          </Typography>
          <Typography
            sx={{
              textAlign: "center",
              color: "text.secondary",
              width: "100%",
              fontSize: "18px",
              marginTop: "64px",
            }}
          >
            As informações aqui apresentadas estão todas disponíveis em portais
            públicos das universidades e no Catálogo de Dissertações e Teses da
            Capes. Caso tenha interesse em conhecer os detalhes de todo o
            processo de construção e reflexão, assim como um exemplo dos usos
            possíveis da metodologia proposta, acesse a{" "}
            <Link
              href="https://repositorio.fgv.br/items/bf06b4a6-e41c-4b46-99dc-3db567a4d60d"
              target="_blank"
            >
              Tese aqui.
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
            Caso deseje contribuir com o projeto me envie comentários,
            sugestões, críticas ou elogios, entrando em contato{" "}
            <Link href="mailto: historiatransviada@gmail.com" target="_blank">
              comigo por aqui
            </Link>
            ou pelas redes sociais do projeto no{" "}
            <Link
              href="https://www.instagram.com/historiatransviada/"
              target="_blank"
            >
              Instagram
            </Link>
            {" "}e no {" "}
            <Link
              href="https://www.youtube.com/@historiatransviada"
              target="_blank"
            >
              YouTube.
            </Link>
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
