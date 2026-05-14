import { Outlet } from "react-router-dom";
import { Bell, HelpCircle, Search, Settings, Sun, Moon, LogOut } from "lucide-react";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "./AppSidebar";
import { useTheme } from "./ThemeProvider";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatINR, formatNum } from "@/data/mock";
import { useEffect, useState } from "react";
import api from "@/lib/api";

function StatPill({ label, value, tone = "primary" }: { label: string; value: string; tone?: "primary" | "amber" | "emerald" | "violet" }) {
  const tones: Record<string, string> = {
    primary: "from-primary/10 to-primary/5 text-primary",
    amber: "from-warning/15 to-warning/5 text-warning",
    emerald: "from-success/15 to-success/5 text-success",
    violet: "from-accent-foreground/10 to-accent-foreground/5 text-accent-foreground",
  };
  return (
    <div className={`flex items-center gap-3 rounded-2xl border border-border/60 bg-gradient-to-br ${tones[tone]} px-4 py-2`}>
      <div className="text-[10px] font-bold uppercase tracking-widest opacity-80">{label}</div>
      <div className="text-sm font-bold tabular-nums text-foreground">{value}</div>
    </div>
  );
}

export default function AppLayout() {
  const { theme, toggle } = useTheme();
  const [stats, setStats] = useState<any>({
  gold: 0,
  silver: 0,
  cash: 0,
  bank_total: 0,
});

useEffect(() => {
  fetchStats();
}, []);

const fetchStats = async () => {

  try {

    const response = await api.get("/dashboard");

    setStats(response.data.stats || {});

  } catch (error) {

    console.log(error);

  }
};
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full bg-background">
        <AppSidebar />
        <div className="flex flex-1 flex-col">
          <header className="sticky top-0 z-30 flex h-20 items-center gap-3 border-b border-border/60 bg-background/80 px-4 backdrop-blur-xl md:px-6">
            <SidebarTrigger className="rounded-xl" />
            <div className="hidden flex-1 items-center gap-2 lg:flex">
              <StatPill label="Gold" value={`${formatNum(stats.gold)} g`} tone="amber" />
              <StatPill label="Silver" value={`${formatNum(stats.silver)} g`} tone="violet" />
              <StatPill label="Cash" value={formatINR(stats.cash)} tone="emerald" />
              <StatPill label="Bank Total" value={formatINR(stats.bank_total)} tone="primary" />
            </div>
            <div className="flex flex-1 items-center justify-end gap-2 lg:flex-initial">
              <div className="relative hidden md:block">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <Input placeholder="Search…" className="h-10 w-56 rounded-xl border-border/60 bg-secondary/50 pl-9" />
              </div>
              <Button size="icon" variant="ghost" onClick={toggle} className="rounded-xl" aria-label="Toggle theme">
                {theme === "light" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
              </Button>
              <Button size="icon" variant="ghost" className="rounded-xl"><Bell className="h-4 w-4" /></Button>
              <Button size="icon" variant="ghost" className="rounded-xl"><HelpCircle className="h-4 w-4" /></Button>
              <Button size="icon" variant="ghost" className="rounded-xl"><Settings className="h-4 w-4" /></Button>
              <div className="ml-1 flex items-center gap-2 rounded-2xl border border-border/60 bg-card py-1 pl-1 pr-3">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl gradient-primary text-xs font-bold text-primary-foreground">A</div>
                <div className="hidden text-left leading-tight md:block">
                  <div className="text-sm font-semibold">Admin</div>
                  <div className="text-[10px] text-muted-foreground">Owner</div>
                </div>
                <LogOut className="ml-1 hidden h-3.5 w-3.5 text-muted-foreground md:block" />
              </div>
            </div>
          </header>
          <main className="flex-1 p-4 md:p-8">
            <Outlet />
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
