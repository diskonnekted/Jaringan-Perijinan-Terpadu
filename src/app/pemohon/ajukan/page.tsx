 "use client";
 import { useState } from "react";
 import Header from "@/components/Header";
 import Footer from "@/components/Footer";
 
 const steps = ["Data Pemohon", "Upload Berkas", "Ringkasan & Kirim"] as const;
 
 export default function AjukanIzin() {
   const [step, setStep] = useState(0);
 
   return (
     <div className="min-h-screen flex flex-col">
       <Header />
       <main className="flex-1">
         <div className="mx-auto max-w-3xl px-4 py-10">
           <h1 className="text-2xl font-bold text-[#1e3a8a]">Ajukan Izin</h1>
 
           <ol className="mt-6 flex items-center gap-3">
             {steps.map((s, i) => (
               <li key={s} className="flex items-center gap-2">
                 <span
                   className={`inline-flex h-7 w-7 items-center justify-center rounded-full border text-sm ${
                     i <= step
                       ? "bg-[#1e3a8a] text-white border-[#1e3a8a]"
                       : "bg-white text-zinc-600 border-zinc-300"
                   }`}
                 >
                   {i + 1}
                 </span>
                 <span className="text-sm">{s}</span>
                 {i < steps.length - 1 && (
                   <span className="mx-2 h-px w-6 bg-zinc-300" />
                 )}
               </li>
             ))}
           </ol>
 
           <div className="mt-6 rounded-lg border border-zinc-200 bg-white p-6">
             {step === 0 && (
               <div className="grid gap-4">
                 <div className="grid gap-1.5">
                   <label className="text-sm font-medium">Nama Lengkap</label>
                   <input className="rounded-md border border-zinc-300 px-3 py-2 focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]" />
                 </div>
                 <div className="grid gap-1.5">
                   <label className="text-sm font-medium">NIK (disamarkan)</label>
                   <input className="rounded-md border border-zinc-300 px-3 py-2" placeholder="************1234" />
                 </div>
                 <div className="grid gap-1.5">
                   <label className="text-sm font-medium">Alamat</label>
                   <textarea rows={3} className="rounded-md border border-zinc-300 px-3 py-2" />
                 </div>
               </div>
             )}
             {step === 1 && (
               <div className="grid gap-4">
                 <div className="grid gap-1.5">
                   <label className="text-sm font-medium">Upload KTP</label>
                   <input type="file" className="rounded-md border border-zinc-300 px-3 py-2" />
                 </div>
                 <div className="grid gap-1.5">
                   <label className="text-sm font-medium">Surat Keterangan</label>
                   <input type="file" className="rounded-md border border-zinc-300 px-3 py-2" />
                 </div>
                 <p className="text-xs text-zinc-500">Gunakan format PDF/JPG. Maks 2MB per berkas.</p>
               </div>
             )}
             {step === 2 && (
               <div className="text-sm text-zinc-700">
                 <p>Periksa kembali data Anda sebelum mengirim.</p>
                 <ul className="mt-3 list-disc pl-5 space-y-1">
                   <li>Data Pemohon terisi</li>
                   <li>Berkas pendukung terunggah</li>
                   <li>Setujui pernyataan kebenaran data</li>
                 </ul>
                 <div className="mt-4">
                   <label className="inline-flex items-center gap-2">
                     <input type="checkbox" /> <span>Saya menyatakan data yang saya kirim adalah benar.</span>
                   </label>
                 </div>
               </div>
             )}
 
             <div className="mt-6 flex items-center justify-between">
               <button
                 onClick={() => setStep((s) => Math.max(0, s - 1))}
                 disabled={step === 0}
                 className="rounded-md border border-zinc-300 px-4 py-2 text-sm hover:bg-zinc-50 disabled:opacity-50"
               >
                 Kembali
               </button>
               <div className="flex gap-2">
                 {step < steps.length - 1 ? (
                   <button
                     onClick={() => setStep((s) => Math.min(steps.length - 1, s + 1))}
                     className="rounded-md bg-[#1e3a8a] px-4 py-2 text-white hover:bg-[#162b68]"
                   >
                     Lanjut
                   </button>
                 ) : (
                   <button className="rounded-md bg-[#16a34a] px-4 py-2 text-white hover:bg-[#12823b]">
                     Kirim
                   </button>
                 )}
               </div>
             </div>
           </div>
         </div>
       </main>
       <Footer />
     </div>
   );
 }
