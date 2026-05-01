import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { UserCog, BookOpen, GraduationCap, Users } from "lucide-react";

export default function RolesSection() {
  return (
    <section id="roles" className="py-24 bg-slate-50">
      <div className="max-w-4xl mx-auto px-8 text-center">
        <h2 className="text-4xl font-extrabold text-slate-900 mb-12 tracking-tight">Built for Everyone</h2>
        <Tabs defaultValue="admin" className="w-full">
          <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto rounded-full bg-slate-200/60 p-2 gap-2 shadow-inner">
            <TabsTrigger value="admin" className="rounded-full data-[state=active]:bg-white data-[state=active]:text-campus-blue data-[state=active]:shadow-sm py-3 text-sm md:text-base font-bold flex gap-2"><UserCog className="w-4 h-4" /> Admin</TabsTrigger>
            <TabsTrigger value="teacher" className="rounded-full data-[state=active]:bg-white data-[state=active]:text-campus-blue data-[state=active]:shadow-sm py-3 text-sm md:text-base font-bold flex gap-2"><BookOpen className="w-4 h-4" /> Teacher</TabsTrigger>
            <TabsTrigger value="student" className="rounded-full data-[state=active]:bg-white data-[state=active]:text-campus-blue data-[state=active]:shadow-sm py-3 text-sm md:text-base font-bold flex gap-2"><GraduationCap className="w-4 h-4" /> Student</TabsTrigger>
            <TabsTrigger value="parent" className="rounded-full data-[state=active]:bg-white data-[state=active]:text-campus-blue data-[state=active]:shadow-sm py-3 text-sm md:text-base font-bold flex gap-2"><Users className="w-4 h-4" /> Parent</TabsTrigger>
          </TabsList>
          
          <div className="mt-8 text-left">
            <TabsContent value="admin">
              <Card className="border-0 shadow-lg bg-white rounded-3xl p-4">
                <CardHeader>
                  <CardTitle className="text-2xl text-slate-800 font-bold">Administrator Dashboard</CardTitle>
                  <CardDescription className="text-lg font-medium text-slate-500">Full visibility across the entire institution.</CardDescription>
                </CardHeader>
                <CardContent className="text-slate-600 leading-relaxed text-lg">
                  Manage hardware devices, oversee campus-wide statistics, set up automated warning triggers, and export compliance reports instantly.
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="teacher">
              <Card className="border-0 shadow-lg bg-white rounded-3xl p-4">
                <CardHeader>
                  <CardTitle className="text-2xl text-slate-800 font-bold">Teacher View</CardTitle>
                  <CardDescription className="text-lg font-medium text-slate-500">Effortless classroom management.</CardDescription>
                </CardHeader>
                <CardContent className="text-slate-600 leading-relaxed text-lg">
                  Verify biometric or RFID check-ins in real-time, override statuses manually, and generate instant class-wise reports without the paperwork.
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="student">
              <Card className="border-0 shadow-lg bg-white rounded-3xl p-4">
                <CardHeader>
                  <CardTitle className="text-2xl text-slate-800 font-bold">Student Portal</CardTitle>
                  <CardDescription className="text-lg font-medium text-slate-500">Stay on top of your attendance.</CardDescription>
                </CardHeader>
                <CardContent className="text-slate-600 leading-relaxed text-lg">
                  Track your daily check-ins, view your overall attendance percentage, and receive alerts if you drop below the required threshold.
                </CardContent>
              </Card>
            </TabsContent>
            <TabsContent value="parent">
              <Card className="border-0 shadow-lg bg-white rounded-3xl p-4">
                <CardHeader>
                  <CardTitle className="text-2xl text-slate-800 font-bold">Parent App</CardTitle>
                  <CardDescription className="text-lg font-medium text-slate-500">Peace of mind, delivered daily.</CardDescription>
                </CardHeader>
                <CardContent className="text-slate-600 leading-relaxed text-lg">
                  Get instant push notifications when your child enters the campus. Review historical attendance records and directly receive critical updates.
                </CardContent>
              </Card>
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </section>
  );
}
