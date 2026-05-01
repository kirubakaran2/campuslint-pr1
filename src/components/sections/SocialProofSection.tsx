import { Card, CardContent, CardTitle } from "@/components/ui/card";
import { School, Landmark, GraduationCap, Library } from "lucide-react";

export default function SocialProofSection() {
  return (
    <>
      {/* 10. Target Audience */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-8 text-center">
          <h2 className="text-3xl font-extrabold text-slate-900 mb-10 tracking-tight">Trusted By</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <Card className="py-8 bg-slate-50 border-slate-100 rounded-2xl hover:bg-white hover:shadow-md hover:border-campus-blue/30 transition-all cursor-pointer flex flex-col items-center justify-center gap-3">
              <School className="w-8 h-8 text-slate-400" />
              <CardTitle className="text-slate-700 text-lg">Schools</CardTitle>
            </Card>
            <Card className="py-8 bg-slate-50 border-slate-100 rounded-2xl hover:bg-white hover:shadow-md hover:border-campus-blue/30 transition-all cursor-pointer flex flex-col items-center justify-center gap-3">
              <Landmark className="w-8 h-8 text-slate-400" />
              <CardTitle className="text-slate-700 text-lg">Colleges</CardTitle>
            </Card>
            <Card className="py-8 bg-slate-50 border-slate-100 rounded-2xl hover:bg-white hover:shadow-md hover:border-campus-blue/30 transition-all cursor-pointer flex flex-col items-center justify-center gap-3">
              <GraduationCap className="w-8 h-8 text-slate-400" />
              <CardTitle className="text-slate-700 text-lg">Universities</CardTitle>
            </Card>
            <Card className="py-8 bg-slate-50 border-slate-100 rounded-2xl hover:bg-white hover:shadow-md hover:border-campus-blue/30 transition-all cursor-pointer flex flex-col items-center justify-center gap-3">
              <Library className="w-8 h-8 text-slate-400" />
              <CardTitle className="text-slate-700 text-lg">Libraries</CardTitle>
            </Card>
          </div>
        </div>
      </section>

      {/* 11. Social Proof */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-4xl mx-auto px-8 text-center">
          <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest mb-10">Trusted by 20+ Institutions</h2>
          <Card className="p-12 rounded-3xl shadow-xl border-slate-100 relative bg-white overflow-hidden text-left md:text-center">
            <div className="text-8xl text-campus-blue/5 absolute -top-4 left-4 font-serif leading-none">&quot;</div>
            <CardContent className="pt-6 relative z-10 px-0 md:px-8">
              <p className="text-2xl text-slate-700 italic font-medium leading-relaxed">
                "CampusLint completely transformed how we handle our morning rush. What used to take 20 minutes now happens instantly without a single manual entry."
              </p>
              <div className="mt-10 flex flex-col items-center">
                <div className="w-12 h-12 bg-slate-200 rounded-full mb-4 overflow-hidden"></div>
                <div className="font-bold text-slate-900 text-lg">Dr. Sarah Jenkins</div>
                <div className="text-slate-500 font-medium">Principal, Greenfield Academy</div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </>
  );
}
