require("dotenv").config();
const http = require("http");
const { Server } = require("socket.io");

const app = require("./src/app");
const { generateResponse } = require("./src/services/ai.service");
const PORT = process.env.PORT || 3000;

const httpServer = http.createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: "http://localhost:5173", // Adjust this to your client URL
  },
});

// Store chat history in memory
const chatHistory = [];

io.on("connection", (socket) => {
  console.log("A user connected");

  socket.on("message", async (msg) => {
    console.log("Message received:", msg);

    chatHistory.push({ role: "user", text: msg });

    // Generate AI response based on chat history
    const response = await generateResponse(chatHistory);

    chatHistory.push({ role: "model", text: response });
    console.log("ai response:", response);

    socket.emit("ai-response", response);
  });

  socket.on("disconnect", () => {
    console.log("A user disconnected");
  });
});

httpServer.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
