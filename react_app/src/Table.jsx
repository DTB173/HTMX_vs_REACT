import { useEffect, useState } from "react";

export default function Table({ page, sort, onSort, onPageChange }) {
  const [data, setData] = useState([]);
  const [totalPages, setTotalPages] = useState(1);

  const load = async () => {
    const res = await fetch(`http://localhost:3001/api/data?page=${page}&sort=${sort}`);
    const json = await res.json();
    setData(json.items);
    setTotalPages(json.totalPages);
  };

  useEffect(() => {
    load();
  }, [page, sort]);

  return (
    <div>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <Th label="ID" sortKey="id" current={sort} onSort={onSort} />
            <Th label="Name" sortKey="name" current={sort} onSort={onSort} />
            <Th label="Email" sortKey="email" current={sort} onSort={onSort} />
            <Th label="Amount" sortKey="amount" current={sort} onSort={onSort} />
            <Th label="Status" sortKey="status" current={sort} onSort={onSort} />
          </tr>
        </thead>

        <tbody>
          {data.map((item) => (
            <tr key={item.id} style={{ borderBottom: "1px solid #ddd" }}>
              <td>{item.id}</td>
              <td>{item.name}</td>
              <td>{item.email}</td>
              <td>{item.amount}</td>
              <td>{item.status}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ marginTop: 10 }}>
        {[...Array(totalPages)].map((_, i) => (
          <button
            key={i}
            onClick={() => onPageChange(i + 1)}
            style={{
              padding: "5px 10px",
              marginRight: 4,
              background: page === i + 1 ? "#007bff" : "white",
              color: page === i + 1 ? "white" : "black",
              border: "1px solid #ccc",
              cursor: "pointer",
            }}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}

function Th({ label, sortKey, current, onSort }) {
  return (
    <th style={{ cursor: "pointer", paddingBottom: 6 }}>
      <a
        onClick={() => onSort(sortKey)}
        style={{ textDecoration: "none", color: "black" }}
      >
        {label}
        {current === sortKey ? " ▲" : ""}
      </a>
    </th>
  );
}
