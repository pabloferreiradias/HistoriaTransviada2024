import React from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Marker,
} from "react-simple-maps";

import customData from "./brazil.json";
import { useEffect, useState } from "react";
import { useTheme } from "@mui/material/styles";

const stateMarkers = [
  { name: "AC", coordinates: [-67.8243, -9.97499] },
  { name: "AL", coordinates: [-35.735, -9.6658] },
  { name: "AP", coordinates: [-51.0666, 0.0349] },
  { name: "AM", coordinates: [-60.0258, -3.1019] },
  { name: "BA", coordinates: [-38.5161, -12.9714] },
  { name: "CE", coordinates: [-38.5267, -3.7172] },
  { name: "DF", coordinates: [-47.8825, -15.7942] },
  { name: "ES", coordinates: [-40.3444, -20.3155] },
  { name: "GO", coordinates: [-49.2535, -16.6869] },
  { name: "MA", coordinates: [-44.3034, -2.5307] },
  { name: "MT", coordinates: [-56.0969, -15.6014] },
  { name: "MS", coordinates: [-54.6461, -20.4697] },
  { name: "MG", coordinates: [-43.9378, -19.9245] },
  { name: "PA", coordinates: [-48.5044, -1.4558] },
  { name: "PB", coordinates: [-34.8631, -7.115] },
  { name: "PR", coordinates: [-49.2733, -25.4195] },
  { name: "PE", coordinates: [-34.8813, -8.0476] },
  { name: "PI", coordinates: [-42.8019, -5.0892] },
  { name: "RJ", coordinates: [-43.2096, -22.9035] },
  { name: "RN", coordinates: [-35.2096, -5.7945] },
  { name: "RS", coordinates: [-51.2177, -30.0346] },
  { name: "RO", coordinates: [-63.902, -8.7612] },
  { name: "RR", coordinates: [-60.6729, 2.8235] },
  { name: "SC", coordinates: [-48.5495, -27.5954] },
  { name: "SP", coordinates: [-46.6333, -23.5505] },
  { name: "SE", coordinates: [-37.0745, -10.9472] },
  { name: "TO", coordinates: [-48.3558, -10.1843] },
];

export default function MapChart({
  filtredData: filtredData,
  columnFilters: columnFilters,
  setColumnFilters: setColumnFilters,
}) {
  const [markers, setMarkers] = useState([
    { markerOffset: 0, name: "RJ", coordinates: [-43.2096, -22.9035] },
  ]);

  const theme = useTheme();

  function countBy(obj) {
    let returnArray = obj.reduce(function (allData, item) {
      let propString = item.getValue("estado");

      if (propString in allData) {
        allData[propString]++;
      } else {
        allData[propString] = 1;
      }

      return allData;
    }, {});

    const data = Object.entries(returnArray).map(([label, value], index) => ({
      markerOffset: 0,
      name: label,
      value,
    }));

    const res = data.map((item) => {
      let keys1 = Object.keys(item);
      let max = 0;
      let maxTemp;
      const temp = stateMarkers.reduce((prev, item2) => {
        maxTemp = keys1.filter((key) => item[key] === item2[key]).length;

        if (maxTemp > max) {
          max = maxTemp;
          prev = item2;
        }
        return prev;
      }, {});

      if (temp) {
        return { ...item, ...temp };
      }
    });

    return res;
  }

  const handleClick = (data) => () => {
    const newFilter = {
      id: "estado",
      value: data,
    };

    let newFilterArray = columnFilters.filter(
      (item) => item.id !== "estado"
    );
    newFilterArray.push(newFilter);

    setColumnFilters(newFilterArray);
  };

  useEffect(() => {
    setMarkers(countBy(filtredData));
  }, [filtredData]);

  return (
    <ComposableMap
      projection="geoAzimuthalEqualArea"
      projectionConfig={{
        rotate: [47, 15, 0],
        scale: 800,
      }}
    >
      <Geographies geography={customData}>
        {({ geographies }) =>
          geographies.map((geo) => (
            <Geography
              key={geo.rsmKey}
              geography={geo}
              fill="#EAEAEC90"
              stroke="#D6D6DA90"
            />
          ))
        }
      </Geographies>
      {markers.map(({ name, coordinates, markerOffset, value }) => (
        <Marker
          key={name}
          coordinates={coordinates}
          onClick={handleClick(name)}
        >
          <circle
            r={value}
            fill="#782fa680"
            stroke="#782fa680"
            strokeWidth={2}
          />
          <text
            textAnchor="middle"
            y={markerOffset}
            style={{
              fontFamily: "system-ui",
              fill: theme.palette.mode === 'light' ? '#000' : "#FFF",
              fontWeight: 800,
              fontSize: "18px",
            }}
          >
            {name}
          </text>
        </Marker>
      ))}
    </ComposableMap>
  );
}
