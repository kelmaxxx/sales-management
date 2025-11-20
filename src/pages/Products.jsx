import React from "react";
import Sidebar from "../components/Sidebar";
import '../styles/Product.css';

function Products() {
  return (
    <div className="dashboard">
      <Sidebar />
      <div className="main-content">
        <h2>Products</h2>
        <p>List of products:</p>

        <table>
          <thead>
            <tr>
              <th>Product Name</th>
              <th>Stock</th>
              <th>Sold</th>
              <th>Price</th>
            
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Keyboard</td>
              <td>320</td>
              <td>10</td>
              <td>₱250</td>
            </tr>
            <tr>
              <td>Mouse</td>
              <td>20</td>
              <td>119</td>
              <td>₱120</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Products;
