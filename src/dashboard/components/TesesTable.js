import * as React from "react";
import Container from "@mui/material/Container";
import { useEffect, useMemo, useState } from "react";
import {
  MaterialReactTable,
  useMaterialReactTable,
} from "material-react-table";
import { Teses } from "../internals/data/Teses";
import Link from "@mui/material/Link";
import { mkConfig, generateCsv, download } from 'export-to-csv';
import FileDownloadIcon from '@mui/icons-material/FileDownload';
import { Box, Button } from '@mui/material';

export default function TesesTable({
  filtredData: filtredData,
  setFiltredData: setFiltredData,
  selectedValue: selectedValue,
  columnFilters: columnFilters,
  setColumnFilters: setColumnFilters,
  listaAnos: listaAnos
}) {
  const [data, setData] = useState(Teses);
  const [globalFilter, setGlobalFilter] = useState("");

  const columns = useMemo(
    () => [
      {
        accessorKey: "autoria", //simple recommended way to define a column
        header: "Autoria",
        enableHiding: true, //disable a feature for this column
        enableGlobalFilter: false,
        enableColumnFilter: false,
      },
      {
        accessorKey: "titulo_trabalho", //simple recommended way to define a column
        header: "Título",
        enableHiding: true, //disable a feature for this column
        enableGlobalFilter: false,
        size: 180,
        grow: false,
        enableColumnFilter: false,
      },
      {
        accessorKey: "grau_academico", //simple recommended way to define a column
        header: "Grau Acadêmico",
        enableHiding: true, //disable a feature for this column
        enableGlobalFilter: false,
        enableColumnFilter: false,
      },
      {
        accessorKey: "universidade_sigla", //simple recommended way to define a column
        header: "Universidade",
        enableHiding: true, //disable a feature for this column
        enableGlobalFilter: false,
        filterVariant: "select",
        enableColumnFilter: true,
      },
      {
        accessorKey: "universidade_nome", //simple recommended way to define a column
        header: "Universidade Nome",
        enableHiding: true, //disable a feature for this column
        enableGlobalFilter: false,
        enableColumnFilter: false,
      },
      {
        accessorKey: "estado", //simple recommended way to define a column
        header: "Estado",
        enableHiding: true, //disable a feature for this column
        enableGlobalFilter: false,
        enableColumnFilter: true,
        filterVariant: "select",
      },
      {
        accessorKey: "data_defesa", //simple recommended way to define a column
        header: "Data da defesa",
        enableHiding: true, //disable a feature for this column
        enableGlobalFilter: false,
        filterVariant: "select",
        filterSelectOptions: listaAnos,
        filterFn: "includesString",
        Cell: ({ cell }) => renderDataDefesa(cell.getValue()),
      },
      {
        accessorKey: "cidade", //simple recommended way to define a column
        header: "Cidade",
        enableHiding: true, //disable a feature for this column
        enableGlobalFilter: false,
        enableColumnFilter: false,
      },
      {
        accessorKey: "regiao", //simple recommended way to define a column
        header: "Região",
        enableHiding: true, //disable a feature for this column
        enableGlobalFilter: false,
        enableColumnFilter: false,
      },
      {
        accessorKey: "orientacao", //simple recommended way to define a column
        header: "Orientação",
        enableHiding: true, //disable a feature for this column
        enableGlobalFilter: false,
        enableColumnFilter: false,
      },
      {
        accessorKey: "palavras_chaves", //simple recommended way to define a column
        header: "Palavras-chave",
        enableHiding: true, //disable a feature for this column
        enableColumnFilter: false,
        enableGlobalFilter: true,
      },
      {
        accessorKey: "resumo", //simple recommended way to define a column
        header: "Resumo",
        enableHiding: true, //disable a feature for this column
        enableGlobalFilter: false,
        enableColumnFilter: false,
      },
      {
        accessorKey: "link_de_acesso", //simple recommended way to define a column
        header: "Link de Acesso",
        enableHiding: true, //disable a feature for this column
        enableGlobalFilter: false,
        enableColumnFilter: false,
        Cell: ({ cell }) => renderLink(cell.getValue()),
      },
    ],
    []
  );

  const renderDataDefesa = (date) => {
    const dateArray = date.split("-");
    return dateArray[2] + "/" + dateArray[1] + "/" + dateArray[0];
  };

  const renderLink = (url) => {
    if (url == "PDF por e-mail") return url;

    return (
      <Link href={url} target="_blank" rel="noreferrer noopener">
        Link Aqui
      </Link>
    );
  };

  const handleFilterChange = (updater) => {
    setGlobalFilter((prevFilter) =>
      updater instanceof Function ? updater(prevFilter) : updater
    );
  };

  const handleColumnFiltersChange = (updater) => {
    setColumnFilters((prevFilter) =>
      updater instanceof Function ? updater(prevFilter) : updater
    );
  };

  const csvConfig = mkConfig({
    fieldSeparator: ',',
    decimalSeparator: '.',
    useKeysAsHeaders: true,
  });

  const handleExportData = () => {
    const csv = generateCsv(csvConfig)(data);
    download(csvConfig)(csv);
  };

  const table = useMaterialReactTable({
    columns,
    data, //must be memoized or stable (useState, useMemo, defined outside of this component, etc.)
    enableKeyboardShortcuts: false,
    enableColumnActions: false,
    enablePagination: false,
    enableSorting: false,
    enablePagination: true,
    enableDensityToggle: false,
    enableStickyHeader: true,
    enableFacetedValues: true,
    initialState: {
      density: "compact",
      pagination: { pageSize: 20, pageIndex: 0 },
      showGlobalFilter: true,
      columnVisibility: {
        cidade: false,
        regiao: false,
        orientacao: false,
        palavras_chaves: false,
        resumo: false,
        link_de_acesso: false,
      },
    },
    muiTableBodyRowProps: ({ row }) => ({
      onClick: (event) => {
        if (row.original.link_de_acesso == "PDF por e-mail") {
          alert("Para ter acesso a essa pesquisa, entre em contato por email")
          return true;
        }
        window.open(row.original.link_de_acesso, '_blank').focus();
      },
      sx: {
        cursor: 'pointer', //you might want to change the cursor too when adding an onClick
      },
    }),
    renderTopToolbarCustomActions: ({ table }) => (
      <Box
        sx={{
          display: 'flex',
          gap: '16px',
          padding: '8px',
          flexWrap: 'wrap',
        }}
      >
        <Button
          //export all data that is currently in the table (ignore pagination, sorting, filtering, etc.)
          onClick={handleExportData}
          startIcon={<FileDownloadIcon />}
        >
          Baixar Tabela
        </Button>
      </Box>
    ),
    localization: {
      actions: "Ações",
      and: "e",
      cancel: "Cancelar",
      changeFilterMode: "Alterar o modo de filtro",
      changeSearchMode: "Alterar o modo de pesquisa",
      clearFilter: "Limpar filtros",
      clearSearch: "Limpar pesquisa",
      clearSelection: "Limpar seleção",
      clearSort: "Limpar classificações",
      clickToCopy: "Clique para copiar",
      copy: "Copiar",
      collapse: "Recolher",
      collapseAll: "Recolher tudo",
      columnActions: "Ações das colunas",
      copiedToClipboard: "Copiado para área de transferência",
      dropToGroupBy: "Solte para agrupar por {column}",
      edit: "Editar",
      expand: "Expandir",
      expandAll: "Expandir tudo",
      filterArrIncludes: "Inclui",
      filterArrIncludesAll: "Incluir tudo",
      filterArrIncludesSome: "Inclui alguns",
      filterBetween: "Entre",
      filterBetweenInclusive: "Entre valores incluídos",
      filterByColumn: "Filtrar por {column}",
      filterContains: "Contém",
      filterEmpty: "vazio",
      filterEndsWith: "Termina com",
      filterEquals: "Igual",
      filterEqualsString: "Igual",
      filterFuzzy: "Impreciso",
      filterGreaterThan: "Maior que",
      filterGreaterThanOrEqualTo: "Maior ou igual que",
      filterInNumberRange: "Entre",
      filterIncludesString: "Contém",
      filterIncludesStringSensitive: "Contém",
      filterLessThan: "Menor que",
      filterLessThanOrEqualTo: "Menor ou igual que",
      filterMode: "Modo de filtro: {filterType}",
      filterNotEmpty: "Não é vazio",
      filterNotEquals: "Não é igual",
      filterStartsWith: "Começa com",
      filterWeakEquals: "Igual",
      filteringByColumn: "Filtrando por {column} - {filterType} {filterValue}",
      goToFirstPage: "Ir para a primeira página",
      goToLastPage: "Ir para a última página",
      goToNextPage: "Ir para a próxima página",
      goToPreviousPage: "Ir para a página anterior",
      grab: "Agarrar",
      groupByColumn: "Agrupar por {column}",
      groupedBy: "Agrupado por ",
      hideAll: "Ocultar tudo",
      hideColumn: "Ocultar coluna {column}",
      max: "Max",
      min: "Min",
      move: "Mover",
      noRecordsToDisplay: "Não há registros a serem exibidos",
      noResultsFound: "Nenhum resultado encontrado",
      of: "de",
      or: "ou",
      pin: "Fixar",
      pinToLeft: "Fixar à esquerda",
      pinToRight: "Fixar à direita",
      resetColumnSize: "Restaurar tamanho da coluna",
      resetOrder: "Restaurar ordem",
      rowActions: "Ações da linha",
      rowNumber: "#",
      rowNumbers: "Número da linha",
      rowsPerPage: "Linhas por página",
      save: "Salvar",
      search: "Pesquisar",
      selectedCountOfRowCountRowsSelected:
        "{selectedCount} de {rowCount} linha(s) selecionada(s)",
      select: "Selecionar",
      showAll: "Mostrar tudo",
      showAllColumns: "Mostrar todas as colunas",
      showHideColumns: "Mostrar/Ocultar colunas",
      showHideFilters: "Mostrar/Ocultar filtros",
      showHideSearch: "Mostrar/Ocultar barra de pesquisa",
      sortByColumnAsc: "Ordenar por {column} em ascendente",
      sortByColumnDesc: "Ordenar por {column} em descendente",
      sortedByColumnAsc: "Ordenado por {column} em ascendente",
      sortedByColumnDesc: "Ordenado por {column} em descendente",
      thenBy: ", depois por ",
      toggleDensity: "Alternar densidade",
      toggleFullScreen: "Alternar tela cheia",
      toggleSelectAll: "Alternar selecionar tudo",
      toggleSelectRow: "Alternar seleção da linha",
      toggleVisibility: "Alternar visibilidade",
      ungroupByColumn: "Desagrupar por {column}",
      unpin: "Desfixar",
      unpinAll: "Desfixar tudo",
    },
    enableGlobalFilterModes: true, //enable the user to choose between multiple search filter modes
    globalFilterFn: 'contains',
    onGlobalFilterChange: handleFilterChange,
    onColumnFiltersChange: handleColumnFiltersChange,
    state: { globalFilter, columnFilters },
    defaultColumn: {
      minSize: 20, //allow columns to get smaller than default
      maxSize: 300, //allow columns to get larger than default
      size: 180, //make columns wider by default
    },
  });

  useEffect(() => {
    const filtredDataRows = table.getFilteredRowModel().rows;

    setFiltredData(filtredDataRows);
  }, [globalFilter]);

  useEffect(() => {
    const filtredDataRows = table.getFilteredRowModel().rows;

    setFiltredData(filtredDataRows);
  }, [columnFilters]);

  useEffect(() => {
    handleFilterChange(selectedValue);
  }, [selectedValue]);

  return (
    <Container id="dashboard" width={"100%"} maxWidth={false}>
      <MaterialReactTable table={table} />
    </Container>
  );
}
