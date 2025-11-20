import React from "react";
import '../styles/Sidebar.css';

function Sidebar() {
  return (
    <div className="sidebar">
      <h3>ROYAL</h3>
      <nav>
        <ul>
          <li><a href="/home">Home</a></li>
          <li><a href="/products">Products</a></li>
          <li><a href="/sales">Sales</a></li>
          <li><a href="/analytics">Analytics</a></li>
          <li><a href="/">Logout</a></li>
        </ul>
      </nav>
      <div className="contact">
        <small>Contact Us: info@royals.com</small>
      </div>
    </div>
  );
}

export default Sidebar;
