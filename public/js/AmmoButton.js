function showAmmo(caliber) {
  const tables = document.querySelectorAll(".ammo-table");
  tables.forEach((table) => (table.style.display = "none"));

  const selectedTable = document.getElementById(caliber);
  selectedTable.style.display = "table";
}

function showAllAmmo() {
  const tables = document.querySelectorAll(".ammo-table");
  tables.forEach((table) => (table.style.display = "table"));
}

function sortTable(tableId, columnIndex) {
  const table = document.getElementById(tableId);
  const rows = Array.from(table.rows).slice(1);

  const isNumericColumn = columnIndex !== 0;
  const sortedRows = rows.sort((rowA, rowB) => {
    const cellA = rowA.cells[columnIndex].textContent.trim();
    const cellB = rowB.cells[columnIndex].textContent.trim();

    if (isNumericColumn) {
      return parseFloat(cellA) - parseFloat(cellB);
    } else {
      return cellA.localeCompare(cellB);
    }
  });

  sortedRows.forEach((row) => table.appendChild(row));
}
