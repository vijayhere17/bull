import { useEffect, useState } from "react";
import {
  ArrowDownRight,
  ArrowUpRight,
  Coins,
  Landmark,
  TrendingUp,
  Wallet,
} from "lucide-react";

import { PageHeader, Panel, DataTable } from "@/components/ui/page-parts";
import { Badge } from "@/components/ui/badge";
import api from "@/lib/api";

function formatINR(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(value || 0);
}

function formatNum(value: number) {
  return Number(value || 0).toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 3,
  });
}

function MetricCard({ label, value, delta, icon: Icon, tone }: any) {
  return (
    <div className="group relative overflow-hidden rounded-3xl border border-border/60 bg-card p-6 shadow-soft transition-all hover:shadow-elevated">
      <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-20 blur-2xl gradient-primary" />

      <div className="relative flex items-start justify-between">

        <div>

          <div className="text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
            {label}
          </div>

          <div className="mt-2 text-3xl font-extrabold tracking-tight text-foreground">
            {value}
          </div>

          <div
            className={`mt-3 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${
              delta >= 0
                ? "bg-success/10 text-success"
                : "bg-destructive/10 text-destructive"
            }`}
          >
            {delta >= 0 ? (
              <ArrowUpRight className="h-3 w-3" />
            ) : (
              <ArrowDownRight className="h-3 w-3" />
            )}

            {Math.abs(delta)}% this week

          </div>

        </div>

        <div
          className={`flex h-12 w-12 items-center justify-center rounded-2xl ${tone}`}
        >
          <Icon className="h-5 w-5" />
        </div>

      </div>

    </div>
  );
}

export default function Dashboard() {

 const [dashboard, setDashboard] = useState<any>({
  gold: 0,
  silver: 0,
  cash: 0,
  bank_total: 0,
});

  const [transactions, setTransactions] = useState<any[]>([]);

 
  useEffect(() => {

    fetchDashboard();

  }, []);

  const fetchDashboard = async () => {

    try {

      const res = await api.get("/dashboard");

      const data = res.data;

      setDashboard(data.stats || {});

setTransactions(data.recent_transactions || []);

    } catch (error) {

      console.log(error);

    }

  };

  return (

    <div className="space-y-6">

      <PageHeader
        title="Welcome back, Admin"
        subtitle="Here's a snapshot of your bullion operations today."
      />

      {/* CARDS */}

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">

        <MetricCard
          label="Gold Balance"
          value={`${formatNum(dashboard.gold)} g`}
          delta={3.2}
          icon={Coins}
          tone="bg-warning/15 text-warning"
        />

        <MetricCard
          label="Silver Balance"
          value={`${formatNum(dashboard.silver)} g`}
          delta={1.4}
          icon={TrendingUp}
          tone="bg-accent text-accent-foreground"
        />

        <MetricCard
          label="Cash on Hand"
         value={formatINR(dashboard.cash)}
          delta={-0.8}
          icon={Wallet}
          tone="bg-success/15 text-success"
        />

        <MetricCard
          label="Bank Total"
          value={formatINR(dashboard.bank_total)}
          delta={5.6}
          icon={Landmark}
          tone="bg-primary/15 text-primary"
        />

      </div>

      {/* TABLES */}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">

        {/* TRANSACTIONS */}

        <Panel className="xl:col-span-2">

          <div className="mb-4 flex items-center justify-between">

            <div>

              <h2 className="text-lg font-bold">
                Recent Transactions
              </h2>

              <p className="text-xs text-muted-foreground">
                Latest movements across receipts and payments
              </p>

            </div>

          </div>

          <DataTable
            getKey={(r) => r.id}
            rows={transactions}
            columns={[
              {
                key: "ref_no",
label: "Ref",
              },

              {
                key: "date",
                label: "Date",
                render: (r) =>
                  String(r.date).split("T")[0],
              },

              {
  key: "party_name",
  label: "Party",
},
              {
                key: "type",
                label: "Type",
                render: (r) => (
                  <Badge
                    variant="secondary"
                    className={
                      r.type === "receipt"
                        ? "bg-success/15 text-success"
                        : "bg-destructive/15 text-destructive"
                    }
                  >
                    {r.type}
                  </Badge>
                ),
              },

              {
                key: "mode",
                label: "Mode",
              },

              {
                key: "amount",
                label: "Amount",
                align: "right",
                render: (r) =>
                  formatINR(r.amount),
              },
            ]}
          />

        </Panel>

       

      </div>

    </div>

  );

}