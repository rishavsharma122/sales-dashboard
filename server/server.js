
import express from "express";
import cors from "cors";
import salesRoutes from "./routes/salesRoutes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/sales", salesRoutes);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});