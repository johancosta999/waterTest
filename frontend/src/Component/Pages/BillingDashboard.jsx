import React, { useEffect, useState } from "react";
import axios from "axios";
import Nav from "../Nav/nav";
import { useParams } from "react-router-dom";

const getWeeklyWaterLevelSummary = (records, capacity) => {
  if (!Array.isArray(records)) return [];

  const grouped = {};

  records.forEach((rec) => {
    const date = new Date(rec.recordedAt || rec.timestamp).toLocaleDateString();
    const level = parseFloat(rec.waterLevel ?? rec.level ?? rec.currentLevel ?? 0);

    if (!grouped[date]) {
      grouped[date] = { totalLevel: 0, count: 0 };
    }

    grouped[date].totalLevel += level;
    grouped[date].count += 1;
  });

  return Object.entries(grouped).map(([date, { totalLevel, count }]) => {
    const Tot = totalLevel.toFixed(2);
    const counts = Tot / 100;  // Your refill cycles logic

    const price = counts * capacity * 200; // Use passed capacity here

    return {
      date,
      Tot,
      counts,
      count,
      averageLevel: (totalLevel / count).toFixed(2),
      price,
    };
  });
};

function BillingDashboard() {
  const { tankId } = useParams();
  const [tankDetails, setTankDetails] = useState(null);
  const [weeklySummary, setWeeklySummary] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTankDetails = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/sellers/${tankId}`);
        setTankDetails(res.data);
      } catch (err) {
        console.error("Error fetching tank details:", err);
      }
    };

    fetchTankDetails();
  }, [tankId]);

  useEffect(() => {
    const fetchAndSummarize = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/waterlevel?tankId=${tankId}`);

        // Make sure capacity is ready before summarizing
        const capacity = tankDetails?.capacity ?? 0;

        const summary = getWeeklyWaterLevelSummary(res.data.data || [], capacity);
        setWeeklySummary(summary);
      } catch (err) {
        console.error("Error fetching water level data:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAndSummarize();
  }, [tankId, tankDetails]);  // Note tankDetails added here to wait for it

  return (
    <div>
      <Nav />
      <h1>💧 Billing Dashboard</h1>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Customer Name</th>
            <th>Date</th>
            <th>Tank Capacity (L)</th>
            <th>Price per Unit (Rs)</th>
            <th>Counts</th>
            <th>Price</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr><td colSpan="6">Loading...</td></tr>
          ) : tankDetails && weeklySummary.length > 0 ? (
            weeklySummary.map(({ date, counts, price }, idx) => (
              <tr key={idx}>
                <td>{tankDetails.customerName}</td>
                <td>{date}</td>
                <td>{tankDetails.capacity ?? "N/A"}</td>
                <td>200</td> {/* Static price per unit */}
                <td>{counts.toFixed(2)}</td>
                <td>{price.toFixed(2)}</td> {/* Price calculated */}
              </tr>
            ))
          ) : (
            <tr><td colSpan="6">No data available.</td></tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default BillingDashboard;
