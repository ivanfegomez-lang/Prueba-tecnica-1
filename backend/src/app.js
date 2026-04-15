const express = require("express");
const app = express();
app.use(express.json());
require("dotenv").config();
const connectDB = require("./config/db");
connectDB();
const userRoutes = require("./routes/user.routes");
app.use("/api/users", userRoutes);



app.get("/", (req, res) => {
    res.send("API funcionando");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`servidor corriendo en puerto ${PORT}`);
});