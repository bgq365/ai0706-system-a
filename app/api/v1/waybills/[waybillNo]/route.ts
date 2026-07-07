import { NextResponse } from "next/server";
import { isAuthorized } from "@/lib/auth";
import { findWaybill } from "@/lib/data";

type Params = {
  params: Promise<{
    waybillNo: string;
  }>;
};

export async function GET(request: Request, { params }: Params) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const { waybillNo } = await params;
  const data = findWaybill(waybillNo);

  if (!data) {
    return NextResponse.json({ error: "waybill_not_found" }, { status: 404 });
  }

  return NextResponse.json({ data });
}
