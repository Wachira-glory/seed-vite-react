import type { PackageModel } from "@/stores/models";

const now = Date.now();

export const PACKAGE_RECORDS: PackageModel[] = [
  {
    id: 9000,
    uid: "acct_revenue",
    slug: "pulse_revenue",
    type: "ledger",
    balance: 0,
    status: "active",
    idata: { status: "active" },
    data: { table_name: "packages", order_amount: 0, valid_days: 0, streaming: false },
    created_at: new Date(now - 365 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(now - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 1001,
    uid: "pkg_app_1",
    slug: "app_1_package",
    type: "ledger",
    balance: 2500,
    status: "active",
    aliases: "Professional",
    idata: {
      status: "active",
      expires_at: new Date(now + 15 * 24 * 60 * 60 * 1000).toISOString(),
    },
    data: {
      table_name: "packages",
      order_amount: 2500,
      valid_days: 30,
      streaming: false,
    },
    p_fk: { hisani_app_id: 1 },
    created_at: new Date(now - 20 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(now - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: 1002,
    uid: "pkg_app_2",
    slug: "app_2_package",
    type: "ledger",
    balance: 0,
    status: "expired",
    aliases: "Starter",
    idata: {
      status: "expired",
      expires_at: new Date(now - 5 * 24 * 60 * 60 * 1000).toISOString(),
    },
    data: {
      table_name: "packages",
      order_amount: 0,
      valid_days: 30,
      streaming: false,
    },
    p_fk: { hisani_app_id: 2 },
    created_at: new Date(now - 90 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(now - 10 * 24 * 60 * 60 * 1000).toISOString(),
  },
];
