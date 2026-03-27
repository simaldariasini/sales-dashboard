function toggleRow(id)
{
let row = document.getElementById(id);

if(row.style.display === "table-row")
{
row.style.display = "none";
}
else
{
row.style.display = "table-row";
}
}