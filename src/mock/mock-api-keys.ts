import type { ApiKeyModel } from "@/stores/models";

const now = Date.now();

export const API_KEY_RECORDS: ApiKeyModel[] = [
  {
    id: 101,
    app_id: 1,
    key_hash: "hash_live_market_data_primary_101",
    key_name: "Primary Key",
    status: "active",
    created_at: new Date(now - 14 * 24 * 60 * 60 * 1000).toISOString(),
    expires_at: new Date(now + 16 * 24 * 60 * 60 * 1000).toISOString(),
    metadata: {
      symbol_statistics: {
        "SCOM": ["price", "volume", "vwap"],
        "KCB": ["price", "trades"],
      },
      order_status: ["side", "price", "open_qty", "exec_qty", "live_price"],
    },
    imetadata: {
      last_used: new Date(now - 2 * 24 * 60 * 60 * 1000).toISOString(),
      key_preview: "nse_live_xxxxxxxxxxxxxxxx",
    },
  },
  {
    id: 102,
    app_id: 1,
    key_hash: "hash_live_market_data_secondary_102",
    key_name: "Secondary Key",
    status: "active",
    created_at: new Date(now - 7 * 24 * 60 * 60 * 1000).toISOString(),
    expires_at: new Date(now + 30 * 24 * 60 * 60 * 1000).toISOString(),
    metadata: {
      symbol_statistics: ["price", "vwap", "trades", "volume"],
    },
    imetadata: {
      last_used: new Date(now - 6 * 60 * 60 * 1000).toISOString(),
      key_preview: "nse_live_yyyyyyyyyyyyyyyy",
    },
  },
  {
    id: 201,
    app_id: 2,
    key_hash: "hash_trading_bot_201",
    key_name: "Bot Key",
    status: "expired",
    created_at: new Date(now - 60 * 24 * 60 * 60 * 1000).toISOString(),
    expires_at: new Date(now - 5 * 24 * 60 * 60 * 1000).toISOString(),
    metadata: {
      symbol_statistics: ["price", "volume"],
    },
    imetadata: {
      key_preview: "nse_live_zzzzzzzzzzzzzzzz",
    },
  },
];
