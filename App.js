export default function App() {
  const customers = [
    { name: "Rahul", company: "TechSoft", status: "Active" },
    { name: "Priya", company: "InnovateX", status: "Pending" },
    { name: "Arjun", company: "CodeHub", status: "Active" },
  ];

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Enterprise CRM Dashboard</h1>

      <div style={{ display: "flex", gap: "20px", marginBottom: "20px" }}>
        <div style={cardStyle}>
          <h2>120</h2>
          <p>Total Leads</p>
        </div>

        <div style={cardStyle}>
          <h2>45</h2>
          <p>Active Customers</p>
        </div>

        <div style={cardStyle}>
          <h2>$15K</h2>
          <p>Revenue</p>
        </div>
      </div>

      <h2>Customer List</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Company</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {customers.map((customer, index) => (
            <tr key={index}>
              <td>{customer.name}</td>
              <td>{customer.company}</td>
              <td>{customer.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const cardStyle = {
  border: "1px solid #a19494",
  padding: "20px",
  borderRadius: "10px",
  width: "150px",
  textAlign: "center",
};