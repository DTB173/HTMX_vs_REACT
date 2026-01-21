const express = require("express");
const cors = require("cors");
const path = require("path");
const data = require("./data/data.json");

const app = express();
app.use(cors());
app.use(express.static(path.join(__dirname, "../htmx_app")));

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

const PAGE_SIZE = 20;

// --- Utility for sorting ---
function sortData(dataset, field) {
  if (!field) return dataset;
  return [...dataset].sort((a, b) => {
    if (a[field] < b[field]) return -1;
    if (a[field] > b[field]) return 1;
    return 0;
  });
}

// API dla React
app.get("/api/data", (req, res) => {
  let { page = 1, sort } = req.query;
  page = parseInt(page);

  let sorted = sortData(data, sort);

  const start = (page - 1) * PAGE_SIZE;
  const pageItems = sorted.slice(start, start + PAGE_SIZE);

  res.json({
    page,
    totalPages: Math.ceil(data.length / PAGE_SIZE),
    items: pageItems
  });
});

// HTML dla Htmx
app.get("/htmx/table", (req, res) => {
  let { page = 1, sort = "" } = req.query;
  page = parseInt(page);

  let sorted = sort ? sortData(data, sort) : data;

  const start = (page - 1) * PAGE_SIZE;
  const pageItems = sorted.slice(start, start + PAGE_SIZE);

  res.render("table", {
    data: pageItems,
    page,
    totalPages: Math.ceil(data.length / PAGE_SIZE),
    sort
  });
});

// --- Start the server ---
app.listen(3001, () => {
  console.log("Server running at http://localhost:3001");
});
