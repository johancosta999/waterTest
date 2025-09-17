const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const waterQualityRoutes = require("./Routes/WaterQualityRoutes");
const Water = require("./Model/WaterQuality");
const WaterlevelRoutes = require("./Routes/WaterLevelRoute");
const WaterLevel = require("./Model/WaterLevelModel");
const sellerRoute = require("./Routes/sellerRoute");
const Seller = require("./Model/sellerModel");
const userRoutes = require("./Routes/userRoutes");
const staffRoutes = require("./Routes/staffRoutes");
const billingRoutes = require("./Routes/billingRoutes");
const qrRoutes = require("./Routes/qrRoutes");
const summaryRoutes = require("./Routes/summaryRoutes");


const app = express();

// middleware
app.use(express.json());
const cors = require("cors");

app.use(cors());
app.use("/api/waterquality", waterQualityRoutes);
app.use("/api/waterlevel", WaterlevelRoutes); //dilan
app.use("/api/sellers", sellerRoute);
app.use("/api/users", userRoutes);
app.use("/api/staff", staffRoutes);
app.use("/api/billing", billingRoutes);
app.use("/api/qr", qrRoutes);
app.use("/api/bill-summary", summaryRoutes);
// connect to MongoDB and start server
mongoose
  .connect("mongodb+srv://admin1:cLp3Hz3s8ElUMOIP@merncluster.8dgv3ew.mongodb.net/")
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(5000, () => {
      console.log("Server running on port 5000");
    });
  })
  .catch((err) => console.log(err));

const tankIds = ["tank001", "tank002", "tank003", "tank004", "tank005", "tank006", "tank007", "tank008"]; // Add all your tank IDs here

setInterval(async () => {
  for (const tankId of tankIds) {
    const randomPH = (Math.random() * 14).toFixed(2);         // 0 to 14
    const randomTDS = Math.floor(Math.random() * 1001);       // 0 to 1000
    const status = (randomTDS > 700 || randomPH < 5 || randomPH > 8) ? "unsafe" : "safe";

    const record = new Water({
      phLevel: randomPH,
      tds: randomTDS,
      status: status,
      timestamp: Date.now(),
      tankId: tankId, // now each tank gets its own record
    });

    try {
      await record.save();
      console.log(`✔️ Fake data inserted for ${tankId} at ${new Date().toLocaleTimeString()}`);
    } catch (err) {
      console.error(`❌ Error inserting data for ${tankId}:`, err);
    }
  }
}, 5 * 60 * 1000); // every 5 minutes

// Function to generate a random water level between 20% and 100%
function generateRandomLevel() {
  return Math.floor(Math.random() * (100 - 20 + 1)) + 20; // random int 20-100
}


// Function to auto-generate and save water levels every 1 minute
async function generateWaterLevels() {
  for (const tankId of tankIds) {
    const newLevel = generateRandomLevel();

    try {
      const newRecord = new WaterLevel({
        tankId: tankId,
        currentLevel: newLevel,
        timestamp: new Date(),
      });
      await newRecord.save();
      console.log(`Generated new level for ${tankId}: ${newLevel}%`);
    } catch (error) {
      console.error(`Error saving water level for ${tankId}:`, error);
    }
  }
}

// Run immediately on start
generateWaterLevels();


setInterval(generateWaterLevels, 5 * 60 * 1000);