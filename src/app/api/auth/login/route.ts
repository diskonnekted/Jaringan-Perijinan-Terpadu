import { NextRequest, NextResponse } from "next/server";

const roleEnv: Record<
  string,
  { user: string; pass: string; cookieRole: string }
> = {
  fo: { user: "FO_USER", pass: "FO_PASS", cookieRole: "fo" },
  bo: { user: "BO_USER", pass: "BO_PASS", cookieRole: "bo" },
  opd_dishub: { user: "OPD_DISHUB_USER", pass: "OPD_DISHUB_PASS", cookieRole: "opd_dishub" },
  opd_dppkad: { user: "OPD_DPPKAD_USER", pass: "OPD_DPPKAD_PASS", cookieRole: "opd_dppkad" },
  opd_satpolpp: { user: "OPD_SATPOLPP_USER", pass: "OPD_SATPOLPP_PASS", cookieRole: "opd_satpolpp" },
  opd_pupr: { user: "OPD_PUPR_USER", pass: "OPD_PUPR_PASS", cookieRole: "opd_pupr" },
  verifikator: {
    user: "VERIFIKATOR_USER",
    pass: "VERIFIKATOR_PASS",
    cookieRole: "verifikator",
  },
  kadin: { user: "KADIN_USER", pass: "KADIN_PASS", cookieRole: "kadin" },
};

export async function POST(req: NextRequest) {
  const { role, username, password } = await req.json();
  const spec = roleEnv[String(role)];

  if (!spec) {
    return NextResponse.json({ ok: false, error: "Role tidak valid" }, { status: 400 });
  }

  const u = process.env[spec.user];
  const p = process.env[spec.pass];

  if (!u || !p) {
    return NextResponse.json(
      { ok: false, error: `${spec.user}/${spec.pass} belum dikonfigurasi` },
      { status: 500 }
    );
  }

  if (username !== u || password !== p) {
    return NextResponse.json({ ok: false, error: "Kredensial salah" }, { status: 401 });
  }

  const res = NextResponse.json({ ok: true, role: spec.cookieRole });
  res.cookies.set("jitu_session", "ok", {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60,
  });
  res.cookies.set("jitu_role", spec.cookieRole, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60,
  });
  return res;
}
