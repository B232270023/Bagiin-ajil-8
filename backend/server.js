const express = require("express");
const cors = require("cors");

const routes = require("./routes/bookRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/books",routes);

app.listen(5000,()=>{
console.log("Server running on port 5000");
});