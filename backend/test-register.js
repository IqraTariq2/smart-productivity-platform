const http = require("http");

const data = JSON.stringify({
  name: "Test User",
  email: "testsignup@example.com",
  password: "password123",
  role: "student",
});

const options = {
  hostname: "localhost",
  port: 5000,
  path: "/api/auth/register",
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Content-Length": Buffer.byteLength(data),
  },
};

const req = http.request(options, (res) => {
  let body = "";
  res.on("data", (chunk) => (body += chunk));
  res.on("end", () => {
    console.log("Status:", res.statusCode);
    console.log("Body:", body);
  });
});

req.on("error", (err) => {
  console.error("Request error:", err);
});

req.write(data);
req.end();

