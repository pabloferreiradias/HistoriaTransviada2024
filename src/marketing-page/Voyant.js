import * as React from "react";
import Link from "@mui/material/Link";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

export default function Voyant(props) {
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
              marginBottom: "32px",
            }}
          >
            O que nos mostram os dados textuais a partir das informações de
            título, resumo e palavras chaves? Abaixo apresento algumas das
            visualizações possíveis com esses dados das 240 teses e dissertações
            a partir do Voyant Tools. Esse sítio "é um ambiente de leitura e
            análise de texto baseado na web. Trata-se de um projeto acadêmico
            que visa facilitar a leitura e práticas interpretativas para
            estudantes e acadêmicos de humanidades digitais, bem como para o
            público em geral." Abaixo você confere algumas das visualizações
            disponíveis. Nessa primeira opção, apresento a ferramenta Cirrus que
            nos mostra com uma nuvem com todas as palavras dos dados inseridos.
          </Typography>
          <iframe
            width="791px"
            height="544px"
            src="https://voyant-tools.org/tool/Cirrus/?visible=45&amp;corpus=231e45ac017e1bd6e778d7f62a9c6842"
          ></iframe>
          <Typography
            sx={{
              textAlign: "center",
              color: "text.secondary",
              width: "100%",
              fontSize: "18px",
              marginTop: "64px",
            }}
          >
            Abaixo a tendência com as palavras mais citadas e um gráfico
            indicativo de linha que nos informa a ocorrência dos cinco
            principais termos e sua incidência no corpus.
          </Typography>
          <iframe
            width="791px"
            height="544px"
            src="https://voyant-tools.org/tool/Trends/?query=hist%C3%B3ria&amp;query=g%C3%AAnero&amp;query=sexualidade&amp;query=an%C3%A1lise&amp;query=pesquisa&amp;mode=document&amp;corpus=231e45ac017e1bd6e778d7f62a9c6842"
          ></iframe>
          <Typography
            sx={{
              textAlign: "center",
              color: "text.secondary",
              width: "100%",
              fontSize: "18px",
              marginTop: "64px",
            }}
          >
            Aqui você pode verificar os termos dos documentos com sua frequência
            de repetição e um gráfico com incidência desse termo no corpus.
          </Typography>
          <iframe
            width="791px"
            height="544px"
            src="https://voyant-tools.org/tool/DocumentTerms/?corpus=231e45ac017e1bd6e778d7f62a9c6842"
          ></iframe>
          <Typography
            sx={{
              textAlign: "center",
              color: "text.secondary",
              width: "100%",
              fontSize: "18px",
              marginTop: "64px",
            }}
          >
            A ferramenta de links indica quais as palavras mais frequentes a se
            ligarem entre si, formando links sobre o corpus
          </Typography>
          <iframe
            width="791px"
            height="544px"
            src="https://voyant-tools.org/tool/CollocatesGraph/?query=hist%C3%B3ria&amp;query=g%C3%AAnero&amp;query=sexualidade&amp;mode=corpus&amp;corpus=231e45ac017e1bd6e778d7f62a9c6842"
          ></iframe>
          <Typography
            sx={{
              textAlign: "center",
              color: "text.secondary",
              width: "100%",
              fontSize: "18px",
              marginTop: "64px",
            }}
          >
            Abaixo uma versão do Dreamscape, uma{" "}
            <strong>ferramenta experimental </strong>para explorar aspectos
            geoespaciais de textos. A marcação é feita automática e por esse
            motivo há ainda algumas (talvez muitas) inconsistências, porém pode
            nos auxiliar a verificar quais cidades/regiões são citadas nos dados
            textuais utilizados.
          </Typography>
          <iframe
            width="791px"
            height="544px"
            src="https://voyant-tools.org/tool/DreamScape/?corpus=231e45ac017e1bd6e778d7f62a9c6842"
          ></iframe>
          <Typography
            sx={{
              textAlign: "center",
              color: "text.secondary",
              width: "100%",
              fontSize: "18px",
              marginTop: "64px",
            }}
          >
            E por fim, a versão completa, na qual você pode também explorar
            outras possibilidades de visualização existentes na ferramenta. Caso
            você queira explorar as outras visualizações disponíveis pode se
            alterar clicando no ícone de janela (windows) e escolher outra opção
            de visualização.
          </Typography>
          <iframe
            width="791px"
            height="544px"
            src="https://voyant-tools.org/?panels=cirrus%2Ccollocatesgraph%2Ctrends%2Cdreamscape%2Cdocumentterms&amp;corpus=231e45ac017e1bd6e778d7f62a9c6842"
          ></iframe>
          <Typography
            sx={{
              textAlign: "center",
              color: "text.secondary",
              width: "100%",
              fontSize: "12px",
              marginTop: "64px",
            }}
          >
            Dados atualizados em 28/06/2023
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
