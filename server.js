const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const http = require("http");
const { Server } = require("socket.io");

dotenv.config();

const authRoutes = require("./routes/authRoutes");
const alertRoutes = require("./routes/alertRoutes");
const emergencyContactRoutes = require("./routes/emergencyContactRoutes");
const volunteerRoutes = require("./routes/volunteerRoutes");
const safeZoneRoutes = require("./routes/safeZoneRoutes");

const app = express();
const server = http.createServer(app); // ✅ create http server

// ✅ Socket.io setup
const io = new Server(server, {
  cors: {
    origin: [
      "http://localhost:5173",
      "https://women-safety-frontend-ngq0eko44-muhammed-jalal-k-s-projects.vercel.app"
    ],
    methods: ["GET", "POST"]
  }
});

// ✅ Make io accessible in controllers
app.set("io", io);

app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://women-safety-frontend-ngq0eko44-muhammed-jalal-k-s-projects.vercel.app"
  ],
  credentials: true
}));

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/alerts", alertRoutes);
app.use("/api/contacts", emergencyContactRoutes);
app.use("/api/volunteers", volunteerRoutes);
app.use("/api/safezones", safeZoneRoutes);

// ✅ Socket.io connection
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // Join room based on role
  socket.on("join", (role) => {
    socket.join(role);
    console.log(`${socket.id} joined room: ${role}`);
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log("DB Error:", err));

const PORT = process.env.PORT || 5001;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});