import React from "react";
import Sidebar from "../components/Sidebar";
import '../styles/Sales.css';

function Sales() {
  return (
    <div className="dashboard">
      <Sidebar />
      <div className="main-content">
        <h2>Sales</h2>
        <p>Sales records:</p>

        <table>
          <thead>
            <tr>
              <th>Sale ID</th>
              <th>Product</th>
              <th>Sold Product</th>
              <th>Total Price</th>
              <th>Total Sales</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>101</td>
              <td>Keyboard</td>
              <td>10</td>
              <td>₱250</td>
              <td>₱2500</td>
            </tr>
            <tr>
              <td>102</td>
              <td>Mouse</td>
              <td>119</td>
              <td>₱120</td>
              <td>₱14280</td>
              
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Sales;
