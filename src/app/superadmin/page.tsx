 "use client";
 import { useState } from "react";
 import Header from "@/components/Header";
 import Footer from "@/components/Footer";
 import { useRouter } from "next/navigation";
 
 export default function SuperadminLogin() {
   const [username, setUsername] = useState("");
   const [password, setPassword] = useState("");
   const [error, setError] = useState("");
   const [loading, setLoading] = useState(false);
   const router = useRouter();
 
   const onSubmit = async (e: React.FormEvent) => {
     e.preventDefault();
     setError("");
     setLoading(true);
     try {
       const res = await fetch("/api/superadmin/login", {
         method: "POST",
         headers: { "Content-Type": "application/json" },
         body: JSON.stringify({ username, password }),
       });
       if (res.ok) {
         router.push("/superadmin/dashboard");
       } else {
         const j = await res.json().catch(() => ({}));
         setError(j?.error ?? "Login gagal");
       }
     } catch {
       setError("Terjadi masalah jaringan");
     } finally {
       setLoading(false);
     }
   };
 
   return (
     <div className="min-h-screen flex flex-col">
       <Header />
       <main className="flex-1">
         <div className="mx-auto max-w-md px-4 py-10">
           <h1 className="text-2xl font-bold text-[#1e3a8a]">Login Superadmin</h1>
           <div className="mt-6 rounded-lg border border-zinc-200 bg-white p-6">
             <form onSubmit={onSubmit} className="grid gap-4">
               <div className="grid gap-1.5">
                 <label className="text-sm font-medium">Username</label>
                 <input
                   value={username}
                   onChange={(e) => setUsername(e.target.value)}
                   className="rounded-md border border-zinc-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]"
                   autoComplete="username"
                   required
                 />
               </div>
               <div className="grid gap-1.5">
                 <label className="text-sm font-medium">Password</label>
                 <input
                   type="password"
                   value={password}
                   onChange={(e) => setPassword(e.target.value)}
                   className="rounded-md border border-zinc-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]"
                   autoComplete="current-password"
                   required
                 />
               </div>
               {error && (
                 <div className="rounded-md border border-[#dc2626]/30 bg-[#dc2626]/5 p-3 text-sm text-[#7f1d1d]">
                   {error}
                 </div>
               )}
               <button
                 type="submit"
                 disabled={loading}
                 className="rounded-md bg-[#1e3a8a] px-4 py-2 text-white hover:bg-[#162b68] disabled:opacity-50"
               >
                 {loading ? "Memproses..." : "Masuk"}
               </button>
             </form>
           </div>
         </div>
       </main>
       <Footer />
     </div>
   );
 }
