import React from 'react'
import './App.css'

function App() {

  const [id, setId] = React.useState("");
  // const [name, setName] = React.useState("");
  const [timer, setTimer] = React.useState("00:00.000");
  const [isDownloading, setIsDownloading] = React.useState(false);
  const [rows, setRows] = React.useState([
  {
    slNo: "1",
    description: "",
    tagNo: "",
    rating: "",
    quantity: "",
  },
]);

  const formatTime = (ms) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    const milliseconds = ms % 1000;
    return `${minutes.toString().padStart(2, "0")}:${seconds
      .toString()
      .padStart(2, "0")}.${milliseconds.toString().padStart(3, "0")}`;
  };
  const handleDownload = async () => {
    if (!id) return;

    setIsDownloading(true);
    setTimer("00:00.000");
    const startTime = Date.now();

    // Timer interval
    const interval = setInterval(() => {
      setTimer(formatTime(Date.now() - startTime));
    }, 10);
    const response = await fetch("http://localhost:3000/get-blob", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ id, rows }),
    });

    if (!response.ok) {
      console.error("Failed to fetch PDF ");
      return;
    }
    const blob = await response.blob();

    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "merged.pdf";
    document.body.appendChild(a);
    a.click();

    a.remove();
    window.URL.revokeObjectURL(url);
    clearInterval(interval);
    // setIsDownloading(false);
  };
  const handleChange = (index, field, value) => {
  const updatedRows = [...rows];
  updatedRows[index][field] = value;
  setRows(updatedRows);
};

const addRow = () => {
  setRows([
    ...rows,
    {
      slNo: (rows.length + 1).toString(),
      description: "",
      tagNo: "",
      rating: "",
      quantity: "",
    },
  ]);
};



  return (
    <>
      <input
        type="number"
        value={id}
        onChange={(e) => setId(e.target.value)}
        placeholder="Enter ID"
      />
      <table border="1" cellPadding="6">
        <thead>
          <tr>
            <th>Sl. No</th>
            <th>Description</th>
            <th>Tag No</th>
            <th>Rating / Voltage</th>
            <th>Quantity</th>
          </tr>
        </thead>

        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              <td>{row.slNo}</td>

              <td>
                <input
                  value={row.description}
                  onChange={(e) =>
                    handleChange(index, "description", e.target.value)
                  }
                />
              </td>

              <td>
                <input
                  value={row.tagNo}
                  onChange={(e) =>
                    handleChange(index, "tagNo", e.target.value)
                  }
                />
              </td>

              <td>
                <input
                  value={row.rating}
                  onChange={(e) =>
                    handleChange(index, "rating", e.target.value)
                  }
                />
              </td>

              <td>
                <input
                  value={row.quantity}
                  onChange={(e) =>
                    handleChange(index, "quantity", e.target.value)
                  }
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button onClick={addRow}>Add Row</button>

      <button onClick={handleDownload}>
        download pdf
      </button>
      <div style={{ marginTop: "10px" }}>
        {timer}
      </div>
    </>
  )
}

export default App
