import { getExpectedAuthToken } from "@/lib/data";

export function isAuthorized(request: Request) {
  const header = request.headers.get("authorization");
  if (!header?.startsWith("Bearer ")) {
    return false;
  }

  return header.slice("Bearer ".length) === getExpectedAuthToken();
}
