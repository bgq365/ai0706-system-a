export interface WaybillRecord {
  waybillNo: string;
  customerName: string;
  receiverName: string;
  receiverPhone: string;
  amount: number;
  status: string;
  warehouseId: string;
  syncedAt: string;
  skuCodes: string[];
  exceptionOpen: boolean;
}

const syncedAt = "2026-07-07T08:30:00.000Z";
const authToken = process.env.SYSTEM_A_API_TOKEN || "replace-with-system-a-token";

const seedWaybills: WaybillRecord[] = [
  {
    waybillNo: "WB20260706001",
    customerName: "上海星芃贸易",
    receiverName: "赵晴",
    receiverPhone: "13800000001",
    amount: 860,
    status: "待出库",
    warehouseId: "wh-sh-01",
    syncedAt,
    skuCodes: ["SKU-GLASS-01", "SKU-TAPE-02"],
    exceptionOpen: false,
  },
  {
    waybillNo: "WB20260706002",
    customerName: "苏州观海电子",
    receiverName: "刘岸",
    receiverPhone: "13800000002",
    amount: 1480,
    status: "运输中",
    warehouseId: "wh-sh-01",
    syncedAt,
    skuCodes: ["SKU-FRESH-11"],
    exceptionOpen: false,
  },
  {
    waybillNo: "WB20260706003",
    customerName: "杭州临川家居",
    receiverName: "郑蓝",
    receiverPhone: "13800000003",
    amount: 320,
    status: "待签收",
    warehouseId: "wh-sh-01",
    syncedAt,
    skuCodes: ["SKU-CHAIR-08"],
    exceptionOpen: true,
  },
];

const store = new Map(seedWaybills.map((waybill) => [waybill.waybillNo, { ...waybill }]));

export function getExpectedAuthToken() {
  return authToken;
}

export function listWaybills(keyword: string, page: number, perPage: number) {
  const trimmedKeyword = keyword.trim().toLowerCase();
  const filtered = Array.from(store.values()).filter((item) => {
    if (!trimmedKeyword) {
      return true;
    }

    return [item.waybillNo, item.customerName, item.receiverName].some((value) =>
      value.toLowerCase().includes(trimmedKeyword),
    );
  });

  const start = Math.max(page - 1, 0) * perPage;
  const data = filtered.slice(start, start + perPage).map(toWaybillPayload);

  return {
    data,
    meta: {
      page,
      per_page: perPage,
      total: filtered.length,
    },
  };
}

export function findWaybill(waybillNo: string) {
  const waybill = store.get(waybillNo);
  return waybill ? toWaybillPayload(waybill) : null;
}

export function validateSkuOwnership(skuCode: string, waybillNo: string) {
  const waybill = store.get(waybillNo);
  if (!waybill) {
    return {
      valid: false,
      reason: "waybill_not_found",
    };
  }

  return {
    valid: waybill.skuCodes.includes(skuCode),
    reason: waybill.skuCodes.includes(skuCode) ? null : "sku_not_belong_to_waybill",
  };
}

export function markWaybillException(waybillNo: string) {
  const waybill = store.get(waybillNo);
  if (!waybill) {
    return null;
  }

  waybill.exceptionOpen = true;
  return {
    waybillNo,
    exceptionOpen: true,
    markedAt: new Date().toISOString(),
  };
}

function toWaybillPayload(waybill: WaybillRecord) {
  return {
    waybillNo: waybill.waybillNo,
    customerName: waybill.customerName,
    receiverName: waybill.receiverName,
    receiverPhone: waybill.receiverPhone,
    amount: waybill.amount,
    status: waybill.status,
    warehouseId: waybill.warehouseId,
    syncedAt: waybill.syncedAt,
  };
}
