import { Button } from "@/components/ui/button";

export default function CTAFooter() {
  return (
    <>
      {/* 12. Final CTA */}
      <section className="py-32 bg-deep-blue text-white text-center relative overflow-hidden">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-campus-blue rounded-full blur-3xl opacity-50"></div>
        <div className="max-w-4xl mx-auto px-8 relative z-10">
          <h2 className="text-5xl md:text-6xl font-extrabold mb-8 tracking-tight">Transform Your Campus Today</h2>
          <p className="text-xl text-blue-100 mb-12 font-medium">Join the revolution of smart, data-driven campus management.</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-white text-campus-blue hover:bg-slate-50 hover:shadow-xl rounded-full px-10 py-7 text-lg transition-transform hover:-translate-y-1 font-bold shadow-lg">
              Request Demo
            </Button>
            <Button size="lg" variant="outline" className="bg-transparent text-white border-white/30 hover:bg-white/10 hover:border-white rounded-full px-10 py-7 text-lg transition-all font-bold">
              Contact Sales
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-slate-900 text-center text-slate-400">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="text-xl font-bold text-white mb-2 tracking-tight">Campus<span className="text-campus-blue">Lint</span></h2>
          <p className="mb-6 text-sm font-medium">Clean. Smart. Reliable Campus Operations.</p>
          <p className="text-xs">&copy; 2026 CampusLint. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}
