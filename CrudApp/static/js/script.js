// 🔍 Search Filter
document.getElementById("searchBox").addEventListener("keyup", function() {
    const filter = this.value.toLowerCase();
    const rows = document.querySelectorAll("#productTable tbody tr");

    rows.forEach(row => {
        const productName = row.cells[1].textContent.toLowerCase();
        row.style.display = productName.includes(filter) ? "" : "none";
    });
});

// 🔄 Sort Table Columns
function sortTable(columnIndex) {
    const table = document.getElementById("productTable");
    let switching = true;
    let direction = "asc";

    while (switching) {
        switching = false;
        const rows = table.rows;

        for (let i = 1; i < rows.length - 1; i++) {
            let shouldSwitch = false;
            const x = rows[i].getElementsByTagName("TD")[columnIndex];
            const y = rows[i + 1].getElementsByTagName("TD")[columnIndex];

            const xContent = isNaN(x.textContent) ? x.textContent.toLowerCase() : parseFloat(x.textContent);
            const yContent = isNaN(y.textContent) ? y.textContent.toLowerCase() : parseFloat(y.textContent);

            if ((direction === "asc" && xContent > yContent) || 
                (direction === "desc" && xContent < yContent)) {
                shouldSwitch = true;
                break;
            }
        }

        if (shouldSwitch) {
            rows[i].parentNode.insertBefore(rows[i + 1], rows[i]);
            switching = true;
        } else if (!switching && direction === "asc") {
            direction = "desc";
            switching = true;
        }
    }
}
