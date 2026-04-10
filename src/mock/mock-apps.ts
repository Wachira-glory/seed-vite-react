import type { AppModel } from "@/stores/models";

const now = Date.now();

export const APP_RECORDS: AppModel[] = [
  {
    id: 1,
    profile_id: 1,
    app_name: "Market Data API",
    description: "Access bundle for NSE market data.",
    status: "active",
    created_at: new Date(now - 20 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(now - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 2,
    profile_id: 1,
    app_name: "Trading Bot",
    description: "Automated strategy runner.",
    status: "expired",
    created_at: new Date(now - 90 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(now - 10 * 24 * 60 * 60 * 1000).toISOString(),
  },
];
