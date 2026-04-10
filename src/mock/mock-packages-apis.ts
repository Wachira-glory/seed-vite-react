import type { PackagesApiModel } from "@/stores/models";

const now = Date.now();

export const PACKAGES_API_RECORDS: PackagesApiModel[] = [
  {
    id: 5001,
    account_id: 1001,
    amount: 500,
    data: {
      api_slug: "symbol_statistics",
      fields_whitelist: [
        ["price", 1.2],
        ["volume", 1.2],
        ["vwap", 1.0],
        ["low_price", 1.0],
        ["high_price", 1.0],
      ],
      data_scope: {
        symbols: [
          ["SCOM", 2.0],
          ["KCB", 1.3],
        ],
      },
    },
    created_at: new Date(now - 20 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(now - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 5002,
    account_id: 1001,
    amount: 300,
    data: {
      api_slug: "order_status",
      fields_whitelist: [
        ["side", 1.0],
        ["price", 1.0],
        ["open_qty", 1.0],
        ["exec_qty", 1.0],
        ["live_price", 1.0],
      ],
      data_scope: {
        symbols: [
          ["SCOM", 2.0],
          ["KCB", 1.3],
        ],
      },
    },
    created_at: new Date(now - 20 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(now - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
];
