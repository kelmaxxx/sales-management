import React from "react";
import Sidebar from "../components/Sidebar";
import '../styles/Home.css';

function Home() {
  return (
    <div className="dashboard">
      <Sidebar />
      <div className="main-content">
        <h2>Welcome to Royal's Sales Management System</h2>
        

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

        <div className="quick-links">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/products">Products</a></li>
            <li><a href="/sales">Sales</a></li>
            <li><a href="/analytics">Analytics</a></li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Home;
