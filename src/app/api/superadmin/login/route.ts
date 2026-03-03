import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const { username, password } = await req.json();
  const u = process.env.SUPERADMIN_USER;
  const p = process.env.SUPERADMIN_PASS;

  if (!u || !p) {
    return NextResponse.json(
      { ok: false, error: "SUPERADMIN_USER/PASS belum dikonfigurasi" },
      { status: 500 }
    );
  }

  if (username === u && password === p) {
    const res = NextResponse.json({ ok: true });
    res.cookies.set("sa_session", "ok", {
      httpOnly: true,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60,
    });
    return res;
  }

  return NextResponse.json({ ok: false, error: "Kredensial salah" }, { status: 401 });
}
