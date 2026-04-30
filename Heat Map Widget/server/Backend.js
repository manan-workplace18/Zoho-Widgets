const express = require("express");
const fetch = require("node-fetch"); // ✅ Works with v2
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/data", async (req, res) => {
  try {
    const response = await fetch(
      "https://www.zohoapis.in/creator/custom/demo1ashapurasoftech/Get_Repair_Request?publickey=zX1s5ZwWz4KAqG853DyBugmPq"
    );
    const data = await response.text();
    console.log(data);
    res.send(data);
  } catch (err) {
    res.status(500).send(err.toString());
  }
});

app.listen(3000, () => console.log("Server running on port 3000"));