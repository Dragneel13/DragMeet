import express from "express";
import { createServer } from "node:http";
import { Server } from "socket.io";
import mongoose from "mongoose";
import cors from "cors";
import { connectToSocket } from "./controllers/socketManager.js";
import userRoutes from "./routes/users.routes.js";

const app = express();
const server = createServer(app);
const io = connectToSocket(server);

app.set("port", process.env.PORT || 8080);
app.use(cors());
app.use(express.json({ limit: "40kb" }));
app.use(express.urlencoded({ limit: "40kb", extended: true }));

app.use("/api/v1/users", userRoutes);

app.get("/", (req, res) => {
  res.send("Hare Krishna");
});

const start = async () => {
  const connectionDb = await mongoose.connect(
    "mongodb+srv://suprriyapatil2407:9lp14hZCtBryXHHi@cluster0.ezfzlvw.mongodb.net/"
  );
  console.log(`MONGO connected DB host: ${connectionDb.connection.host}`);
  server.listen(app.get("port"), () => {
    console.log("server is running on port 8080");
  });
};

start();
