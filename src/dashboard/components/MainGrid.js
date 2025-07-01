import * as React from "react";
import { useState, useEffect } from "react";
import Grid from "@mui/material/Grid2";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Container from "@mui/material/Container";
import TesesTable from "./TesesTable";
import PesquisasPorAno from "./PesquisasPorAno";
import PesquisasPorInstituicao from "./PesquisasPorInstituicao";
import WordCloudComponent from "./WordCloudComponent";
import MapChart from "../../map/MapChart";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Chip from "@mui/material/Chip";

function CustomTabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && <Box sx={{ p: 0, mb: 1 }}>{children}</Box>}
    </div>
  );
}

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    "aria-controls": `simple-tabpanel-${index}`,
  };
}
export default function MainGrid() {
  const [filtredData, setFiltredData] = useState([]);
  const [selectedValue, setSelectedValue] = useState("");

  const [columnFilters, setColumnFilters] = useState([]);

  const [listaAnos, setListaAnos] = useState([
    "1994",
    "1998",
    "1999",
    "2000",
    "2002",
    "2003",
    "2004",
    "2005",
    "2006",
    "2007",
    "2008",
    "2009",
    "2010",
    "2011",
    "2012",
    "2013",
    "2014",
    "2015",
    "2016",
    "2017",
    "2018",
    "2019",
    "2020",
    "2021",
    "2022",
    "2023",
  ]);

  const [value, setValue] = useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  const handleDelete = (chipToDelete) => () => {
    let newFilterArray = columnFilters.filter(
      (item) => item.id !== chipToDelete.id
    );

    setColumnFilters(newFilterArray);
  };

  return (
    <Box
      sx={{
        width: "100%",
        paddingTop: "32px",
        maxWidth: { sm: "100%", md: "1700px" },
      }}
      maxWidth={false}
    >
      <Container width={"100%"} maxWidth={false}>
        <Stack
          flexDirection={ {sm: "column", md: "row"} }
          spacing={0}
          alignItems="center"
          sx={{
            alignItems: "stretch",
            justifyContent: "flex-start",
          }}
        >
          <Container width={"40%"}>
            <Card
              variant="outlined"
              sx={{
                width: "100%",
                height: "100%",
              }}
            >
              <CardContent>
                <Typography component="h2" variant="h6" sx={{ mb: 2 }}>
                  Pesquisas por Região
                </Typography>
                <MapChart
                  filtredData={filtredData}
                  columnFilters={columnFilters}
                  setColumnFilters={setColumnFilters}
                />
              </CardContent>
            </Card>
          </Container>
          <Container width={"60%"}>
            <Box sx={{ width: "100%" }}>
              <Stack
                direction="row"
                spacing={2}
                sx={{
                  alignItems: "center",
                  marginBottom: "10px",
                }}
              >
                <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
                  <Tabs
                    value={value}
                    onChange={handleChange}
                    aria-label="basic tabs example"
                  >
                    <Tab label="Data" {...a11yProps(0)} />
                    <Tab label="Instituição" {...a11yProps(1)} />
                  </Tabs>
                </Box>
                {columnFilters.map((filter) => (
                  <Chip
                    label={filter.value}
                    key={filter.value}
                    variant="outlined"
                    color="primary"
                    size="medium"
                    onDelete={handleDelete(filter)}
                  />
                ))}
              </Stack>
              <CustomTabPanel value={value} index={0}>
                <PesquisasPorAno
                  filtredData={filtredData}
                  columnFilters={columnFilters}
                  setColumnFilters={setColumnFilters}
                  setListaAnos={setListaAnos}
                />
              </CustomTabPanel>
              <CustomTabPanel value={value} index={1}>
                <PesquisasPorInstituicao
                  filtredData={filtredData}
                  columnFilters={columnFilters}
                  setColumnFilters={setColumnFilters}
                />
              </CustomTabPanel>
            </Box>

            <WordCloudComponent
              filtredData={filtredData}
              selectedValue={selectedValue}
              setSelectedValue={setSelectedValue}
            />
          </Container>
        </Stack>

        <Typography component="h2" variant="h6" sx={{ mb: 2, mt: 4, ml: 5 }}>
          Pesquisas
        </Typography>

        <Grid container spacing={2} columns={12}>
          <Grid size={{ xs: 12, lg: 12 }}>
            <TesesTable
              filtredData={filtredData}
              setFiltredData={setFiltredData}
              selectedValue={selectedValue}
              columnFilters={columnFilters}
              setColumnFilters={setColumnFilters}
              listaAnos={listaAnos}
            />
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}
