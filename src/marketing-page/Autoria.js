import * as React from "react";
import Link from '@mui/material/Link';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';

export default function Autoria(props) {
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
            src={`img/ronald.jpeg`}
            alt={"Ronald Canabarro"}
            loading="lazy"
            width={"260px"}
          />
          <Typography
            sx={{
              textAlign: "center",
              color: "text.secondary",
              width: "100%",
              fontSize: "18px",
              marginTop: "64px",
            }}
          >
            Ronald Canabarro. Licenciado em História pela Universidade de Passo
            Fundo - UPF (2002-2005). Especialista em Gestão Escolar pela
            Universidade Castelo Branco - UCB (2007-2008). Com Diplomatura em
            Humanidades Digitales pela Universidad de Ciencias Empresariales y
            Sociales - UCES - Argentina (2021). Mestre em História Regional,
            pela Universidade de Passo Fundo - UPF (2013 - 2015). Doutor em
            História, Política e Bens Culturais pela Fundação Getúlio Vargas -
            CPDOC - FGV (2019-atual). Atuo como Técnico em Assuntos Educacionais
            no Núcleo de Rádio e TV da Universidade Federal do Rio de Janeiro -
            NRTV - UFRJ. Sou parte da Rede de Historiadoras e Historiadores
            LGBTQIA+ do Brasil e da Rede Latino-americana de Arquivos, Museus,
            Acervos e Investigadores LGBTQIA+ (AMAI-LGBTQIA+). Criadora e
            responsável pelo projeto historiatransviada.com - Dar a Ver uma
            Historiografia Pública Digital, fruto de sua Tese de Doutorado.
            Tenho experiência nas áreas de História e Comunicação com ênfase em
            Gênero, Sexualidades e suas intersecções. Atuo principalmente nos
            seguintes temas: história transviada, história pública digital,
            historiografia das dissidências sexuais e desobediências de gênero,
            comunicação e dissidências, comunicação e educação, humanidades
            digitais.
          </Typography>
          <Typography
            sx={{
              textAlign: "center",
              color: "text.secondary",
              width: "100%",
              fontSize: "18px",
            }}
          >
            Caso deseje saber mais sobre meu trajeto profissional acesse o meu  <Link href="http://lattes.cnpq.br/6755085368361531" target="_blank">Currículo Lattes.</Link>
          </Typography>
        </Stack>
      </Container>
    </Box>
  );
}
