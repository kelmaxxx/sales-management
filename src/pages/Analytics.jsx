import React from "react";
import Sidebar from "../components/Sidebar";
import '../styles/Analytics.css';

function Analytics() {
  return (
    <div className="dashboard">
      <Sidebar />
      <div className="main-content">
        <h2>Analytics Dashboard</h2>
        <p>Placeholder for analytics data.</p>

        <div className="card-row">
          <div className="card">
            <h4>Total Products</h4>
            <p>340</p>
          </div>
          <div className="card">
            <h4>Total Sales</h4>
            <p>129</p>
          </div>
          <div className="card">
            <h4>Revenue</h4>
            <p>₱16,780</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Analytics;
