import * as React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import { BarChart } from "@mui/x-charts/BarChart";
import { useTheme } from "@mui/material/styles";
import { useState, useEffect } from "react";

export default function PesquisasPorAno({
  filtredData: filtredData,
  columnFilters: columnFilters,
  setColumnFilters: setColumnFilters,
  setListaAnos: setListaAnos,
}) {
  const theme = useTheme();
  const colorPalette = [
    (theme.vars || theme).palette.primary.dark,
    (theme.vars || theme).palette.primary.main,
    (theme.vars || theme).palette.primary.light,
  ];

  const [xAxis, setXAxis] = useState([
    {
      scaleType: "band",
      categoryGapRatio: 0.5,
      data: [],
    },
  ]);

  const [series, setSeries] = useState([
    {
      id: "pesquisas",
      label: "Pesquisas",
      data: [],
      stack: "A",
    },
  ]);

  function countBy(obj) {
    let returnArray = obj.reduce(function (allData, item) {
      let propString = item.getValue("data_defesa");
      propString = propString.split("-")[0];

      if (propString in allData) {
        allData[propString]++;
      } else {
        allData[propString] = 1;
      }

      return allData;
    }, {});

    const data = Object.entries(returnArray).map(([label, value], index) => ({
      value,
      label,
    }));

    const valoresPorAnos = data.map((item) => item.value);
    const anos = data.map((item) => item.label);

    setListaAnos(anos)

    setXAxis([
      {
        scaleType: "band",
        categoryGapRatio: 0.5,
        data: anos,
      },
    ]);

    setSeries([
      {
        id: "pesquisas",
        label: "Pesquisas",
        data: valoresPorAnos,
        stack: "A",
      },
    ]);
  }

  function handleItemClick(event, data) {
    const newFilter = {
      id: "data_defesa",
      value: data.axisValue,
    };

    let newFilterArray = columnFilters.filter(
      (item) => item.id !== "data_defesa"
    );
    newFilterArray.push(newFilter);

    setColumnFilters(newFilterArray);
  }

  useEffect(() => {
    countBy(filtredData);
  }, [filtredData]);

  return (
    <Card variant="outlined" sx={{ width: "100%" }}>
      <CardContent>
        <Typography component="h2" variant="subtitle2" gutterBottom>
          Pesquisas por ano
        </Typography>
        <BarChart
          borderRadius={8}
          colors={colorPalette}
          xAxis={xAxis}
          series={series}
          height={250}
          margin={{ left: 50, right: 0, top: 20, bottom: 20 }}
          grid={{ horizontal: true }}
          onAxisClick={handleItemClick}
          slotProps={{
            legend: {
              hidden: true,
            },
          }}
        />
      </CardContent>
    </Card>
  );
}
