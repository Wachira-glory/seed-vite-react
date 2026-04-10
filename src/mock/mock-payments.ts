import type { PaymentModel } from "@/stores/models";

const now = Date.now();

export const PAYMENT_RECORDS: PaymentModel[] = [
  {
    id: 7001,
    channel_id: 1,
    from_ac_id: 1001,
    to_ac_id: 9000,
    uid: "pay_pkg_app_1_7001",
    txn_id: "txn_7001",
    amount: 2500,
    reference: "Monthly renewal",
    category: "inbound",
    status: "completed",
    created_at: new Date(now - 20 * 24 * 60 * 60 * 1000).toISOString(),
    updated_at: new Date(now - 20 * 24 * 60 * 60 * 1000).toISOString(),
  },
];
