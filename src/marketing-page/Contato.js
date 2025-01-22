import * as React from "react";
import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import JotformEmbed from 'react-jotform-embed';

export default function Contato(props) {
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
        <JotformEmbed src="https://form.jotformeu.com/250086936895674" /> 
      </Container>
    </Box>
  );
}
