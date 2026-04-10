import type { ApiModel } from "@/stores/models";

export const API_RECORDS: ApiModel[] = [
  {
    slug: "symbol_statistics",
    api_name: "Symbol Statistics",
    data_scope: "symbol",
    fields_weights: {
      price: 1.2,
      vwap: 1.0,
      trades: 1.5,
      volume: 1.2,
      turnover: 1.2,
      low_price: 1.0,
      high_price: 1.0,
      market_capitalization: 1.5,
      daily_foreign_buy_value: 2.0,
      daily_foreign_sell_value: 2.0,
    },
    metadata: {
      description: "Symbol-level statistics fields",
      field_catalogue: {
        price: { name: "Price", desc: "Real-time last price.", tag: "API" },
        vwap: { name: "VWAP", desc: "Volume-weighted average price.", tag: "API" },
        trades: { name: "Trades", desc: "Trade count.", tag: "API" },
        volume: { name: "Volume", desc: "Shares traded.", tag: "API" },
        turnover: { name: "Turnover", desc: "Session turnover value.", tag: "API" },
        low_price: { name: "Low Price", desc: "Session low.", tag: "API" },
        high_price: { name: "High Price", desc: "Session high.", tag: "API" },
        market_capitalization: { name: "Market Capitalization", desc: "Live market cap.", tag: "API" },
        daily_foreign_buy_value: { name: "Daily Foreign Buy Value", desc: "Foreign buy value (daily).", tag: "API" },
        daily_foreign_sell_value: { name: "Daily Foreign Sell Value", desc: "Foreign sell value (daily).", tag: "API" },
      },
    },
  },
  {
    slug: "order_status",
    api_name: "Order Status",
    data_scope: "symbol",
    fields_weights: {
      side: 1.0,
      price: 1.0,
      open_qty: 1.0,
      exec_qty: 1.0,
      open_notional: 1.0,
      exec_notional: 1.0,
      canceled_qty: 1.0,
      live_price: 1.0,
    },
    metadata: {
      description: "Order lifecycle status fields",
      field_catalogue: {
        side: { name: "Side", desc: "", tag: "API" },
        price: { name: "Price", desc: "", tag: "API" },
        open_qty: { name: "Open Qty", desc: "", tag: "API" },
        exec_qty: { name: "Exec Qty", desc: "", tag: "API" },
        open_notional: { name: "Open Notional", desc: "", tag: "API" },
        exec_notional: { name: "Exec Notional", desc: "", tag: "API" },
        canceled_qty: { name: "Canceled Qty", desc: "", tag: "API" },
        live_price: { name: "Live Price", desc: "", tag: "API" },
      },
    },
  },
  {
    slug: "news",
    api_name: "News",
    data_scope: "market",
    fields_weights: {
      info: 1.0,
      urgency: 1.0,
    },
    metadata: {
      description: "News metadata fields",
      field_catalogue: {
        info: { name: "Info", desc: "", tag: "API" },
        urgency: { name: "Urgency", desc: "", tag: "API" },
      },
    },
  },
];
