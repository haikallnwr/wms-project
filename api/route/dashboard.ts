import { Router } from "express";
import { DashboardHandler } from "../handler/dashboard";

export const routerDashboard = Router()

routerDashboard.get("/item-summary", DashboardHandler.getItemSummary);
routerDashboard.get("/used-item-trend", DashboardHandler.getUsedItemTrend);
routerDashboard.get("/used-item-reason", DashboardHandler.getUsedItemReasonSummary);
routerDashboard.get("/po-trend", DashboardHandler.getPOTrend);
routerDashboard.get("/overall-summary", DashboardHandler.getOverallSummary);
routerDashboard.get("/recent-activity", DashboardHandler.getRecentActivity);
routerDashboard.get("/item-in-out-quantity", DashboardHandler.getItemInOutQuantity);
routerDashboard.get("/po-status-summary", DashboardHandler.getPOStatusSummary);