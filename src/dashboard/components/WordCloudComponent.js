import * as React from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import { useTheme } from "@mui/material/styles";
import { TagCloud } from "react-tagcloud";
import Typography from "@mui/material/Typography";
import { useState, useEffect } from "react";
import Chip from "@mui/material/Chip";
import Stack from "@mui/material/Stack";

export default function WordCloudComponent({
  filtredData: filtredData,
  selectedValue: selectedValue,
  setSelectedValue: setSelectedValue,
}) {
  const theme = useTheme();
  const colorPalette = [
    (theme.vars || theme).palette.primary.dark,
    (theme.vars || theme).palette.primary.main,
    (theme.vars || theme).palette.primary.light,
  ];

  const [data, setData] = useState([{ value: "Carregando...", count: 100 }]);

  function countBy(obj) {
    let returnArray = obj.reduce(function (allData, item) {
      let propString = item.getValue("palavras_chaves");

      const arrayOfWords = propString.split(", ");

      arrayOfWords.forEach((element) => {
        if (element in allData) {
          allData[element]++;
        } else {
          allData[element] = 1;
        }
      });

      return allData;
    }, {});

    let data = Object.entries(returnArray).map(([label, value], index) => ({
      value: label,
      count: value,
    }));

    const sortedDataDescending = data.sort((a, b) => b.count - a.count);

    setData(sortedDataDescending.slice(0, 50));
  }

  function handleDelete() {
    setSelectedValue(null);
  }

  useEffect(() => {
    countBy(filtredData);
  }, [filtredData]);

  return (
    <Card variant="outlined" sx={{ width: "100%" }}>
      <CardContent>
        <Stack
          direction="row"
          spacing={2}
          sx={{
            alignItems: "center",
            marginBottom: "16px",
            height: '32px'
          }}
        >
          <Typography component="h2" variant="subtitle2" gutterBottom>
            Nuvem de Palavras-Chave
          </Typography>
          {selectedValue ? (
            <Chip
              label={selectedValue}
              variant="outlined"
              color="primary"
              size="medium"
              onDelete={handleDelete}
            />
          ) : (
            ""
          )}
        </Stack>
        <TagCloud
          minSize={12}
          maxSize={35}
          tags={data}
          style={{ height: 250, textAlign: "center" }}
          onClick={(tag) => setSelectedValue(tag.value)}
        />
      </CardContent>
    </Card>
  );
}
