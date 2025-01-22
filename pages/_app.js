import * as React from "react";
import PropTypes from "prop-types";
import Head from "next/head";
import { AppCacheProvider } from "@mui/material-nextjs/v14-pagesRouter";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import theme from "../src/theme";
import AppAppBar from "../src/marketing-page/components/AppAppBar";
import Footer from "../src/marketing-page/components/Footer";
import AppTheme from "../src/shared-theme/AppTheme";
import Box from '@mui/material/Box';
import Divider from '@mui/material/Divider';
import {
  chartsCustomizations,
  dataGridCustomizations,
  datePickersCustomizations,
  treeViewCustomizations,
} from '../src/dashboard/theme/customizations';

const xThemeComponents = {
  ...chartsCustomizations,
  ...dataGridCustomizations,
  ...datePickersCustomizations,
  ...treeViewCustomizations,
};

export default function MyApp(props) {
  const { Component, pageProps } = props;

  return (
    <AppCacheProvider {...props}>
      <Head>
      <title>História Transviada</title>
        <meta name="viewport" content="initial-scale=0.5, width=device-width" />
      </Head>
      <AppTheme theme={theme} themeComponents={xThemeComponents}>
        {/* CssBaseline kickstart an elegant, consistent, and simple baseline to build upon. */}
        <CssBaseline />
        <AppAppBar />
        <Box
          id="mainBox"
          sx={(theme) => ({
            width: "100%",
            backgroundRepeat: "no-repeat",
            backgroundImage:
              "radial-gradient(ellipse 80% 50% at 50% -20%, hsl(282, 100%, 90%), transparent)",
            ...theme.applyStyles("dark", {
              backgroundImage:
                "radial-gradient(ellipse 80% 50% at 50% -20%, hsl(282, 100%, 16%), transparent)",
            }),
          })}
        >
          <Component {...pageProps} />
        </Box>
        <Divider />
        <Footer />
      </AppTheme>
    </AppCacheProvider>
  );
}

MyApp.propTypes = {
  Component: PropTypes.elementType.isRequired,
  pageProps: PropTypes.object.isRequired,
};
