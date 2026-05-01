import { Button } from "@/components/ui/button";

export default function Navbar() {
  return (
    <header className="fixed top-0 w-full py-4 bg-white/90 backdrop-blur-md z-[100] border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-8 flex justify-between items-center">
        <div className="text-2xl font-extrabold tracking-tight text-slate-800">
          Campus<span className="text-campus-blue">Lint</span>
        </div>
        <nav className="hidden md:flex gap-8">
          <a href="#features" className="text-sm font-semibold text-slate-600 hover:text-campus-blue transition-colors">Features</a>
          <a href="#roles" className="text-sm font-semibold text-slate-600 hover:text-campus-blue transition-colors">Roles</a>
          <a href="#security" className="text-sm font-semibold text-slate-600 hover:text-campus-blue transition-colors">Security</a>
          <a href="#contact" className="text-sm font-semibold text-slate-600 hover:text-campus-blue transition-colors">Contact</a>
        </nav>
        <Button variant="outline" className="border-campus-blue text-campus-blue hover:bg-campus-blue/10 rounded-full px-6 font-semibold">
          Login
        </Button>
      </div>
    </header>
  );
}
