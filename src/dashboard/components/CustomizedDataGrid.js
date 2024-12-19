import * as React from "react";
import { DataGrid } from "@mui/x-data-grid";
import { Teses, Colunas } from "../internals/data/Teses";

export default function CustomizedDataGrid() {
  return (
    <DataGrid
      autoHeight
      rows={Teses}
      columns={Colunas}
      getRowClassName={(params) =>
        params.indexRelativeToCurrentPage % 2 === 0 ? "even" : "odd"
      }
      initialState={{
        pagination: { paginationModel: { pageSize: 20 } },
        columns: {
          columnVisibilityModel: {
            cidade: false,
            regiao: false,
            orientacao: false,
            palavras_chaves: false,
            resumo: false,
            link_de_acesso: false,
            universidade_nome: false,
          },
        },
      }}
      pageSizeOptions={[10, 20, 50]}
      disableColumnResize
      density="compact"
      slotProps={{
        filterPanel: {
          filterFormProps: {
            logicOperatorInputProps: {
              variant: "outlined",
              size: "small",
            },
            columnInputProps: {
              variant: "outlined",
              size: "small",
              sx: { mt: "auto" },
            },
            operatorInputProps: {
              variant: "outlined",
              size: "small",
              sx: { mt: "auto" },
            },
            valueInputProps: {
              InputComponentProps: {
                variant: "outlined",
                size: "small",
              },
            },
          },
        },
      }}
    />
  );
}
