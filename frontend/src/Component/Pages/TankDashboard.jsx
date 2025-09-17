import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Nav from "../Nav/nav";
import axios from "axios";

function TankDashboard() {
  const { tankId } = useParams();
  const [tankDetails, setTankDetails] = useState(null); // to hold the fetched tank details
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTankDetails = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/sellers/${tankId}`);
        setTankDetails(res.data); // assuming you return single tank object from API
        setLoading(false);
      } catch (err) {
        console.error("Error fetching tank details:", err);
        setLoading(false);
      }
    };

    fetchTankDetails();
  }, [tankId]);

  if (loading) {
    return <div>Loading tank data...</div>;
  }

  if (!tankDetails) {
    return <div>❌ Tank not found for ID: {tankId}</div>;
  }

  return (
    <div>
      <Nav />
      <h2>Dashboard - Tank ID: {tankId}</h2>
      <ul>
        <li><b>Customer Name:</b> {tankDetails.customerName}</li>
        <li><b>Address:</b> {tankDetails.address}</li>
        <li><b>Email:</b> {tankDetails.customerEmail}</li>
        <li><b>Sell Date:</b> {tankDetails.sellDate}</li>
        <li><b>NIC:</b> {tankDetails.nicNumber}</li>
        <li><b>Contact:</b> {tankDetails.contactNumber}</li>
        <li><b>Capacity:</b>{tankDetails.capacity}</li>
        <li><b>Price:</b> Rs. {tankDetails.price}</li>
        <li><b>Warranty:</b> {tankDetails.warranty} years</li>
        <li><b>Description:</b> {tankDetails.description}</li>
        <li><b>Invoice:</b> {tankDetails.invoiceNumber}</li>
      </ul>
    </div>
  );
}

export default TankDashboard;
