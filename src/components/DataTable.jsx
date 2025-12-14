"use client";

import React, { useState, useEffect } from "react";
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  flexRender,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  TablePagination,
  TableSortLabel,
  Checkbox,
  Box,
  InputLabel,
} from "@mui/material";

const DataTable = ({
  data,
  columns,
  enableCheckbox = false,
  onSelectionChange,
}) => {
  const [globalFilter, setGlobalFilter] = useState("");
  const [sorting, setSorting] = useState([]);
  const [pagination, setPagination] = useState({
    pageIndex: 0,
    pageSize: 50,
  });
  const [rowSelection, setRowSelection] = useState({});

  // Notify parent component when selection changes
  useEffect(() => {
    if (enableCheckbox && onSelectionChange) {
      const selectedRows = Object.keys(rowSelection).map(
        (index) => data[Number.parseInt(index)]
      );
      onSelectionChange(selectedRows);
    }
  }, [rowSelection, data, enableCheckbox]);

  // Create checkbox column
  const checkboxColumn = React.useMemo(
    () => ({
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={table.getIsAllRowsSelected()}
          indeterminate={table.getIsSomeRowsSelected()}
          onChange={table.getToggleAllRowsSelectedHandler()}
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onChange={row.getToggleSelectedHandler()}
          onClick={(e) => e.stopPropagation()}
        />
      ),
      size: 40,
    }),
    []
  );

  // Add checkbox column if enabled
  const tableColumns = React.useMemo(() => {
    return enableCheckbox ? [checkboxColumn, ...columns] : columns;
  }, [columns, enableCheckbox, checkboxColumn]);

  const table = useReactTable({
    data,
    columns: tableColumns,
    state: {
      globalFilter,
      sorting,
      pagination,
      rowSelection,
    },
    enableRowSelection: enableCheckbox,
    onRowSelectionChange: setRowSelection,
    onGlobalFilterChange: setGlobalFilter,
    onSortingChange: setSorting,
    onPaginationChange: setPagination,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  return (
    <div>
      <Paper sx={{ boxShadow: "none" }}>
        <InputLabel sx={{ fontWeight: 700, mb: 1 }}>Search</InputLabel>
        <TextField
          value={globalFilter ?? ""}
          size="small"
          onChange={(e) => setGlobalFilter(e.target.value)}
          placeholder="Search all columns..."
          variant="outlined"
          sx={{ mb: 2, width: "40ch" }}
        />
        <TableContainer
          sx={{ maxHeight: 380, height: "auto", overflowX: "auto" }}
        >
          <Table stickyHeader aria-label="sticky table">
            <TableHead>
              {table.getHeaderGroups().map((headerGroup) => (
                <TableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <TableCell
                      key={header.id}
                      align="left"
                      sortDirection={header.column.getIsSorted()}
                      sx={{
                       
                        whiteSpace: "nowrap",
                      }}
                    >
                      {header.isPlaceholder ? null : header.column.columnDef
                          .id === "select" ? (
                        flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )
                      ) : (
                        <TableSortLabel
                          active={header.column.getIsSorted() !== false}
                          direction={header.column.getIsSorted() || undefined}
                          onClick={header.column.getToggleSortingHandler()}
                        >
                          {flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                        </TableSortLabel>
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableHead>
            <TableBody>
              {table.getRowModel().rows.length > 0 ? (
                table.getRowModel().rows.map((row) => (
                  <TableRow
                    key={row.id}
                    hover={enableCheckbox}
                    onClick={
                      enableCheckbox ? () => row.toggleSelected() : undefined
                    }
                    selected={row.getIsSelected()}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <TableCell
                        key={cell.id}
                        sx={{
                          // minWidth:
                          //   cell.column.columnDef.id === "select"
                          //     ? "60px"
                          //     : "150px",
                          // whiteSpace: "normal",
                          // wordBreak: "break-word",
                        }}
                      >
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell
                    colSpan={table.getAllColumns().length}
                    sx={{
                      textAlign: "center",
                      fontWeight: "bold",
                      fontSize: "23px",
                    }}
                  >
                    No Data Found
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
        {table.getRowModel().rows.length > 0 && (
          <TablePagination
            rowsPerPageOptions={[50, 100, 150]}
            component="div"
            count={table.getFilteredRowModel().rows.length}
            rowsPerPage={table.getState().pagination.pageSize}
            page={table.getState().pagination.pageIndex}
            onPageChange={(_, newPage) => {
              table.setPageIndex(newPage);
            }}
            onRowsPerPageChange={(e) => {
              const size = e.target.value ? Number(e.target.value) : 50;
              table.setPageSize(size);
            }}
          />
        )}
      </Paper>
    </div>
  );
};

export default DataTable;
