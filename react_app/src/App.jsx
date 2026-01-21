import { useState } from "react";
import Table from "./Table";

export default function App() {
  const [sort, setSort] = useState("id");
  const [page, setPage] = useState(1);

  return (
    <div style={{ padding: 20, fontFamily: "Arial" }}>
      <h1>React Data Table</h1>

      <Table
        page={page}
        sort={sort}
        onSort={setSort}
        onPageChange={setPage}
      />
    </div>
  );
}
