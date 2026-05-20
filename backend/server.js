const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const path = require("path"); // ADD THIS
const productRoutes = require("./routes/productRoutes");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
app.use("/uploads", express.static(path.join(__dirname, "uploads"))); // ADD THIS

app.use("/api/products", productRoutes);

app.get("/", (req, res) => {
  res.json({ message: "Bows by Mary API is running!" });
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected!");
    app.listen(process.env.PORT, () => {
      console.log(`Server running on port ${process.env.PORT}`);
    });
  })
  .catch((error) => {
    console.log("Connection failed:", error);
  });

const categoryRoutes = require("./routes/categoryRoutes"); // ADD THIS

// add this with other routes
app.use("/api/categories", categoryRoutes); // ADD THIS

const reviewRoutes = require("./routes/reviewRoutes"); // ADD THIS

app.use("/api/reviews", reviewRoutes); // ADD THIS

const orderRoutes = require('./routes/orderRoutes') // ADD THIS

app.use('/api/orders', orderRoutes) // ADD THIS

const customizationRoutes = require('./routes/customizationRoutes') // ADD THIS

app.use('/api/customizations', customizationRoutes) // ADD THIS