const express = require('express');
const router = express.Router();
const { Log } = require('../middleware/logger');

router.get('/log-test', async (req, res) => {
  await Log("backend", "info", "sample", "This is a backend test log");
  res.send("Log sent from backend");
});

module.exports = router;
