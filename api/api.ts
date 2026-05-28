import "dotenv/config";
import express from "express";
import cors from "cors";
import { userRouter } from "./route/user";
import { errorMiddleware, verifyJsonWebToken } from "./middleware/error";
import { managementRouter } from "./route/management";
import { itemRouter } from "./route/item";
import { requestLogger } from "./lib/log";
import { purchaseOrderRouter } from "./route/order";
import { receiveItemRouter } from "./route/receive";
import { reportRouter } from "./route/report";
import { initNotification } from "./lib/notification";
import { initSocket } from "./socket";
import http from "http"
import { notificationRouter } from "./route/notification";
import { routerDashboard } from "./route/dashboard";

const web = express();
const server = http.createServer(web)
const io = initSocket(server)

web.use(cors());
web.use(express.json());

web.use(requestLogger);

web.use("/api/users", userRouter);
web.use("/api/management", verifyJsonWebToken, managementRouter);
web.use("/api/items", verifyJsonWebToken, itemRouter);
web.use("/api/purchase_orders", verifyJsonWebToken, purchaseOrderRouter)
web.use("/api/receive_items", verifyJsonWebToken, receiveItemRouter)
web.use("/api/reports", verifyJsonWebToken, reportRouter)
web.use("/api/notifications", verifyJsonWebToken, notificationRouter)
web.use("/api/dashboard", verifyJsonWebToken, routerDashboard)

web.use(errorMiddleware);


const PORT: number = parseInt(process.env.APP_PORT as string, 10);
server.listen(PORT, () => {
  console.log(`Listening on port: ${PORT}`);

  initNotification(io)
});
