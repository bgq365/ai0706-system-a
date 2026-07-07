import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    ok: true,
    service: "system-a",
    now: new Date().toISOString(),
    endpoints: {
      waybillDetail: "/api/v1/waybills/:waybillNo",
      waybillSearch: "/api/v1/waybills?keyword=&page=&per_page=",
      skuOwnership: "/api/v1/skus/:skuCode/ownership?waybillNo=",
      exceptionMarker: "/api/v1/waybills/:waybillNo/exception-marker",
    },
  });
}
