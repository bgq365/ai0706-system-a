import { NextResponse } from "next/server";
import { isAuthorized } from "@/lib/auth";
import { markWaybillException } from "@/lib/data";

type Params = {
  params: Promise<{
    waybillNo: string;
  }>;
};

export async function POST(request: Request, { params }: Params) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const { waybillNo } = await params;
  const result = markWaybillException(waybillNo);

  if (!result) {
    return NextResponse.json({ error: "waybill_not_found" }, { status: 404 });
  }

  return NextResponse.json({ data: result });
}
