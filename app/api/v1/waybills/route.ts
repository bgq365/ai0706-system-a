import { NextResponse } from "next/server";
import { isAuthorized } from "@/lib/auth";
import { listWaybills } from "@/lib/data";

export async function GET(request: Request) {
  if (!isAuthorized(request)) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const keyword = searchParams.get("keyword") ?? "";
  const page = Number(searchParams.get("page") ?? "1") || 1;
  const perPage = Number(searchParams.get("per_page") ?? "20") || 20;

  return NextResponse.json(listWaybills(keyword, page, perPage));
}
