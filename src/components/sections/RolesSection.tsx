"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  UserCog, BookOpen, GraduationCap, Users,
  BarChart3, AlertTriangle, Download,
  CheckCircle2, FileText, Zap,
  TrendingUp, Bell, Eye,
  Smartphone, History, ShieldCheck,
} from "lucide-react";

const ROLES = [
  {
    value: "admin",
    icon: UserCog,
    label: "Admin",
    title: "Administrator Dashboard",
    subtitle: "Full visibility across the entire institution.",
    description:
      "Manage hardware devices, oversee campus-wide statistics, set up automated warning triggers, and export compliance reports instantly.",
    accent: "from-blue-500 to-indigo-500",
    lightBg: "bg-blue-50",
    iconColor: "text-blue-600",
    badgeBg: "bg-blue-100 text-blue-700",
    features: [
      { icon: BarChart3, text: "Campus-wide real-time analytics" },
      { icon: AlertTriangle, text: "Automated threshold alerts" },
      { icon: Download, text: "One-click compliance export" },
    ],
  },
  {
    value: "teacher",
    icon: BookOpen,
    label: "Teacher",
    title: "Teacher View",
    subtitle: "Effortless classroom management.",
    description:
      "Verify biometric or RFID check-ins in real-time, override statuses manually, and generate instant class-wise reports without the paperwork.",
    accent: "from-emerald-500 to-teal-500",
    lightBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
    badgeBg: "bg-emerald-100 text-emerald-700",
    features: [
      { icon: CheckCircle2, text: "Live biometric & RFID verification" },
      { icon: Zap, text: "Manual override in one tap" },
      { icon: FileText, text: "Instant class-wise PDF reports" },
    ],
  },
  {
    value: "student",
    icon: GraduationCap,
    label: "Student",
    title: "Student Portal",
    subtitle: "Stay on top of your attendance.",
    description:
      "Track your daily check-ins, view your overall attendance percentage, and receive alerts if you drop below the required threshold.",
    accent: "from-violet-500 to-purple-500",
    lightBg: "bg-violet-50",
    iconColor: "text-violet-600",
    badgeBg: "bg-violet-100 text-violet-700",
    features: [
      { icon: TrendingUp, text: "Live attendance percentage tracker" },
      { icon: Bell, text: "Drop-below-threshold alerts" },
      { icon: Eye, text: "Full daily check-in history" },
    ],
  },
  {
    value: "parent",
    icon: Users,
    label: "Parent",
    title: "Parent App",
    subtitle: "Peace of mind, delivered daily.",
    description:
      "Get instant push notifications when your child enters the campus. Review historical attendance records and directly receive critical updates.",
    accent: "from-orange-500 to-amber-500",
    lightBg: "bg-orange-50",
    iconColor: "text-orange-600",
    badgeBg: "bg-orange-100 text-orange-700",
    features: [
      { icon: Smartphone, text: "Instant campus entry push alerts" },
      { icon: History, text: "Full attendance history access" },
      { icon: ShieldCheck, text: "Critical update notifications" },
    ],
  },
];

export default function RolesSection() {
  return (
    <section id="roles" className="py-28 bg-gradient-to-b from-white to-slate-50 relative overflow-hidden">

      {/* Subtle background texture */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,#3b82f610,transparent_60%),radial-gradient(circle_at_70%_80%,#6366f110,transparent_60%)] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-6 md:px-10 relative z-10">

        {/* Section header */}
        <div className="text-center mb-14">
          <span className="inline-block text-xs font-bold tracking-[0.2em] uppercase text-blue-500 bg-blue-50 border border-blue-100 px-4 py-1.5 rounded-full mb-4">
            Role-Based Access
          </span>
          <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Built for <span className="bg-gradient-to-r from-blue-600 to-indigo-500 bg-clip-text text-transparent">Everyone</span>
          </h2>
          <p className="mt-4 text-slate-500 text-lg max-w-xl mx-auto font-medium">
            One platform, four powerful views — each tailored to how that role actually works.
          </p>
        </div>

        <Tabs defaultValue="admin" className="w-full">

          {/* Tab switcher */}
          <TabsList className="grid w-full grid-cols-4 h-auto rounded-2xl bg-slate-100/80 p-1.5 gap-1 border border-slate-200/60 shadow-inner">
            {ROLES.map(({ value, icon: Icon, label }) => (
              <TabsTrigger
                key={value}
                value={value}
                className="rounded-xl data-[state=active]:bg-white data-[state=active]:text-slate-900 data-[state=active]:shadow-md py-3 text-sm font-semibold flex items-center justify-center gap-2 text-slate-500 transition-all duration-200"
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="hidden sm:inline">{label}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {/* Tab content */}
          <div className="mt-6">
            {ROLES.map(({ value, icon: Icon, title, subtitle, description, accent, lightBg, iconColor, badgeBg, features }) => (
              <TabsContent key={value} value={value}>
                <div className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden">

                  {/* Top gradient bar */}
                  <div className={`h-1.5 w-full bg-gradient-to-r ${accent}`} />

                  <div className="p-8 md:p-10 grid md:grid-cols-2 gap-10 items-start">

                    {/* Left — copy */}
                    <div>
                      {/* Icon badge */}
                      <div className={`inline-flex items-center justify-center w-14 h-14 rounded-2xl ${lightBg} mb-5`}>
                        <Icon className={`w-7 h-7 ${iconColor}`} strokeWidth={1.8} />
                      </div>

                      <h3 className="text-2xl md:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
                        {title}
                      </h3>
                      <p className="text-base font-semibold text-slate-400 mb-4">{subtitle}</p>
                      <p className="text-slate-600 leading-relaxed text-base">{description}</p>
                    </div>

                    {/* Right — feature list */}
                    <div className="flex flex-col gap-3">
                      <p className={`text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full w-fit ${badgeBg}`}>
                        Key Features
                      </p>
                      {features.map(({ icon: FIcon, text }) => (
                        <div
                          key={text}
                          className="flex items-center gap-3.5 bg-slate-50 hover:bg-slate-100 border border-slate-100 hover:border-slate-200 rounded-2xl px-5 py-4 transition-all duration-150 group"
                        >
                          <div className={`w-9 h-9 rounded-xl ${lightBg} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform duration-150`}>
                            <FIcon className={`w-4.5 h-4.5 ${iconColor}`} strokeWidth={2} />
                          </div>
                          <span className="text-slate-700 font-medium text-sm">{text}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </TabsContent>
            ))}
          </div>
        </Tabs>
      </div>
    </section>
  );
}