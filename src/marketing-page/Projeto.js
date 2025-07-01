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
            Bem-vinda ao História Transviada
          </Typography>
          <Typography
            sx={{
              textAlign: "center",
              color: "text.secondary",
              width: "100%",
              fontSize: "18px",
              marginTop: "32px",
            }}
          >
            Um espaço para conhecer, pesquisar, visualizar e divulgar a História a partir das pesquisas sobre dissidências sexuais e desobediências de gênero.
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
            <strong>História Transviada</strong> reúne e organiza dados sobre teses e dissertações defendidas nos programas de pós-graduação em História no Brasil que tratam de dissidências sexuais e desobediências de gênero. Os trabalhos foram identificados por meio de técnicas de mineração textual e estão sistematizados em formatos que permitem visualizações, buscas e gráficos para análises.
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
            O objetivo é duplo: oferecer uma ferramenta de apoio a novas pesquisas acadêmicas e, ao mesmo tempo, contribuir para a construção de uma memória historiográfica sobre esses temas, ainda marcados por silenciamentos e lacunas nos estudos históricos.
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
            Os dados foram obtidos a partir de <strong>mineração textual</strong> em fontes públicas (como o Catálogo da CAPES e repositórios digitais das universidades), analisados e organizados com critérios temáticos e metodológicos. Podendo ser reutilizados ou remixados, desde que citada a fonte.
          </Typography>

          <Typography
            sx={{
              textAlign: "left",
              color: "text.secondary",
              width: "100%",
              fontSize: "18px",
              marginTop: "32px",
              marginLeft: "128px",
            }}
          >
            O projeto nasceu como parte de uma pesquisa de doutorado realizada no Programa de Pós-	Graduação em História, Política e Bens Culturais da FGV-CPDOC (Rio de Janeiro). E hoje 	segue como um Projeto de Extensão da UFRJ - Universidade Federal do Rio de Janeiro.
            <br /><br />Quer conhecer a tese completa, com metodologia e resultados?<br />
            <Link
              href="https://repositorio.fgv.br/items/bf06b4a6-e41c-4b46-99dc-3db567a4d60d"
              target="_blank"
            >
              Clique aqui para acessar o texto na íntegra.
            </Link>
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
            <strong>Primeira vez aqui?</strong> Assista ao nosso vídeo de apresentação e entenda como navegar e usar as ferramentas do portal.{" "}
            <Link
              href="https://www.youtube.com/watch?v=-6s8ANkitTU"
              target="_blank"
            >
              Clique aqui para ver o vídeo.
            </Link>
          </Typography>

          <Typography
            sx={{
              textAlign: "center",
              color: "text.secondary",
              width: "100%",
              fontSize: "18px",
              marginTop: "32px",
            }}
          >
            Acompanhe o projeto também no <Link
              href="https://www.instagram.com/historiatransviada/"
              target="_blank"
            >
              Instagram
            </Link> e no <Link
              href="https://www.youtube.com/@historiatransviada"
              target="_blank"
            >
              YouTube.
            </Link>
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
            Envie sugestões, comentários ou dúvidas diretamente pelo site <Link href="/contato.html">
              clicando aqui
            </Link> ou pelas redes sociais. O projeto está em constante atualização e aberto a colaborações.

          </Typography>

        </Stack>
      </Container>
    </Box>
  );
}
