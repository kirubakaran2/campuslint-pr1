import { Badge } from "@/components/ui/badge";
import { Lock, Shield, Key, Check, Bot, TrendingUp, Link, Sparkles } from "lucide-react";

export default function TechSpecsSection() {
  return (
    <>
      {/* 6. Hardware + Tech Integration */}
      <section className="py-24 bg-white border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-8 text-center">
          <h2 className="text-4xl font-extrabold text-slate-900 mb-12 tracking-tight">Seamless Hardware Integration</h2>
          <div className="flex flex-col md:flex-row items-center justify-center gap-4 md:gap-8 font-mono text-sm md:text-lg text-deep-blue font-bold bg-campus-blue/5 p-6 md:p-12 rounded-3xl">
            <Badge variant="outline" className="bg-white px-6 py-4 rounded-xl shadow-sm border-campus-blue/20 text-base md:text-lg">Devices (ZKTeco, RFID)</Badge>
            <span className="text-campus-blue/50">→</span>
            <Badge variant="outline" className="bg-white px-6 py-4 rounded-xl shadow-sm border-campus-blue/20 text-base md:text-lg">AWS / Azure Cloud</Badge>
            <span className="text-campus-blue/50">→</span>
            <Badge variant="outline" className="bg-white px-6 py-4 rounded-xl shadow-sm border-campus-blue/20 text-base md:text-lg">Live Dashboard</Badge>
            <span className="text-campus-blue/50">→</span>
            <Badge variant="outline" className="bg-white px-6 py-4 rounded-xl shadow-sm border-campus-blue/20 text-base md:text-lg">Automated Alerts</Badge>
          </div>
        </div>
      </section>

      {/* 7. Scalability & Performance */}
      <section className="py-16 bg-campus-blue text-white">
        <div className="max-w-7xl mx-auto px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl mb-3 font-black text-accent-yellow">&lt; 1s</div>
              <p className="text-blue-100 font-semibold tracking-wide uppercase text-sm">Attendance Marking</p>
            </div>
            <div>
              <div className="text-4xl mb-3 font-black text-accent-yellow">5000+</div>
              <p className="text-blue-100 font-semibold tracking-wide uppercase text-sm">Active Students</p>
            </div>
            <div>
              <div className="text-4xl mb-3 font-black text-accent-yellow">Auto</div>
              <p className="text-blue-100 font-semibold tracking-wide uppercase text-sm">Scaling Cloud</p>
            </div>
            <div>
              <div className="text-4xl mb-3 font-black text-accent-yellow">24/7</div>
              <p className="text-blue-100 font-semibold tracking-wide uppercase text-sm">Automated Backups</p>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Security Section */}
      <section id="security" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-8 text-center">
          <h2 className="text-4xl font-extrabold text-slate-900 mb-4 tracking-tight">Enterprise-Grade Security</h2>
          <p className="text-lg text-slate-500 mb-12 max-w-2xl mx-auto font-medium">Built with the same security standards as enterprise SaaS platforms.</p>
          <div className="flex flex-wrap justify-center gap-6">
            <Badge variant="secondary" className="px-6 py-3 rounded-full border border-slate-200 text-sm font-semibold text-slate-700 bg-slate-50 flex gap-3 shadow-sm">
              <Lock className="w-5 h-5 text-campus-blue" /> TLS 1.3
            </Badge>
            <Badge variant="secondary" className="px-6 py-3 rounded-full border border-slate-200 text-sm font-semibold text-slate-700 bg-slate-50 flex gap-3 shadow-sm">
              <Shield className="w-5 h-5 text-campus-blue" /> AES-256
            </Badge>
            <Badge variant="secondary" className="px-6 py-3 rounded-full border border-slate-200 text-sm font-semibold text-slate-700 bg-slate-50 flex gap-3 shadow-sm">
              <Key className="w-5 h-5 text-campus-blue" /> RBAC
            </Badge>
            <Badge variant="secondary" className="px-6 py-3 rounded-full border border-slate-200 text-sm font-semibold text-slate-700 bg-slate-50 flex gap-3 shadow-sm">
              <Check className="w-5 h-5 text-campus-blue" /> OWASP Compliant
            </Badge>
          </div>
        </div>
      </section>

      {/* 9. Future Vision */}
      <section className="py-24 bg-slate-50 border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-8">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1">
              <h2 className="text-4xl font-extrabold text-slate-900 mb-6 tracking-tight">Future Vision: The AI Advantage</h2>
              <p className="text-lg text-slate-600 mb-8 leading-relaxed font-medium">
                We&apos;re not stopping at attendance. CampusLint is evolving to predict and prevent issues before they happen.
              </p>
              <ul className="space-y-5">
                <li className="flex items-center gap-4 text-slate-700 font-semibold text-lg">
                  <div className="p-2 bg-campus-blue/10 rounded-lg"><Bot className="w-6 h-6 text-campus-blue" /></div> AI absentee prediction
                </li>
                <li className="flex items-center gap-4 text-slate-700 font-semibold text-lg">
                  <div className="p-2 bg-campus-blue/10 rounded-lg"><TrendingUp className="w-6 h-6 text-campus-blue" /></div> Early risk alerts for students
                </li>
                <li className="flex items-center gap-4 text-slate-700 font-semibold text-lg">
                  <div className="p-2 bg-campus-blue/10 rounded-lg"><Link className="w-6 h-6 text-campus-blue" /></div> Seamless LMS integration
                </li>
              </ul>
            </div>
            <div className="flex-1 w-full bg-white rounded-3xl p-8 border border-slate-200 shadow-xl relative h-72 flex items-center justify-center overflow-hidden">
                <div className="absolute top-0 right-0 w-48 h-48 bg-campus-blue/10 rounded-full blur-3xl"></div>
                <div className="text-campus-blue font-bold text-2xl animate-pulse flex flex-col items-center gap-4">
                  <Sparkles className="w-12 h-12" />
                  Coming 2027
                </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
