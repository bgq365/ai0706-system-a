import { NextResponse } from "next/server";
import { isAuthorized } from "@/lib/auth";
import { validateSkuOwnership } from "@/lib/data";

type Params = {
  params: Promise<{
    skuCode: string;
  }>;
};

export async function GET(request: Request, { params }: Params) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const waybillNo = searchParams.get("waybillNo");

  if (!waybillNo) {
    return NextResponse.json({ error: "waybillNo_required" }, { status: 400 });
  }

  const { skuCode } = await params;
  const result = validateSkuOwnership(skuCode, waybillNo);

  if (!result.valid) {
    return NextResponse.json(
      {
        valid: false,
        reason: result.reason,
      },
      { status: result.reason === "waybill_not_found" ? 404 : 200 },
    );
  }

  return NextResponse.json({
    valid: true,
    reason: null,
  });
}
