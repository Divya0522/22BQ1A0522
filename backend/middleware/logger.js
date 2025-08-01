const axios = require('axios');

const TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiIyMmJxMWEwNTIyQHZ2aXQubmV0IiwiZXhwIjoxNzU0MDI2NjQ5LCJpYXQiOjE3NTQwMjU3NDksImlzcyI6IkFmZm9yZCBNZWRpY2FsIFRlY2hub2xvZ2llcyBQcml2YXRlIExpbWl0ZWQiLCJqdGkiOiI5NjJmYTE3Ni01YWU4LTRhYzItOWQ0YS1iNjlmNzgyMmM0ZWIiLCJsb2NhbGUiOiJlbi1JTiIsIm5hbWUiOiJiLmRpdnlhIHNyaSBsYWtzaG1pIiwic3ViIjoiYTc2N2QxNjktN2RmMS00ZDQ4LWEyZTYtMDI4YzY3MmI2ODcyIn0sImVtYWlsIjoiMjJicTFhMDUyMkB2dml0Lm5ldCIsIm5hbWUiOiJiLmRpdnlhIHNyaSBsYWtzaG1pIiwicm9sbE5vIjoiMjJicTFhMDUyMiIsImFjY2Vzc0NvZGUiOiJQblZCRlYiLCJjbGllbnRJRCI6ImE3NjdkMTY5LTdkZjEtNGQ0OC1hMmU2LTAyOGM2NzJiNjg3MiIsImNsaWVudFNlY3JldCI6ImJjUmFyQWVUQWF6TVdTTmUifQ.Wlj43EgpshNWTdLf3GTNMukBRYmdIv6Htc1uN5daBho";

async function Log(stack, level, pkg, message) {
  const data = {
    stack: stack.toLowerCase(),
    level: level.toLowerCase(),
    package: pkg.toLowerCase(),
    message
  };

  try {
    const response = await axios.post("http://20.244.56.144/evaluation-service/logs", data, {
      headers: {
        "Authorization": `Bearer ${TOKEN}`
      }
    });
    console.log("Backend log sent:", data);
    console.log("Response status:", response.status);
  } catch (err) {
    console.error("Backend logging failed:", err.message);
  }
}

module.exports = { Log };
