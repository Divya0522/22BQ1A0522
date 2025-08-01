const express = require('express');
const app = express();
const sampleRoute = require('./routes/sample');

app.use(express.json());
app.use("/api", sampleRoute);

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});
