import { NextResponse, type NextRequest } from "next/server";

const rules: Array<{ prefix: string; roles: string[] }> = [
  { prefix: "/opd/dishub", roles: ["opd_dishub"] },
  { prefix: "/opd/dppkad", roles: ["opd_dppkad"] },
  { prefix: "/opd/satpolpp", roles: ["opd_satpolpp"] },
  { prefix: "/opd/pupr", roles: ["opd_pupr"] },
  {
    prefix: "/opd",
    roles: ["opd_dishub", "opd_dppkad", "opd_satpolpp", "opd_pupr"],
  },
  { prefix: "/fo", roles: ["fo"] },
  { prefix: "/bo", roles: ["bo"] },
  { prefix: "/verifikator", roles: ["verifikator"] },
  { prefix: "/kadin", roles: ["kadin"] },
];

export function middleware(req: NextRequest) {
  const pathname = req.nextUrl.pathname;
  const match = rules.find((r) => pathname === r.prefix || pathname.startsWith(`${r.prefix}/`));
  if (!match) {
    return NextResponse.next();
  }

  const session = req.cookies.get("jitu_session")?.value;
  const role = req.cookies.get("jitu_role")?.value;

  if (session !== "ok" || !role || !match.roles.includes(role)) {
    const url = req.nextUrl.clone();
    url.pathname = "/login";
    url.searchParams.set("next", pathname);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/fo/:path*", "/bo/:path*", "/opd/:path*", "/verifikator/:path*", "/kadin/:path*"],
};
