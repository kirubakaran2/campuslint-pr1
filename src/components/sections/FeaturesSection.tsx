import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { XCircle, AlertCircle, CheckCircle2, Fingerprint, BarChart3, Bell, Smartphone, Blocks, Zap, ShieldCheck } from "lucide-react";

export default function FeaturesSection() {
  return (
    <>
      {/* 2. Problem -> Solution */}
      <section className="py-32 bg-slate-50 border-t border-slate-200 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-slate-100 to-transparent opacity-50 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col lg:flex-row gap-16 items-center">
            {/* Context/Pain */}
            <div className="flex-1 space-y-6">
              <Badge variant="outline" className="text-alert-red border-alert-red/20 bg-alert-red/5 px-4 py-1 text-sm rounded-full">The Problem</Badge>
              <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
                Traditional attendance is breaking your institution.
              </h2>
              <p className="text-xl text-slate-500 leading-relaxed">
                Manual roll calls steal up to 15 hours of teaching time every month. Spreadsheets cause data silos, and proxy attendance compromises your campus security.
              </p>
              <ul className="space-y-4 mt-8">
                <li className="flex items-center gap-4 text-slate-700 font-medium text-lg">
                  <div className="p-2 bg-white rounded-full shadow-sm"><AlertCircle className="w-5 h-5 text-alert-red" /></div>
                  Error-prone manual data entry
                </li>
                <li className="flex items-center gap-4 text-slate-700 font-medium text-lg">
                  <div className="p-2 bg-white rounded-full shadow-sm"><AlertCircle className="w-5 h-5 text-alert-red" /></div>
                  Delayed communication with concerned parents
                </li>
                <li className="flex items-center gap-4 text-slate-700 font-medium text-lg">
                  <div className="p-2 bg-white rounded-full shadow-sm"><AlertCircle className="w-5 h-5 text-alert-red" /></div>
                  Zero visibility for administrators
                </li>
              </ul>
            </div>
            
            {/* Solution */}
            <div className="flex-1 relative w-full">
              <div className="absolute inset-0 bg-campus-blue/5 rounded-3xl transform translate-x-4 translate-y-4 -z-10"></div>
              <Card className="border-campus-blue/20 shadow-2xl relative overflow-hidden rounded-3xl bg-white p-6 md:p-8">
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-campus-blue to-deep-blue"></div>
                <CardHeader className="pb-4">
                  <Badge className="w-fit mb-4 bg-campus-blue/10 text-campus-blue hover:bg-campus-blue/20 border-0">The Solution</Badge>
                  <CardTitle className="text-3xl font-bold flex items-center gap-3 text-slate-900">
                    The CampusLint Way
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-lg text-slate-600 leading-relaxed font-medium mb-8">
                    We replace the chaos with a seamless, invisible layer of intelligence. Stop managing spreadsheets and start managing success.
                  </p>
                  <div className="space-y-5">
                    <div className="flex gap-4">
                      <CheckCircle2 className="w-8 h-8 text-campus-blue shrink-0" />
                      <div>
                        <h4 className="font-bold text-slate-900 text-lg">Zero-Touch Check-ins</h4>
                        <p className="text-slate-500">Students walk in, biometrics and RFID handle the rest instantly.</p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <CheckCircle2 className="w-8 h-8 text-campus-blue shrink-0" />
                      <div>
                        <h4 className="font-bold text-slate-900 text-lg">Automated Triggers</h4>
                        <p className="text-slate-500">Parents are notified the second a student misses a threshold.</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Key Features */}
      <section id="features" className="py-32 bg-white relative">
        <div className="max-w-7xl mx-auto px-8 relative z-10">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6 tracking-tight">Everything you need to run <br/> a world-class campus</h2>
            <p className="text-xl text-slate-500 font-medium max-w-2xl mx-auto">CampusLint isn't just a tool; it's a complete ecosystem designed to give hours back to your staff every single day.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="hover:border-campus-blue/40 hover:shadow-xl transition-all duration-300 rounded-3xl bg-slate-50/50 border-slate-200 group">
              <CardHeader>
                <div className="mb-6 bg-white shadow-sm border border-slate-100 text-campus-blue w-16 h-16 flex items-center justify-center rounded-2xl group-hover:scale-110 group-hover:bg-campus-blue group-hover:text-white transition-all">
                  <Fingerprint className="w-8 h-8" />
                </div>
                <CardTitle className="text-xl font-bold text-slate-900">Foolproof Security</CardTitle>
                <CardDescription className="text-base">End proxy attendance forever.</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-slate-600 font-medium">
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-campus-blue"></div> Face & Fingerprint Scans</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-campus-blue"></div> Encrypted RFID Cards</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-campus-blue"></div> GPS Geo-fencing</li>
                </ul>
              </CardContent>
            </Card>
            
            <Card className="hover:border-campus-blue/40 hover:shadow-xl transition-all duration-300 rounded-3xl bg-slate-50/50 border-slate-200 group">
              <CardHeader>
                <div className="mb-6 bg-white shadow-sm border border-slate-100 text-campus-blue w-16 h-16 flex items-center justify-center rounded-2xl group-hover:scale-110 group-hover:bg-campus-blue group-hover:text-white transition-all">
                  <BarChart3 className="w-8 h-8" />
                </div>
                <CardTitle className="text-xl font-bold text-slate-900">Instant Analytics</CardTitle>
                <CardDescription className="text-base">Data that drives decisions.</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-slate-600 font-medium">
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-campus-blue"></div> Live Admin Dashboards</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-campus-blue"></div> 1-Click PDF/CSV Exports</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-campus-blue"></div> Term-wise Trend Insights</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:border-campus-blue/40 hover:shadow-xl transition-all duration-300 rounded-3xl bg-slate-50/50 border-slate-200 group">
              <CardHeader>
                <div className="mb-6 bg-white shadow-sm border border-slate-100 text-campus-blue w-16 h-16 flex items-center justify-center rounded-2xl group-hover:scale-110 group-hover:bg-campus-blue group-hover:text-white transition-all">
                  <Bell className="w-8 h-8" />
                </div>
                <CardTitle className="text-xl font-bold text-slate-900">Smart Alerts</CardTitle>
                <CardDescription className="text-base">Proactive communication.</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-slate-600 font-medium">
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-campus-blue"></div> Low-attendance SMS</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-campus-blue"></div> Auto-Email to Parents</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-campus-blue"></div> Push Notification Triggers</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="hover:border-campus-blue/40 hover:shadow-xl transition-all duration-300 rounded-3xl bg-slate-50/50 border-slate-200 group">
              <CardHeader>
                <div className="mb-6 bg-white shadow-sm border border-slate-100 text-campus-blue w-16 h-16 flex items-center justify-center rounded-2xl group-hover:scale-110 group-hover:bg-campus-blue group-hover:text-white transition-all">
                  <Smartphone className="w-8 h-8" />
                </div>
                <CardTitle className="text-xl font-bold text-slate-900">Mobile Native</CardTitle>
                <CardDescription className="text-base">Your campus in your pocket.</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-slate-600 font-medium">
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-campus-blue"></div> Dedicated Parent App</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-campus-blue"></div> Teacher Override Mode</li>
                  <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-campus-blue"></div> Beautiful UI/UX</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* 4. Why CampusLint? */}
      <section className="py-24 bg-slate-900 text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:32px_32px]"></div>
        <div className="max-w-5xl mx-auto px-8 relative z-10">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-8 tracking-tight">
            Stop tracking. Start operating.
          </h2>
          <p className="text-xl text-slate-400 max-w-3xl mx-auto mb-20 leading-relaxed">
            CampusLint goes beyond just marking students present or absent. It acts as the digital nervous system for your entire institution.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="flex flex-col items-center bg-white/5 p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors">
              <div className="mb-6 p-4 bg-campus-blue rounded-2xl inline-block shadow-[0_0_30px_rgba(31,79,178,0.5)]">
                <Blocks className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl font-bold mb-3 text-white">Unified Platform</h4>
              <p className="text-slate-400 text-base leading-relaxed">No more juggling between five different softwares. Everything lives on one beautiful dashboard.</p>
            </div>
            <div className="flex flex-col items-center bg-white/5 p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors">
              <div className="mb-6 p-4 bg-accent-yellow rounded-2xl inline-block shadow-[0_0_30px_rgba(244,180,0,0.4)]">
                <Zap className="w-8 h-8 text-slate-900" />
              </div>
              <h4 className="text-xl font-bold mb-3 text-white">Lightning Fast</h4>
              <p className="text-slate-400 text-base leading-relaxed">Hardware and cloud components are optimized to process 10,000+ scans in under a minute.</p>
            </div>
            <div className="flex flex-col items-center bg-white/5 p-8 rounded-3xl border border-white/10 hover:bg-white/10 transition-colors">
              <div className="mb-6 p-4 bg-alert-red rounded-2xl inline-block shadow-[0_0_30px_rgba(229,57,53,0.4)]">
                <ShieldCheck className="w-8 h-8 text-white" />
              </div>
              <h4 className="text-xl font-bold mb-3 text-white">Bank-level Security</h4>
              <p className="text-slate-400 text-base leading-relaxed">Student data is encrypted at rest and in transit. Fully compliant with modern data protection laws.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
