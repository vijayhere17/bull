import { useEffect, useState, type ReactNode } from "react";
import { PageHeader, Panel, DataTable } from "@/components/ui/page-parts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Edit3, Trash2, Plus, Save } from "lucide-react";
import api from "@/lib/api";

const formatINR = (amount: number | string) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number(amount));
};

const formatNum = (num: number | string) => {
  return new Intl.NumberFormat("en-IN", {
    maximumFractionDigits: 3,
  }).format(Number(num));
};

export default function SodaEntry() {
  const [entries, setEntries] = useState<any[]>([]);

  const [parties, setParties] = useState<any[]>([]);

  const itemOptions = ["Gold", "Silver"];

  const [formData, setFormData] = useState({
    date: "",
    party_name: "",
    item_name: "",
    range_min: "",
    range_max: "",
    quantity: "",
    rate: "",
    mcx: "",
    mode: "cash",
    reference: "",
  });

  // FETCH ENTRIES
  const fetchEntries = async () => {
    try {
      const response = await api.get("/soda-entries");

      setEntries(response.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  // FETCH PARTIES
  const fetchParties = async () => {
    try {
      const response = await api.get("/parties");

      setParties(response.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchEntries();

    fetchParties();
  }, []);

  // HANDLE INPUT CHANGE
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // SAVE ENTRY
  const handleSubmit = async () => {
    try {
      await api.post("/soda-entries", formData);

      alert("Entry Saved Successfully");

      fetchEntries();

      setFormData({
        date: "",
        party_name: "",
        item_name: "",
        range_min: "",
        range_max: "",
        quantity: "",
        rate: "",
        mcx: "",
        mode: "cash",
        reference: "",
      });
    } catch (error) {
      console.log(error);

      alert("Something went wrong");
    }
  };

  const selectedParty = parties.find((p) => p.name === formData.party_name);
  const selectedPartyBalance = selectedParty
    ? `Amount : ${formatINR(selectedParty.cash_balance)} Cr, Gold : ${formatNum(selectedParty.gold_balance)} Cr, Silver : ${formatNum(selectedParty.silver_balance)} Cr`
    : "Amount : 0 Cr, Gold : 0 Cr, Silver : 0 Cr";

  const sodaColumns: {
    key: string;
    label: string;
    align?: "left" | "right" | "center";
    render?: (row: any) => ReactNode;
  }[] = [
    {
      key: "action",
      label: "Action",
      render: () => (
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border/70 bg-muted text-muted-foreground transition hover:border-primary hover:text-primary"
          >
            <Edit3 className="h-4 w-4" />
          </button>
          <button
            type="button"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border/70 bg-muted text-muted-foreground transition hover:border-destructive hover:text-destructive"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      ),
    },
    {
      key: "party_name",
      label: "Party",
    },
    {
      key: "date",
      label: "Date",
    },
    {
      key: "quantity",
      label: "Qty",
      align: "right",
    },
    {
      key: "mode",
      label: "Bill / Cash",
      render: (row: any) => (row.mode === "bill" ? "Bill" : "Cash"),
      align: "center",
    },
    {
      key: "rate",
      label: "Rate",
      align: "right",
      render: (r: any) => formatINR(r.rate),
    },
    {
      key: "mcx",
      label: "MCX",
    },
    {
      key: "reference",
      label: "Narration",
    },
  ];

  const [filterParty, setFilterParty] = useState("");
  const [filterFrom, setFilterFrom] = useState("");
  const [filterTo, setFilterTo] = useState("");

  const filteredEntries = entries.filter((entry) => {
    const matchesParty = filterParty ? entry.party_name === filterParty : true;
    const matchesFrom = filterFrom ? entry.date >= filterFrom : true;
    const matchesTo = filterTo ? entry.date <= filterTo : true;
    return matchesParty && matchesFrom && matchesTo;
  });

  const goldEntries = filteredEntries.filter((entry) =>
    entry.item_name?.toLowerCase().includes("gold"),
  );
  const silverEntries = filteredEntries.filter((entry) =>
    entry.item_name?.toLowerCase().includes("silver"),
  );

  const totalGoldQty = goldEntries.reduce(
    (sum, entry) => sum + Number(entry.quantity || 0),
    0,
  );
  const totalSilverQty = silverEntries.reduce(
    (sum, entry) => sum + Number(entry.quantity || 0),
    0,
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Soda Entry"
        subtitle="Record new soda transactions against parties and items."
      />

      <Panel>
        <div className="mb-6 grid grid-cols-1 gap-4 lg:grid-cols-[1.7fr_1.3fr]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-primary/90">
              Selected Party Balance :
            </p>
            <p className="mt-2 text-lg font-semibold text-primary">
              {selectedPartyBalance}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="Range min*">
              <Input
                type="number"
                name="range_min"
                value={formData.range_min}
                onChange={handleChange}
                placeholder="0"
                className="h-11 rounded-xl"
              />
            </Field>
            <Field label="Range max*">
              <Input
                type="number"
                name="range_max"
                value={formData.range_max}
                onChange={handleChange}
                placeholder="0"
                className="h-11 rounded-xl"
              />
            </Field>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1fr_1.5fr_1.2fr_0.9fr_0.7fr_0.7fr]">
          <Field label="Date*">
            <Input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="h-11 rounded-xl"
            />
          </Field>

          <Field label="Party*">
            <select
              name="party_name"
              value={formData.party_name}
              onChange={handleChange}
              className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm"
            >
              <option value="">--Select--</option>
              {parties.map((p) => (
                <option key={p.id} value={p.name}>
                  {p.name}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Item*">
            <select
              name="item_name"
              value={formData.item_name}
              onChange={handleChange}
              className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm"
            >
              <option value="">--Select--</option>
              {itemOptions.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </Field>

          <Field label="Rate*">
            <Input
              type="number"
              name="rate"
              value={formData.rate}
              onChange={handleChange}
              placeholder="0.00"
              className="h-11 rounded-xl"
            />
          </Field>

          <Field label="Qty*">
            <Input
              type="number"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              placeholder="0"
              className="h-11 rounded-xl"
            />
          </Field>

          <Field label="MCX">
            <Input
              name="mcx"
              value={formData.mcx}
              onChange={handleChange}
              placeholder="MCX"
              className="h-11 rounded-xl"
            />
          </Field>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-[1fr_2fr_auto]">
          <Field label="Mode">
            <select
              name="mode"
              value={formData.mode}
              onChange={handleChange}
              className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm"
            >
              <option value="cash">Cash</option>
              <option value="bill">Bill</option>
            </select>
          </Field>

          <Field label="Narration">
            <Input
              name="reference"
              value={formData.reference}
              onChange={handleChange}
              placeholder="Narration"
              className="h-11 rounded-xl"
            />
          </Field>

          <div className="flex items-end">
            <Button onClick={handleSubmit} className="h-11 w-full rounded-xl">
              <Save className="mr-2 h-4 w-4" />
              Save
            </Button>
          </div>
        </div>
      </Panel>

      <Panel>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <div className="grid grid-cols-1 gap-4 xl:grid-cols-[1.8fr_1fr_1fr]">
              <Field label="Party">
                <select
                  value={filterParty}
                  onChange={(e) => setFilterParty(e.target.value)}
                  className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm"
                >
                  <option value="">--Select--</option>
                  {parties.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </Field>
              <Field label="From Date">
                <Input
                  type="date"
                  value={filterFrom}
                  onChange={(e) => setFilterFrom(e.target.value)}
                  className="h-11 rounded-xl"
                />
              </Field>
              <Field label="To Date">
                <Input
                  type="date"
                  value={filterTo}
                  onChange={(e) => setFilterTo(e.target.value)}
                  className="h-11 rounded-xl"
                />
              </Field>
            </div>
          </div>
        </div>
      </Panel>

      <div className="grid grid-cols-1 gap-4 xl:grid-cols-2">
        <Panel className="border-amber-400/40 p-0 shadow-none">
          <div className="bg-amber-400 px-4 py-3 text-center text-sm font-bold uppercase tracking-[0.18em] text-foreground">
            Gold
          </div>
          <div className="p-4">
            <div className="mb-4 flex items-center justify-between rounded-3xl border border-border/60 bg-background px-4 py-3 text-sm font-semibold">
              <span>Total Qty</span>
              <span>{formatNum(totalGoldQty)} g</span>
            </div>
            <DataTable
              getKey={(r) => r.id}
              rows={goldEntries}
              columns={sodaColumns}
            />
          </div>
        </Panel>

        <Panel className="border-slate-500/40 p-0 shadow-none">
          <div className="bg-slate-500 px-4 py-3 text-center text-sm font-bold uppercase tracking-[0.18em] text-white">
            Silver
          </div>
          <div className="p-4">
            <div className="mb-4 flex items-center justify-between rounded-3xl border border-border/60 bg-background px-4 py-3 text-sm font-semibold">
              <span>Total Qty</span>
              <span>{formatNum(totalSilverQty)} g</span>
            </div>
            <DataTable
              getKey={(r) => r.id}
              rows={silverEntries}
              columns={sodaColumns}
            />
          </div>
        </Panel>
      </div>
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
        {label}
      </label>

      <div className="mt-1">{children}</div>
    </div>
  );
}
