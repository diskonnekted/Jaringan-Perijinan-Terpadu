import { cookies } from "next/headers";
import { redirect } from "next/navigation";

type Role =
  | "fo"
  | "bo"
  | "opd_dishub"
  | "opd_dppkad"
  | "opd_satpolpp"
  | "opd_pupr"
  | "verifikator"
  | "kadin";

export default async function RoleGate({
  role,
  children,
}: {
  role: Role | Role[];
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();
  const session = cookieStore.get("jitu_session")?.value;
  const r = cookieStore.get("jitu_role")?.value;
  const allowed = Array.isArray(role) ? role : [role];
  if (session !== "ok" || !r || !allowed.includes(r as Role)) {
    redirect("/login");
  }
  return children;
}
