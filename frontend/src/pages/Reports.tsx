import { PageHeader, Panel, DataTable } from "@/components/ui/page-parts";
import { useEffect, useState } from "react";
import api from "@/lib/api";
import {
  banks,
  parties,
  items,
  sodaEntries,
  havaalo,
  tdsRecords,
  formatINR,
  formatNum,
} from "@/data/mock";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Download,
  ArrowLeftRight,
  Plus,
  Crown,
  Gem,
  Pencil,
  X,
  ArrowUpDown,
  FileText,
} from "lucide-react";
import { Link } from "react-router-dom";

import { useNavigate } from "react-router-dom";

function FilterBar({ children }: { children: React.ReactNode }) {
  return (
    <Panel>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">{children}</div>
    </Panel>
  );
}

function Field({
  label,
  children,
  reset,
  className = "",
}: {
  label: string;
  children: React.ReactNode;
  reset?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      <div className="flex items-center justify-between">
        <label className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
          {label}
        </label>

        {reset && (
          <button
            type="button"
            className="text-[11px] font-semibold text-primary hover:underline"
          >
            Reset
          </button>
        )}
      </div>

      <div className="mt-1">{children}</div>
    </div>
  );
}

function PdfBar() {
  return (
    <div className="flex items-center gap-2 border-b border-border/60 px-5 py-3">
      <button className="flex h-9 w-9 items-center justify-center rounded-lg bg-destructive/10 text-destructive hover:bg-destructive/20">
        <FileText className="h-4 w-4" />
      </button>
      <span className="text-xs font-semibold text-muted-foreground">
        Export PDF
      </span>
    </div>
  );
}

export function BankSummary() {
  const [rows, setRows] = useState<any[]>([]);
  const [banks, setBanks] = useState<any[]>([]);
  const [bankId, setBankId] = useState("all");

  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

  const fetchBanks = async () => {
    try {
      const response = await api.get("/banks");

      setBanks(response.data.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchReport = async () => {
    try {
      const response = await api.get(
        `/reports/bank-summary?bank_id=${bankId}&date=${date}`,
      );

      setRows(response.data.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchBanks();
  }, []);

  useEffect(() => {
    fetchReport();
  }, [bankId, date]);

  const closingBalance = rows.reduce(
    (sum, row) => sum + Number(row.closing_balance || 0),
    0,
  );

  const signedBalance = (value: number | string) => {
    const amount = Number(value || 0);
    const isNegative = amount < 0;

    return (
      <span className={isNegative ? "text-[#ff1f35]" : "text-[#006dff]"}>
        {Math.abs(amount).toFixed(2)} {isNegative ? "Dr" : "Cr"}
      </span>
    );
  };

  const sortIcon = <ArrowUpDown className="inline h-4 w-4 text-[#b8bcc2]" />;

  return (
    <div className="reference-report-page -m-6 min-h-screen bg-[#f3f5f8] p-4 text-[#071323]">
      <h1 className="mb-5 text-[34px] font-normal leading-tight tracking-normal">
        Bank Summary
      </h1>

      <div className="mb-[18px] rounded-[4px] border border-[#d9dee3] bg-white px-[13px] py-[18px] shadow-[0_2px_8px_rgba(0,0,0,0.15)]">
        <div className="grid grid-cols-1 gap-x-[18px] gap-y-4 md:grid-cols-[496px_368px]">
          <div>
            <div className="mb-1 flex items-center justify-between">
              <label className="text-[18px] font-bold leading-[22px] text-[#071323]">
                Cash/Bank
              </label>

              <button
                type="button"
                onClick={() => setBankId("all")}
                className="pr-1 text-[14px] font-normal leading-[18px] text-[#071323]"
              >
                Reset
              </button>
            </div>

            <select
              value={bankId}
              onChange={(e) => setBankId(e.target.value)}
              className="h-[47px] w-full rounded-[4px] border border-[#cbd3dc] bg-white px-[26px] text-[18px] font-normal text-[#8b8f96] outline-none"
            >
              <option value="all">--Select--</option>

              {banks.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-[18px] font-bold leading-[22px] text-[#071323]">
              As on Date
            </label>

            <Input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="h-[47px] rounded-[4px] border-[#cbd3dc] bg-white text-[18px] text-[#334155] shadow-none"
            />
          </div>
        </div>
      </div>

      <div className="rounded-[4px] border border-[#d9dee3] bg-white px-[22px] py-[13px] shadow-[0_2px_8px_rgba(0,0,0,0.15)]">
        <button
          type="button"
          className="mb-2 flex h-[38px] w-[45px] items-center justify-center bg-[#f5f5f5] text-[#ff2430]"
          aria-label="Export PDF"
        >
          <FileText className="h-[30px] w-[30px]" strokeWidth={1.7} />
        </button>

        <div className="overflow-x-auto">
          <table className="w-[447px] border-collapse bg-white text-[18px]">
            <thead>
              <tr className="font-bold">
                <td className="w-[275px] border border-[#d7dde3] px-3 py-[17px]">
                  Total
                </td>
                <td className="w-[172px] border border-[#d7dde3] px-3 py-[17px] text-right">
                  {signedBalance(closingBalance)}
                </td>
              </tr>

              <tr className="font-bold">
                <th className="border border-[#d7dde3] px-3 py-[15px] text-left align-bottom">
                  <span className="flex items-end justify-between gap-2">
                    <span>Name</span>
                    {sortIcon}
                  </span>
                </th>
                <th className="border border-[#d7dde3] px-3 py-[15px] text-right align-bottom">
                  <span className="flex items-end justify-between gap-2">
                    <span>Amount</span>
                    {sortIcon}
                  </span>
                </th>
              </tr>
            </thead>

            <tbody>
              {rows.map((row) => (
                <tr key={row.id} className="text-[#006dff]">
                  <td className="border border-[#d7dde3] px-3 py-[16px] align-top">
                    <Link
                      to="/report/cash-bank-ledger"
                      className="hover:underline"
                    >
                      {row.name}
                    </Link>
                  </td>

                  <td className="border border-[#d7dde3] px-3 py-[16px] text-right align-top">
                    {signedBalance(row.closing_balance)}
                  </td>
                </tr>
              ))}

              {rows.length === 0 && (
                <tr>
                  <td
                    colSpan={2}
                    className="border border-[#d7dde3] px-4 py-10 text-center text-[#6b7280]"
                  >
                    No records found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function PartySummary() {
  const [rows, setRows] = useState<any[]>([]);
  const [partiesList, setPartiesList] = useState<any[]>([]);

  const [partyId, setPartyId] = useState("all");

  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

  // FETCH PARTIES
  const fetchParties = async () => {
    try {
      const response = await api.get("/parties");

      setPartiesList(response.data.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  // FETCH REPORT
  const fetchReport = async () => {
    try {
      const response = await api.get(
        `/reports/party-summary?party_id=${partyId}&date=${date}`,
      );

      setRows(response.data.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchParties();
  }, []);

  useEffect(() => {
    fetchReport();
  }, [partyId, date]);

  // TOTALS
  const totalBalance = rows.reduce(
    (sum, row) => sum + Number(row.balance || 0),
    0,
  );

  const totalGold = rows.reduce((sum, row) => sum + Number(row.gold || 0), 0);

  const totalSilver = rows.reduce(
    (sum, row) => sum + Number(row.silver || 0),
    0,
  );

  return (
    <div className="space-y-6">
      <PageHeader
        title="Party Summary"
        subtitle="Net positions across every party in the book."
      />

      {/* FILTERS */}

      <FilterBar>
        <Field label="Party" reset>
          <select
            value={partyId}
            onChange={(e) => setPartyId(e.target.value)}
            className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm"
          >
            <option value="all">-- Select --</option>

            {partiesList.map((party) => (
              <option key={party.id} value={party.id}>
                {party.name}
              </option>
            ))}
          </select>
        </Field>

        <Field label="As on Date">
          <Input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="h-11 rounded-xl"
          />
        </Field>
      </FilterBar>

      {/* TABLE */}

      <Panel className="overflow-hidden p-0">
        <PdfBar />

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-secondary/60 text-[11px] uppercase tracking-widest text-muted-foreground">
              <tr>
                <th className="px-4 py-3 text-left">Name</th>

                <th className="px-4 py-3 text-right">Balance</th>

                <th className="px-4 py-3 text-right">Gold</th>

                <th className="px-4 py-3 text-right">Silver</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-border/60">
              {/* TOTAL */}

              <tr className="bg-secondary/30 font-bold">
                <td className="px-4 py-3">Total</td>

                <td className="px-4 py-3 text-right text-primary">
                  {formatINR(totalBalance)}
                </td>

                <td className="px-4 py-3 text-right text-yellow-500">
                  {formatNum(totalGold)} g
                </td>

                <td className="px-4 py-3 text-right text-slate-300">
                  {formatNum(totalSilver)} g
                </td>
              </tr>

              {/* ROWS */}

              {rows.map((row) => (
                <tr key={row.id} className="bg-card hover:bg-accent/40">
                  <td className="px-4 py-3 font-medium text-primary">
                    <Link to="/report/party-ledger" className="hover:underline">
                      {row.name}
                    </Link>
                  </td>

                  <td className="px-4 py-3 text-right tabular-nums">
                    {formatINR(row.balance)}
                  </td>

                  <td className="px-4 py-3 text-right text-yellow-500 tabular-nums">
                    {formatNum(row.gold)} g
                  </td>

                  <td className="px-4 py-3 text-right text-slate-300 tabular-nums">
                    {formatNum(row.silver)} g
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="border-t border-border/60 px-5 py-3 text-xs text-muted-foreground">
          Showing 1 to {rows.length} of {rows.length} entries
        </div>
      </Panel>
    </div>
  );
}

export function ItemLedger() {
  const today = new Date().toISOString().split("T")[0];

  const [itemsList, setItemsList] = useState<any[]>([]);

  const [rows, setRows] = useState<any[]>([]);

  const [opening, setOpening] = useState(0);

  const [closing, setClosing] = useState(0);

  const [filters, setFilters] = useState({
    item_id: "1",
    from_date: today,
    to_date: today,
  });

  // FETCH ITEMS
  const fetchItems = async () => {
    try {
      const response = await api.get("/items");

      setItemsList(response.data.data || []);

      if (response.data.data?.length > 0) {
        setFilters((prev) => ({
          ...prev,
          item_id: response.data.data[0].id.toString(),
        }));
      }
    } catch (error) {
      console.log(error);
    }
  };

  // FETCH REPORT
  const fetchReport = async () => {
    if (!filters.item_id) return;

    try {
      const response = await api.get(
        `/reports/item-ledger?item_id=${filters.item_id}&from_date=${filters.from_date}&to_date=${filters.to_date}`,
      );

      setRows(response.data.transactions || []);

      setOpening(Number(response.data.opening || 0));

      setClosing(Number(response.data.closing || 0));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  useEffect(() => {
    fetchReport();
  }, [filters]);

  // HANDLE CHANGE
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Item Ledger"
        subtitle="Stock movement for every item."
      />

      {/* FILTERS */}

      <FilterBar>
        <Field label="Item">
          <select
            name="item_id"
            value={filters.item_id}
            onChange={handleChange}
            className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm"
          >
            <option value="">-- Select --</option>

            {itemsList.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name}
              </option>
            ))}
          </select>
        </Field>

        <Field label="From Date">
          <Input
            type="date"
            name="from_date"
            value={filters.from_date}
            onChange={handleChange}
            className="h-11 rounded-xl"
          />
        </Field>

        <Field label="To Date">
          <Input
            type="date"
            name="to_date"
            value={filters.to_date}
            onChange={handleChange}
            className="h-11 rounded-xl"
          />
        </Field>
      </FilterBar>

      {/* TABLE */}

      <Panel className="overflow-hidden p-0">
        <PdfBar />

        <div className="overflow-x-auto">
          <table className="w-full text-sm min-w-[1000px]">
            <thead className="bg-secondary/60 text-[11px] uppercase tracking-widest text-muted-foreground">
              <tr>
                <th className="px-4 py-3 text-left">Action</th>

                <th className="px-4 py-3 text-left">Date</th>

                <th className="px-4 py-3 text-left">Account</th>

                <th className="px-4 py-3 text-left">Type</th>

                <th className="px-4 py-3 text-right">Qty</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-border/60">
              {/* OPENING */}

              <tr className="bg-card font-semibold">
                <td className="px-4 py-4"></td>

                <td></td>

                <td></td>

                <td className="px-4 py-4 font-bold">Opening</td>

                <td className="px-4 py-4 text-right text-primary text-lg">
                  {formatNum(opening)} g
                </td>
              </tr>

              {/* TRANSACTIONS */}

              {rows.map((r) => (
                <tr key={r.id} className="bg-card hover:bg-accent/40">
                  <td className="px-4 py-3">
                    <div className="flex gap-1.5">
                      <button className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary hover:bg-primary/20">
                        <Pencil className="h-3.5 w-3.5" />
                      </button>

                      <button className="flex h-8 w-8 items-center justify-center rounded-lg bg-destructive/10 text-destructive hover:bg-destructive/20">
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>

                  <td className="px-4 py-3">{r.date}</td>

                  <td className="px-4 py-3 font-medium text-primary">
                    {r.party_name}
                  </td>

                  <td className="px-4 py-3">Transaction</td>

                  <td
                    className={`px-4 py-3 text-right font-semibold ${
                      Number(r.quantity) >= 0
                        ? "text-green-500"
                        : "text-red-500"
                    }`}
                  >
                    {Number(r.quantity) >= 0 ? "+" : "-"}
                    {formatNum(r.quantity)} g
                  </td>
                </tr>
              ))}

              {/* CLOSING */}

              <tr className="bg-card font-semibold">
                <td className="px-4 py-4"></td>

                <td></td>

                <td></td>

                <td className="px-4 py-4 font-bold">Closing</td>

                <td className="px-4 py-4 text-right text-primary text-lg">
                  {formatNum(closing)} g
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="border-t border-border/60 px-5 py-3 text-xs text-muted-foreground">
          Showing 1 to {rows.length} of {rows.length} entries
        </div>
      </Panel>
    </div>
  );
}

export function PartyLedger() {
  const today = new Date().toISOString().split("T")[0];

  const [partiesList, setPartiesList] = useState<any[]>([]);

  const [transactions, setTransactions] = useState<any[]>([]);

  const [party, setParty] = useState<any>(null);
  const [search, setSearch] = useState("");

  const [filters, setFilters] = useState({
    party_id: "",
    from_date: today,
    to_date: today,
  });

  // =====================================
  // FETCH PARTIES
  // =====================================

  const fetchParties = async () => {
    try {
      const response = await api.get("/parties");

      setPartiesList(response.data.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  // =====================================
  // FETCH LEDGER
  // =====================================

  const fetchLedger = async () => {
    if (!filters.party_id) return;

    try {
      const response = await api.get(
        `/party-ledger?party_id=${filters.party_id}&from_date=${filters.from_date}&to_date=${filters.to_date}`,
      );

      setTransactions(response.data.transactions || []);

      setParty(response.data.party || null);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchParties();
  }, []);

  useEffect(() => {
    fetchLedger();
  }, [filters]);

  // =====================================
  // HANDLE CHANGE
  // =====================================

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  const filteredTransactions = transactions.filter((trx) => {
    const query = search.trim().toLowerCase();
    if (!query) return true;

    return [
      trx.action,
      trx.particular,
      trx.ref_no,
      trx.type,
      trx.mode,
      trx.remarks,
      trx.date,
    ]
      .filter(Boolean)
      .some((value) => value.toString().toLowerCase().includes(query));
  });

  const signedValue = (value: number | string, digits = 0) => {
    const amount = Number(value || 0);
    const isNegative = amount < 0;

    return (
      <span className={isNegative ? "text-[#ff1f35]" : "text-[#006dff]"}>
        {Math.abs(amount).toLocaleString("en-IN", {
          minimumFractionDigits: digits,
          maximumFractionDigits: digits,
          useGrouping: false,
        })}{" "}
        {isNegative ? "Dr" : "Cr"}
      </span>
    );
  };

  const plainValue = (value: number | string, digits = 3) =>
    Number(value || 0).toLocaleString("en-IN", {
      minimumFractionDigits: digits,
      maximumFractionDigits: digits,
      useGrouping: false,
    });

  const sodaCell = (value: number | string, rate: number | string) => (
    <>
      <div>{plainValue(value)}</div>
      <div className="mt-2">@{Number(rate || 0).toFixed(1)}</div>
    </>
  );

  const sortIcon = <ArrowUpDown className="inline h-4 w-4 text-[#b8bcc2]" />;

  return (
    <div className="reference-report-page -m-6 min-h-screen bg-[#f3f5f8] p-4 text-[#071323]">
      <h1 className="mb-5 text-[34px] font-normal leading-tight tracking-normal">
        Party Ledger
      </h1>

      <div className="mb-[18px] rounded-[4px] border border-[#d9dee3] bg-white px-[13px] py-[18px] shadow-[0_2px_8px_rgba(0,0,0,0.15)]">
        <div className="grid grid-cols-1 gap-x-[18px] gap-y-4 lg:grid-cols-[minmax(420px,1fr)_240px_240px]">
          <div>
            <label className="mb-1 block text-[18px] font-bold leading-[22px] text-[#071323]">
              Party
            </label>
            <select
              name="party_id"
              value={filters.party_id}
              onChange={handleChange}
              className="h-[47px] w-full rounded-[4px] border border-[#cbd3dc] bg-white px-[26px] text-[18px] font-normal text-[#8b8f96] outline-none"
            >
              <option value="">--Select--</option>

              {partiesList.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-[18px] font-bold leading-[22px] text-[#071323]">
              From Date
            </label>
            <Input
              type="date"
              name="from_date"
              value={filters.from_date}
              onChange={handleChange}
              className="h-[47px] rounded-[4px] border-[#cbd3dc] bg-white text-[18px] text-[#334155] shadow-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-[18px] font-bold leading-[22px] text-[#071323]">
              To Date
            </label>
            <Input
              type="date"
              name="to_date"
              value={filters.to_date}
              onChange={handleChange}
              className="h-[47px] rounded-[4px] border-[#cbd3dc] bg-white text-[18px] text-[#334155] shadow-none"
            />
          </div>
        </div>

        <div className="mt-[6px] grid grid-cols-1 text-[18px] lg:grid-cols-[128px_128px_128px_120px_1fr_1fr_1fr_1fr_1fr_1fr]">
          <div className="py-2 font-bold self-end">Current</div>
          <div className="py-2">
            <div className="font-bold">Amount</div>
            <div className="mt-2 text-[#006dff]">
              {signedValue(party?.amount_balance || 0)}
            </div>
          </div>
          <div className="py-2">
            <div className="font-bold">Gold</div>
            <div className="mt-2 text-[#006dff]">
              {signedValue(party?.gold_balance || 0)}
            </div>
          </div>
          <div className="py-2">
            <div className="font-bold">Silver</div>
            <div className="mt-2 text-[#006dff]">
              {signedValue(party?.silver_balance || 0)}
            </div>
          </div>
          <div className="bg-[#ffc107] px-3 py-2 text-black">
            <div className="font-bold">Gold Soda</div>
            {sodaCell(party?.gold_soda || 0, party?.gold_soda_rate || 0)}
          </div>
          <div className="bg-[#ffc107] px-3 py-2 text-black">
            <div className="font-bold">Bill Soda</div>
            {sodaCell(party?.bill_soda || 0, party?.gold_soda_rate || 0)}
          </div>
          <div className="bg-[#ffc107] px-3 py-2 text-black">
            <div className="font-bold">Cash Soda</div>
            {sodaCell(party?.cash_soda || 0, party?.gold_cash_rate || 0)}
          </div>
          <div className="bg-[#6f7a82] px-3 py-2 text-white">
            <div className="font-bold">Silver Soda</div>
            {sodaCell(party?.silver_soda || 0, party?.silver_soda_rate || 0)}
          </div>
          <div className="bg-[#6f7a82] px-3 py-2 text-white">
            <div className="font-bold">Bill Soda</div>
            {sodaCell(
              party?.silver_bill_soda || 0,
              party?.silver_soda_rate || 0,
            )}
          </div>
          <div className="bg-[#6f7a82] px-3 py-2 text-white">
            <div className="font-bold">Cash Soda</div>
            {sodaCell(
              party?.silver_cash_soda || 0,
              party?.silver_cash_rate || 0,
            )}
          </div>
        </div>
      </div>

      <div className="rounded-[4px] border border-[#d9dee3] bg-white px-[22px] py-[13px] shadow-[0_2px_8px_rgba(0,0,0,0.15)]">
        <div className="mb-[46px] flex items-start justify-between">
          <button
            type="button"
            className="flex h-[38px] w-[45px] items-center justify-center bg-[#f5f5f5] text-[#ff2430]"
            aria-label="Export PDF"
          >
            <FileText className="h-[30px] w-[30px]" strokeWidth={1.7} />
          </button>

          <div className="flex items-center gap-2 text-[18px]">
            <label className="text-[#071323]">Search:</label>
            <Input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="h-[39px] w-[221px] rounded-[4px] border-[#cbd3dc] bg-white text-[18px] shadow-none"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-[1331px] border-collapse bg-white text-[18px]">
            <thead>
              <tr className="font-bold">
                {[
                  ["Action", "107px", "left"],
                  ["Date", "93px", "left"],
                  ["Particular", "325px", "left"],
                  ["Tr Amount", "145px", "right"],
                  ["Net Amount", "157px", "right"],
                  ["Tr Gold", "115px", "right"],
                  ["Net Gold", "127px", "right"],
                  ["Tr Silver", "125px", "right"],
                  ["Net Silver", "138px", "right"],
                ].map(([label, width, align]) => (
                  <th
                    key={label}
                    style={{ width }}
                    className={`border border-[#d7dde3] px-3 py-[15px] align-bottom ${
                      align === "right" ? "text-right" : "text-left"
                    }`}
                  >
                    <span className="flex items-end justify-between gap-2">
                      <span>{label}</span>
                      {sortIcon}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              {filteredTransactions.length === 0 ? (
                <tr>
                  <td className="border border-[#d7dde3] px-3 py-[16px]" />
                  <td className="border border-[#d7dde3] px-3 py-[16px]" />
                  <td className="border border-[#d7dde3] px-3 py-[16px] font-bold">
                    Closing
                  </td>
                  <td className="border border-[#d7dde3] px-3 py-[16px] text-right">
                    {signedValue(0)}
                    <div className="mt-2 text-[#ff1f35]">-0 Dr</div>
                  </td>
                  <td className="border border-[#d7dde3] px-3 py-[16px] text-right">
                    {signedValue(0)}
                  </td>
                  <td className="border border-[#d7dde3] px-3 py-[16px]" />
                  <td className="border border-[#d7dde3] px-3 py-[16px] text-right">
                    {signedValue(0)}
                  </td>
                  <td className="border border-[#d7dde3] px-3 py-[16px]" />
                  <td className="border border-[#d7dde3] px-3 py-[16px] text-right">
                    {signedValue(0)}
                  </td>
                </tr>
              ) : (
                filteredTransactions.map((trx) => (
                  <tr key={trx.id} className="text-[#006dff]">
                    <td className="border border-[#d7dde3] px-3 py-[13px]">
                      {trx.action || "-"}
                    </td>
                    <td className="border border-[#d7dde3] px-3 py-[13px]">
                      {trx.date}
                    </td>
                    <td className="border border-[#d7dde3] px-3 py-[13px]">
                      {trx.particular}
                    </td>
                    <td className="border border-[#d7dde3] px-3 py-[13px] text-right">
                      {signedValue(trx.tr_amount)}
                    </td>
                    <td className="border border-[#d7dde3] px-3 py-[13px] text-right">
                      {signedValue(trx.net_amount)}
                    </td>
                    <td className="border border-[#d7dde3] px-3 py-[13px] text-right">
                      {plainValue(trx.tr_gold)}
                    </td>
                    <td className="border border-[#d7dde3] px-3 py-[13px] text-right">
                      {signedValue(trx.net_gold)}
                    </td>
                    <td className="border border-[#d7dde3] px-3 py-[13px] text-right">
                      {plainValue(trx.tr_silver)}
                    </td>
                    <td className="border border-[#d7dde3] px-3 py-[13px] text-right">
                      {signedValue(trx.net_silver)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="hidden">
        <div className="py-3 text-center bg-slate-500 text-white">
          Silver Soda
        </div>
        <div className="py-3 text-center bg-slate-500 text-white">
          Bill Soda
        </div>
        <div className="py-3 text-center bg-slate-500 text-white">
          Cash Soda
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="border-b border-border/60 p-4 md:border-b-0 md:border-r">
      <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
        {label}
      </div>
      <div className="mt-1 text-sm font-bold text-primary">{value}</div>
    </div>
  );
}

export function CashBankLedger() {
  const today = new Date().toISOString().split("T")[0];

  const [transactions, setTransactions] = useState<any[]>([]);

  const [loading, setLoading] = useState(false);

  const [filters, setFilters] = useState({
    cash_bank: "all",
    from_date: today,
    to_date: today,
  });

  const [totalAmount, setTotalAmount] = useState(0);

  // =========================================
  // FETCH LEDGER
  // =========================================

  const fetchLedger = async () => {
    try {
      setLoading(true);

      const response = await api.get(
        `/cash-bank-ledger?cash_bank=${filters.cash_bank}&from_date=${filters.from_date}&to_date=${filters.to_date}`,
      );

      setTransactions(response.data.transactions || []);

      setTotalAmount(response.data.total_amount || 0);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  // =========================================
  // HANDLE CHANGE
  // =========================================

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  useEffect(() => {
    fetchLedger();
  }, [filters]);

  const signedLedgerAmount = (value: number | string) => {
    const amount = Number(value || 0);
    const isNegative = amount < 0;

    return (
      <span className={isNegative ? "text-[#ff1f35]" : "text-[#006dff]"}>
        {Math.abs(amount).toFixed(2)}
        <br />
        {isNegative ? "Dr" : "Cr"}
      </span>
    );
  };

  const creditAmount = (value: number | string) => {
    const amount = Number(value || 0);
    return amount > 0 ? signedLedgerAmount(amount) : "";
  };

  const debitAmount = (value: number | string) => {
    const amount = Number(value || 0);
    return amount < 0 ? signedLedgerAmount(amount) : "";
  };

  const sortIcon = <ArrowUpDown className="inline h-4 w-4 text-[#b8bcc2]" />;

  return (
    <div className="reference-report-page -m-6 min-h-screen bg-[#f3f5f8] p-4 text-[#071323]">
      <h1 className="mb-5 text-[34px] font-normal leading-tight tracking-normal">
        Cash / Bank Ledger
      </h1>

      <div className="mb-[18px] rounded-[4px] border border-[#d9dee3] bg-white px-[13px] py-[18px] shadow-[0_2px_8px_rgba(0,0,0,0.15)]">
        <div className="grid grid-cols-1 gap-x-[18px] gap-y-4 lg:grid-cols-[minmax(420px,754px)_240px_240px]">
          <div>
            <label className="mb-1 block text-[18px] font-bold leading-[22px] text-[#071323]">
              Cash / Bank
            </label>
            <select
              name="cash_bank"
              value={filters.cash_bank}
              onChange={handleChange}
              className="h-[47px] w-full rounded-[4px] border border-[#cbd3dc] bg-white px-[26px] text-[18px] font-normal text-[#334155] outline-none"
            >
              <option value="cash">Cash</option>
              <option value="bank">Bank</option>
              <option value="all">All</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-[18px] font-bold leading-[22px] text-[#071323]">
              From Date
            </label>
            <Input
              type="date"
              name="from_date"
              value={filters.from_date}
              onChange={handleChange}
              className="h-[47px] rounded-[4px] border-[#cbd3dc] bg-white text-[18px] text-[#334155] shadow-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-[18px] font-bold leading-[22px] text-[#071323]">
              To Date
            </label>
            <Input
              type="date"
              name="to_date"
              value={filters.to_date}
              onChange={handleChange}
              className="h-[47px] rounded-[4px] border-[#cbd3dc] bg-white text-[18px] text-[#334155] shadow-none"
            />
          </div>
        </div>
      </div>

      <div className="rounded-[4px] border border-[#d9dee3] bg-white px-[22px] py-[13px] shadow-[0_2px_8px_rgba(0,0,0,0.15)]">
        <button
          type="button"
          className="mb-2 flex h-[38px] w-[45px] items-center justify-center bg-[#f5f5f5] text-[#ff2430]"
          aria-label="Export PDF"
        >
          <FileText className="h-[30px] w-[30px]" strokeWidth={1.7} />
        </button>
        <div className="overflow-x-auto">
          <table className="w-[1247px] border-collapse bg-white text-[18px]">
            <thead>
              <tr className="font-bold">
                {[
                  ["Action", "107px", "left"],
                  ["Date", "93px", "left"],
                  ["Account", "325px", "left"],
                  ["Credit", "161px", "right"],
                  ["Debit", "99px", "right"],
                  ["Balance", "161px", "right"],
                  ["Narration", "300px", "left"],
                ].map(([label, width, align]) => (
                  <th
                    key={label}
                    style={{ width }}
                    className={`border border-[#d7dde3] px-3 py-[15px] align-bottom ${
                      align === "right" ? "text-right" : "text-left"
                    }`}
                  >
                    <span className="flex items-end justify-between gap-2">
                      <span>{label}</span>
                      {sortIcon}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>

            <tbody>
              <tr className="font-bold">
                <td className="border border-[#d7dde3] px-3 py-[16px]" />
                <td className="border border-[#d7dde3] px-3 py-[16px]" />
                <td className="border border-[#d7dde3] px-3 py-[16px]">
                  Opening
                </td>
                <td className="border border-[#d7dde3] px-3 py-[16px] text-right">
                  {signedLedgerAmount(totalAmount)}
                </td>
                <td className="border border-[#d7dde3] px-3 py-[16px]" />
                <td className="border border-[#d7dde3] px-3 py-[16px] text-right">
                  {signedLedgerAmount(totalAmount)}
                </td>
                <td className="border border-[#d7dde3] px-3 py-[16px]" />
              </tr>

              {loading ? (
                <tr>
                  <td
                    colSpan={7}
                    className="border border-[#d7dde3] px-4 py-10 text-center text-[#6b7280]"
                  >
                    Loading...
                  </td>
                </tr>
              ) : (
                transactions.map((trx) => (
                  <tr key={trx.id} className="text-[#006dff]">
                    <td className="border border-[#d7dde3] px-3 py-[13px]">
                      {trx.action || ""}
                    </td>
                    <td className="border border-[#d7dde3] px-3 py-[13px]">
                      {trx.date}
                    </td>
                    <td className="border border-[#d7dde3] px-3 py-[13px]">
                      {trx.party_name || trx.account_name || trx.ref_no || "-"}
                    </td>
                    <td className="border border-[#d7dde3] px-3 py-[13px] text-right">
                      {creditAmount(trx.amount)}
                    </td>
                    <td className="border border-[#d7dde3] px-3 py-[13px] text-right">
                      {debitAmount(trx.amount)}
                    </td>
                    <td className="border border-[#d7dde3] px-3 py-[13px] text-right">
                      {signedLedgerAmount(trx.balance ?? trx.amount)}
                    </td>
                    <td className="border border-[#d7dde3] px-3 py-[13px]">
                      {trx.remarks || trx.narration || ""}
                    </td>
                  </tr>
                ))
              )}

              <tr className="font-bold">
                <td className="border border-[#d7dde3] px-3 py-[16px]" />
                <td className="border border-[#d7dde3] px-3 py-[16px]" />
                <td className="border border-[#d7dde3] px-3 py-[16px]">
                  Closing
                </td>
                <td className="border border-[#d7dde3] px-3 py-[16px]" />
                <td className="border border-[#d7dde3] px-3 py-[16px]" />
                <td className="border border-[#d7dde3] px-3 py-[16px] text-right">
                  {signedLedgerAmount(totalAmount)}
                </td>
                <td className="border border-[#d7dde3] px-3 py-[16px]" />
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export function SodaReport() {
  const today = new Date().toISOString().split("T")[0];

  const [partiesList, setPartiesList] = useState<any[]>([]);

  const [goldEntries, setGoldEntries] = useState<any[]>([]);

  const [silverEntries, setSilverEntries] = useState<any[]>([]);

  const [goldQty, setGoldQty] = useState(0);

  const [silverQty, setSilverQty] = useState(0);

  const [filters, setFilters] = useState({
    party_id: "",
    from_date: today,
    to_date: today,
  });

  // ======================================
  // FETCH PARTIES
  // ======================================

  const fetchParties = async () => {
    try {
      const response = await api.get("/parties");

      setPartiesList(response.data.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  // ======================================
  // FETCH REPORT
  // ======================================

  const fetchReport = async () => {
    try {
      const response = await api.get(
        `/soda-report?party_id=${filters.party_id}&from_date=${filters.from_date}&to_date=${filters.to_date}`,
      );

      setGoldEntries(response.data.gold.entries || []);

      setSilverEntries(response.data.silver.entries || []);

      setGoldQty(response.data.gold.total_qty || 0);

      setSilverQty(response.data.silver.total_qty || 0);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchParties();
  }, []);

  useEffect(() => {
    fetchReport();
  }, [filters]);

  // ======================================
  // HANDLE CHANGE
  // ======================================

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  const renderSodaTable = (
    title: "Gold" | "Silver",
    rows: any[],
    totalQty: number,
  ) => {
    const isGold = title === "Gold";

    return (
      <div>
        <div
          className={`mb-0 px-5 py-[5px] text-center text-[28px] font-normal leading-[31px] ${
            isGold ? "bg-[#ffc107] text-black" : "bg-[#6f7a82] text-white"
          }`}
        >
          {title}
        </div>

        <div className="min-h-[520px] bg-[repeating-linear-gradient(45deg,#eef0ff_0,#eef0ff_12px,#ffffff_12px,#ffffff_24px)]">
          <button
            type="button"
            className="ml-[10px] mt-[10px] flex h-[38px] w-[45px] items-center justify-center bg-[#f5f5f5] text-[#ff2430]"
            aria-label="Export PDF"
          >
            <FileText className="h-[30px] w-[30px]" strokeWidth={1.7} />
          </button>

          <div className="mt-[10px] overflow-x-auto bg-white">
            <table className="w-full min-w-[753px] border-collapse bg-white text-[18px]">
              <thead>
                <tr className="font-bold">
                  <th className="border border-[#d7dde3] px-2 py-[7px]" />
                  <th className="border border-[#d7dde3] px-2 py-[7px]" />
                  <th className="border border-[#d7dde3] px-2 py-[7px] text-right">
                    Total Qty : {Number(totalQty || 0) || ""}
                  </th>
                  <th className="border border-[#d7dde3] px-2 py-[7px]" />
                  <th className="border border-[#d7dde3] px-2 py-[7px]" />
                  <th className="border border-[#d7dde3] px-2 py-[7px]" />
                  <th className="border border-[#d7dde3] px-2 py-[7px]" />
                </tr>

                <tr className="font-bold">
                  <th className="border border-[#d7dde3] px-2 py-[8px] text-left">
                    Party
                  </th>
                  <th className="border border-[#d7dde3] px-2 py-[8px] text-left">
                    Date
                  </th>
                  <th className="border border-[#d7dde3] px-2 py-[8px] text-right">
                    Qty
                  </th>
                  <th className="border border-[#d7dde3] px-2 py-[8px] text-left">
                    Bill / Cash
                  </th>
                  <th className="border border-[#d7dde3] px-2 py-[8px] text-right">
                    Rate
                  </th>
                  <th className="border border-[#d7dde3] px-2 py-[8px] text-right">
                    MCX
                  </th>
                  <th className="border border-[#d7dde3] px-2 py-[8px] text-left">
                    Narration
                  </th>
                </tr>
              </thead>

              <tbody>
                {rows.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                      className="border border-[#d7dde3] px-3 py-[6px] text-center"
                    >
                      No data available in table
                    </td>
                  </tr>
                ) : (
                  rows.map((row) => (
                    <tr key={row.id} className="text-[#006dff]">
                      <td className="border border-[#d7dde3] px-2 py-[10px]">
                        {row.party_name}
                      </td>
                      <td className="border border-[#d7dde3] px-2 py-[10px]">
                        {row.date}
                      </td>
                      <td className="border border-[#d7dde3] px-2 py-[10px] text-right">
                        {row.quantity}
                      </td>
                      <td className="border border-[#d7dde3] px-2 py-[10px] uppercase">
                        {row.mode}
                      </td>
                      <td className="border border-[#d7dde3] px-2 py-[10px] text-right">
                        {Number(row.rate || 0).toFixed(2)}
                      </td>
                      <td className="border border-[#d7dde3] px-2 py-[10px] text-right">
                        {row.mcx || ""}
                      </td>
                      <td className="border border-[#d7dde3] px-2 py-[10px]">
                        {row.remarks || row.narration || ""}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="reference-report-page -m-6 min-h-screen bg-[#f3f5f8] p-4 text-[#071323]">
      <h1 className="mb-5 text-[34px] font-normal leading-tight tracking-normal">
        Soda Report
      </h1>

      <div className="mb-[18px] rounded-[4px] border border-[#d9dee3] bg-white px-[13px] py-[18px] shadow-[0_2px_8px_rgba(0,0,0,0.15)]">
        <div className="grid grid-cols-1 gap-x-[18px] gap-y-4 lg:grid-cols-[496px_368px_368px]">
          <div>
            <div className="mb-1 flex items-center justify-between">
              <label className="text-[18px] font-bold leading-[22px] text-[#071323]">
                Party
              </label>

              <button
                type="button"
                onClick={() => setFilters({ ...filters, party_id: "" })}
                className="pr-1 text-[14px] font-normal leading-[18px] text-[#071323]"
              >
                Reset
              </button>
            </div>
            <select
              name="party_id"
              value={filters.party_id}
              onChange={handleChange}
              className="h-[47px] w-full rounded-[4px] border border-[#cbd3dc] bg-white px-[26px] text-[18px] font-normal text-[#8b8f96] outline-none"
            >
              <option value="">--Select--</option>

              {partiesList.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-[18px] font-bold leading-[22px] text-[#071323]">
              From Date
            </label>
            <Input
              type="date"
              name="from_date"
              value={filters.from_date}
              onChange={handleChange}
              className="h-[47px] rounded-[4px] border-[#cbd3dc] bg-white text-[18px] text-[#334155] shadow-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-[18px] font-bold leading-[22px] text-[#071323]">
              To Date
            </label>
            <Input
              type="date"
              name="to_date"
              value={filters.to_date}
              onChange={handleChange}
              className="h-[47px] rounded-[4px] border-[#cbd3dc] bg-white text-[18px] text-[#334155] shadow-none"
            />
          </div>
        </div>
      </div>

      <div className="rounded-[4px] border border-[#d9dee3] bg-white px-3 py-3 shadow-[0_2px_8px_rgba(0,0,0,0.15)]">
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
          {renderSodaTable("Gold", goldEntries, goldQty)}
          {renderSodaTable("Silver", silverEntries, silverQty)}
        </div>
      </div>
    </div>
  );
}

function SodaSection({
  title,
  tone,
  rows,
}: {
  title: string;
  tone: "gold" | "silver";
  rows: any[];
}) {
  const total = rows.reduce((s, r) => s + r.qty, 0);
  return (
    <Panel className="overflow-hidden p-0">
      <div
        className={`px-5 py-3 text-center text-base font-bold ${tone === "gold" ? "bg-amber-500/20 text-amber-900 dark:text-amber-200" : "bg-slate-500/20 text-slate-900 dark:text-slate-200"}`}
      >
        {title}
      </div>
      <PdfBar />
      <div className="px-5 py-2 text-xs font-semibold">
        Total Qty: <span className="text-primary">{formatNum(total)}</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-secondary/60 text-[11px] uppercase tracking-widest text-muted-foreground">
            <tr>
              <th className="px-3 py-3 text-left">Party</th>
              <th className="px-3 py-3 text-left">Date</th>
              <th className="px-3 py-3 text-right">Qty</th>
              <th className="px-3 py-3 text-left">Bill / Cash</th>
              <th className="px-3 py-3 text-right">Rate</th>
              <th className="px-3 py-3 text-right">MCX</th>
              <th className="px-3 py-3 text-left">Narration</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {rows.length === 0 ? (
              <tr>
                <td
                  colSpan={7}
                  className="bg-card px-4 py-10 text-center text-muted-foreground"
                >
                  No data available in table
                </td>
              </tr>
            ) : (
              rows.map((r) => (
                <tr key={r.id} className="bg-card hover:bg-accent/40">
                  <td className="px-3 py-3">{r.party}</td>
                  <td className="px-3 py-3">{r.date}</td>
                  <td className="px-3 py-3 text-right tabular-nums">{r.qty}</td>
                  <td className="px-3 py-3">Bill</td>
                  <td className="px-3 py-3 text-right tabular-nums">
                    {formatINR(r.rate)}
                  </td>
                  <td className="px-3 py-3 text-right tabular-nums">—</td>
                  <td className="px-3 py-3 text-muted-foreground">—</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      <div className="border-t border-border/60 px-5 py-3 text-xs text-muted-foreground">
        Showing {rows.length === 0 ? 0 : 1} to {rows.length} of {rows.length}{" "}
        entries
      </div>
    </Panel>
  );
}

export function BankContra() {
  const today = new Date().toISOString().split("T")[0];

  const [rows, setRows] = useState<any[]>([]);

  const [banksList, setBanksList] = useState<any[]>([]);

  const [filters, setFilters] = useState({
    date: "",
    from_id: "all",
    to_id: "all",
  });

  // FETCH BANKS
  const fetchBanks = async () => {
    try {
      const response = await api.get("/banks");

      setBanksList(response.data.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  // FETCH CONTRAS
  const fetchContra = async () => {
    try {
      const response = await api.get(
        `/bank-contras?date=${filters.date}&from_id=${filters.from_id}&to_id=${filters.to_id}`,
      );

      setRows(response.data.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchBanks();

    fetchContra();
  }, []);

  useEffect(() => {
    fetchContra();
  }, [filters]);

  // HANDLE FILTER CHANGE
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value,
    });
  };

  // DELETE
  const handleDelete = async (id: number) => {
    if (!confirm("Delete this bank contra?")) return;

    try {
      await api.delete(`/bank-contras/${id}`);

      fetchContra();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Bank Contra List"
        subtitle="Inter-account transfers between bank and cash."
        actions={
          <Link to="/bank-contra/new">
            <Button className="rounded-xl">
              <Plus className="mr-2 h-4 w-4" />
              Add New Bank Contra
            </Button>
          </Link>
        }
      />

      {/* FILTERS */}

      <Panel>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {/* DATE */}

          <Field label="Date">
            <Input
              type="date"
              name="date"
              value={filters.date}
              onChange={handleChange}
              className="h-11 rounded-xl"
            />
          </Field>

          {/* FROM */}

          <Field label="From" reset>
            <select
              name="from_id"
              value={filters.from_id}
              onChange={handleChange}
              className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm"
            >
              <option value="all">-- Select --</option>

              {banksList.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
          </Field>

          {/* TO */}

          <Field label="To" reset>
            <select
              name="to_id"
              value={filters.to_id}
              onChange={handleChange}
              className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm"
            >
              <option value="all">-- Select --</option>

              {banksList.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name}
                </option>
              ))}
            </select>
          </Field>
        </div>
      </Panel>

      {/* TABLE */}

      <Panel className="overflow-hidden p-0">
        <PdfBar />

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-secondary/60 text-[11px] uppercase tracking-widest text-muted-foreground">
              <tr>
                <th className="px-4 py-3 text-left">Action</th>

                <th className="px-4 py-3 text-left">Date</th>

                <th className="px-4 py-3 text-left">From</th>

                <th className="px-4 py-3 text-left">To</th>

                <th className="px-4 py-3 text-left">Narration</th>

                <th className="px-4 py-3 text-right">Amount</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-border/60">
              {rows.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-10 text-center text-muted-foreground"
                  >
                    No bank contra found
                  </td>
                </tr>
              ) : (
                rows.map((r) => (
                  <tr key={r.id} className="bg-card hover:bg-accent/40">
                    {/* ACTION */}

                    <td className="px-4 py-3">
                      <div className="flex gap-1.5">
                        <Link to={`/bank-contra/new?id=${r.id}`}>
                          <button className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary hover:bg-primary/20">
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                        </Link>

                        <button
                          onClick={() => handleDelete(r.id)}
                          className="flex h-8 w-8 items-center justify-center rounded-lg bg-destructive/10 text-destructive hover:bg-destructive/20"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>

                    {/* DATE */}

                    <td className="px-4 py-3">{r.date}</td>

                    {/* FROM */}

                    <td className="px-4 py-3 font-medium text-primary">
                      {r.from_bank?.name || "-"}
                    </td>

                    {/* TO */}

                    <td className="px-4 py-3 font-medium text-primary">
                      {r.to_bank?.name || "-"}
                    </td>

                    {/* NARRATION */}

                    <td className="px-4 py-3 text-muted-foreground">
                      {r.narration || "-"}
                    </td>

                    {/* AMOUNT */}

                    <td className="px-4 py-3 text-right tabular-nums font-semibold text-primary">
                      {formatINR(r.amount)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-border/60 px-5 py-3 text-xs text-muted-foreground">
          Showing 1 to {rows.length} of {rows.length} entries
        </div>
      </Panel>
    </div>
  );
}

export function BankContraNew() {
  const navigate = useNavigate();

  const [banks, setBanks] = useState<any[]>([]);

  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

  const [fromBank, setFromBank] = useState("");

  const [toBank, setToBank] = useState("");

  const [amount, setAmount] = useState("");

  const [narration, setNarration] = useState("");

  const [fromBalance, setFromBalance] = useState<any>(null);

  const [toBalance, setToBalance] = useState<any>(null);

  useEffect(() => {
    fetchBanks();
  }, []);

  // FETCH BANKS
  const fetchBanks = async () => {
    try {
      const res = await api.get("/banks");

      setBanks(res.data.data || res.data);
    } catch (err) {
      console.log(err);
    }
  };

  // FETCH FROM BALANCE
  const fetchFromBalance = async (id: any) => {
    try {
      const res = await api.get(`/bank-balance/${id}`);

      setFromBalance(res.data.balance);
    } catch (err) {
      console.log(err);
    }
  };

  // FETCH TO BALANCE
  const fetchToBalance = async (id: any) => {
    try {
      const res = await api.get(`/bank-balance/${id}`);

      setToBalance(res.data.balance);
    } catch (err) {
      console.log(err);
    }
  };

  // SAVE CONTRA
  const saveContra = async () => {
    try {
      await api.post("/bank-contras", {
        date,
        from_bank_id: fromBank,
        to_bank_id: toBank,
        amount,
        narration,
      });

      alert("Bank Contra Added Successfully");

      navigate("/bank-contra");
    } catch (err: any) {
      console.log(err);

      alert(err?.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Add New Bank Contra"
        subtitle="Move funds between bank or cash accounts."
        actions={
          <Link to="/bank-contra">
            <Button variant="outline" className="rounded-xl">
              Bank Contra List
            </Button>
          </Link>
        }
      />

      <Panel>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {/* DATE */}
          <Field label="Date *">
            <Input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="h-11 rounded-xl"
            />
          </Field>

          {/* FROM */}
          <Field label="From *" reset>
            <select
              value={fromBank}
              onChange={(e) => {
                setFromBank(e.target.value);

                fetchFromBalance(e.target.value);
              }}
              className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm"
            >
              <option value="">-- Select --</option>

              {banks.map((bank) => (
                <option key={bank.id} value={bank.id}>
                  {bank.name}
                </option>
              ))}
            </select>
          </Field>

          {/* TO */}
          <Field label="To *" reset>
            <select
              value={toBank}
              onChange={(e) => {
                setToBank(e.target.value);

                fetchToBalance(e.target.value);
              }}
              className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm"
            >
              <option value="">-- Select --</option>

              {banks.map((bank) => (
                <option key={bank.id} value={bank.id}>
                  {bank.name}
                </option>
              ))}
            </select>
          </Field>

          {/* AMOUNT */}
          <Field label="Amount *">
            <Input
              type="number"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="h-11 rounded-xl"
            />
          </Field>
        </div>

        {/* NARRATION */}
        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
          <Field label="Narration">
            <textarea
              value={narration}
              onChange={(e) => setNarration(e.target.value)}
              className="min-h-[110px] w-full rounded-xl border border-border bg-background px-3 py-2 text-sm"
            />
          </Field>

          {/* SAVE BUTTON */}
          <div className="flex items-end">
            <Button onClick={saveContra} className="h-11 rounded-xl px-8">
              Save
            </Button>
          </div>
        </div>

        {/* BALANCES */}
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* FROM BALANCE */}
          <div className="rounded-2xl border border-border/60 bg-secondary/30 p-4">
            <div className="text-[11px] font-bold uppercase tracking-widest text-primary">
              Selected From Cash/Bank Balance
            </div>

            <div className="mt-1 text-sm text-muted-foreground">
              ₹{fromBalance || 0}
            </div>
          </div>

          {/* TO BALANCE */}
          <div className="rounded-2xl border border-border/60 bg-secondary/30 p-4">
            <div className="text-[11px] font-bold uppercase tracking-widest text-primary">
              Selected To Cash/Bank Balance
            </div>

            <div className="mt-1 text-sm text-muted-foreground">
              ₹{toBalance || 0}
            </div>
          </div>
        </div>
      </Panel>
    </div>
  );
}

export function Havaalo() {
  const [rows, setRows] = useState<any[]>([]);
  const [partyOptions, setPartyOptions] = useState<any[]>([]);
  const [dateFilter, setDateFilter] = useState("");
  const [fromFilter, setFromFilter] = useState("");
  const [toFilter, setToFilter] = useState("");

  // FETCH DATA
  const fetchHavaalo = async () => {
    try {
      const response = await api.get("/havaalos");

      setRows(response.data.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchParties = async () => {
    try {
      const response = await api.get("/parties");

      setPartyOptions(response.data.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  // LOAD
  useEffect(() => {
    fetchHavaalo();
    fetchParties();
  }, []);

  // DELETE
  const handleDelete = async (id: number) => {
    const confirmDelete = window.confirm("Delete this havaalo?");

    if (!confirmDelete) return;

    try {
      await api.delete(`/havaalos/${id}`);

      fetchHavaalo();
    } catch (error) {
      console.log(error);
    }
  };

  const toInputDate = (value?: string) => {
    if (!value) return "";

    if (/^\d{4}-\d{2}-\d{2}/.test(value)) {
      return value.slice(0, 10);
    }

    if (/^\d{2}-\d{2}-\d{4}$/.test(value)) {
      const [day, month, year] = value.split("-");
      return `${year}-${month}-${day}`;
    }

    return value;
  };

  const formatDate = (value?: string) => {
    const inputDate = toInputDate(value);
    if (!inputDate || !/^\d{4}-\d{2}-\d{2}$/.test(inputDate)) return value || "-";

    const [year, month, day] = inputDate.split("-");
    return `${day}-${month}-${year}`;
  };

  const formatPlainNumber = (value: string | number) => {
    const numberValue = Number(value || 0);

    if (!Number.isFinite(numberValue)) return "0";

    return numberValue.toLocaleString("en-IN", {
      maximumFractionDigits: 3,
      minimumFractionDigits: 0,
      useGrouping: false,
    });
  };

  const filteredRows = rows.filter((row) => {
    const rowDate = toInputDate(row.date);
    const fromId = String(row.from_party_id ?? row.from_party?.id ?? "");
    const toId = String(row.to_party_id ?? row.to_party?.id ?? "");

    return (
      (!dateFilter || rowDate === dateFilter) &&
      (!fromFilter || fromId === fromFilter) &&
      (!toFilter || toId === toFilter)
    );
  });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Havaalo"
        subtitle="Settlement and adjustment entries."
        actions={
          <Link to="/havaalo/new">
            <Button className="rounded-xl">
              <Plus className="mr-2 h-4 w-4" />
              New Havaalo
            </Button>
          </Link>
        }
      />

      <Panel>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Field label="Date">
            <Input
              type="date"
              value={dateFilter}
              onChange={(event) => setDateFilter(event.target.value)}
              className="h-11 rounded-xl"
            />
          </Field>

          <Field label="From">
            <div className="space-y-2">
              <select
                value={fromFilter}
                onChange={(event) => setFromFilter(event.target.value)}
                className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm"
              >
                <option value="">--Select--</option>
                {partyOptions.map((party) => (
                  <option key={party.id} value={party.id}>
                    {party.name}
                  </option>
                ))}
              </select>
              <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setFromFilter("")}
                  className="text-xs font-semibold text-primary hover:text-primary/80"
              >
                Reset
              </button>
            </div>
          </div>
          </Field>

          <Field label="To">
            <div className="space-y-2">
              <select
                value={toFilter}
                onChange={(event) => setToFilter(event.target.value)}
                className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm"
              >
                <option value="">--Select--</option>
                {partyOptions.map((party) => (
                  <option key={party.id} value={party.id}>
                    {party.name}
                  </option>
                ))}
              </select>
              <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setToFilter("")}
                  className="text-xs font-semibold text-primary hover:text-primary/80"
              >
                Reset
              </button>
            </div>
          </div>
          </Field>
        </div>
      </Panel>

      <Panel className="overflow-hidden p-0">
        <PdfBar />

        <div className="overflow-x-auto">
          <table className="w-full min-w-[980px] text-sm">
            <thead className="bg-secondary/60 text-[11px] uppercase tracking-widest text-muted-foreground">
                <tr>
                <th className="px-4 py-3 text-left">
                    Action
                  </th>
                <th className="px-4 py-3 text-left">
                    Date
                  </th>
                <th className="px-4 py-3 text-left">
                    From
                  </th>
                <th className="px-4 py-3 text-left">
                    To
                  </th>
                <th className="px-4 py-3 text-right">
                    Gold
                  </th>
                <th className="px-4 py-3 text-right">
                    Silver
                  </th>
                <th className="px-4 py-3 text-right">
                    Amount
                  </th>
                </tr>
              </thead>

            <tbody className="divide-y divide-border/60">
                {filteredRows.length === 0 ? (
                  <tr>
                    <td
                      colSpan={7}
                    className="px-4 py-10 text-center text-muted-foreground"
                    >
                      No Havaalo Found
                    </td>
                  </tr>
                ) : (
                  filteredRows.map((r) => (
                  <tr key={r.id} className="bg-card hover:bg-accent/40">
                    <td className="px-4 py-3">
                      <div className="flex gap-1.5">
                          <Link to={`/havaalo/new?id=${r.id}`}>
                          <button className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary hover:bg-primary/20">
                            <Pencil className="h-3.5 w-3.5" />
                            </button>
                          </Link>

                          <button
                            type="button"
                            onClick={() => handleDelete(r.id)}
                          className="flex h-8 w-8 items-center justify-center rounded-lg bg-destructive/10 text-destructive hover:bg-destructive/20"
                          >
                          <X className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    <td className="px-4 py-3">
                        {formatDate(r.date)}
                      </td>
                    <td className="px-4 py-3 font-medium">
                        {r.from_party?.name || "-"}
                      </td>
                    <td className="px-4 py-3 font-medium">
                        {r.to_party?.name || "-"}
                      </td>
                    <td className="px-4 py-3 text-right font-semibold text-yellow-500">
                        {formatPlainNumber(r.gold)}
                      </td>
                    <td className="px-4 py-3 text-right font-semibold text-slate-300">
                        {formatPlainNumber(r.silver)}
                      </td>
                    <td className="px-4 py-3 text-right font-semibold text-primary">
                        {formatPlainNumber(r.amount)}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
        </div>

        <div className="border-t border-border/60 px-5 py-3 text-xs text-muted-foreground">
          Showing {filteredRows.length === 0 ? 0 : 1} to{" "}
          {filteredRows.length} of {filteredRows.length} entries
        </div>
      </Panel>
    </div>
  );
}

export function HavaaloNew() {
  const navigate = useNavigate();

  const [partiesList, setPartiesList] = useState<any[]>([]);

  const query = new URLSearchParams(window.location.search);

  const editId = query.get("id");

  const [loading, setLoading] = useState(false);

  const [fromBalance, setFromBalance] = useState<any>(null);

  const [toBalance, setToBalance] = useState<any>(null);

  const [form, setForm] = useState({
    date: new Date().toISOString().split("T")[0],

    from_party_id: "",

    to_party_id: "",

    gold: "",

    silver: "",

    amount: "",

    description: "",
  });

  // =====================================
  // FETCH PARTIES
  // =====================================

  const fetchParties = async () => {
    try {
      const response = await api.get("/parties");

      setPartiesList(response.data.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  // =====================================
  // FETCH PARTY BALANCE
  // =====================================

  const fetchPartyBalance = async (id: any, type: "from" | "to") => {
    if (!id) return;

    try {
      const response = await api.get(`/parties/${id}`);

      const party = response.data.data;

      const balance = {
        gold: Number(party?.gold_balance || 0),
        silver: Number(party?.silver_balance || 0),
        cash: Number(party?.cash_balance || 0),
      };

      if (type === "from") {
        setFromBalance(balance);
      } else {
        setToBalance(balance);
      }
    } catch (error) {
      console.log(error);
    }
  };

  // =====================================
  // FETCH SINGLE
  // =====================================

  const fetchSingle = async () => {
    if (!editId) return;

    try {
      const response = await api.get(`/havaalos/${editId}`);

      const data = response.data.data;

      setForm({
        date: data.date || "",

        from_party_id: data.from_party_id?.toString() || "",

        to_party_id: data.to_party_id?.toString() || "",

        gold: data.gold?.toString() || "",

        silver: data.silver?.toString() || "",

        amount: data.amount?.toString() || "",

        description: data.description || "",
      });

      fetchPartyBalance(data.from_party_id, "from");

      fetchPartyBalance(data.to_party_id, "to");
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchParties();

    fetchSingle();
  }, []);

  // =====================================
  // HANDLE CHANGE
  // =====================================

  const handleChange = (e: any) => {
    setForm({
      ...form,

      [e.target.name]: e.target.value,
    });
  };

  // =====================================
  // SAVE
  // =====================================

  const handleSave = async () => {
    if (!form.from_party_id) {
      alert("Select From Party");

      return;
    }

    if (!form.to_party_id) {
      alert("Select To Party");

      return;
    }

    if (form.from_party_id === form.to_party_id) {
      alert("From and To Party cannot be same");

      return;
    }

    try {
      setLoading(true);

      // EDIT
      if (editId) {
        await api.put(`/havaalos/${editId}`, form);

        alert("Havaalo Updated Successfully");
      }

      // CREATE
      else {
        await api.post("/havaalos", form);

        alert("Havaalo Added Successfully");
      }

      navigate("/havaalo");
    } catch (error: any) {
      console.log(error);

      alert(error?.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* HEADER */}

      <PageHeader
        title={editId ? "Edit Havaalo" : "Add New Havaalo"}
        subtitle="Settlement and adjustment entries."
        actions={
          <Link to="/havaalo">
            <Button className="rounded-xl">Havaalo List</Button>
          </Link>
        }
      />

      {/* FORM PANEL */}

      <Panel>
        {/* FIRST ROW */}

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {/* DATE */}

          <Field label="Date *">
            <Input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              className="h-11 rounded-xl"
            />
          </Field>

          {/* FROM */}

          <Field label="From *" reset>
            <select
              name="from_party_id"
              value={form.from_party_id}
              onChange={(e) => {
                handleChange(e);

                fetchPartyBalance(e.target.value, "from");
              }}
              className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm"
            >
              <option value="">-- Select --</option>

              {partiesList.map((party) => (
                <option key={party.id} value={party.id}>
                  {party.name}
                </option>
              ))}
            </select>
          </Field>

          {/* TO */}

          <Field label="To *" reset>
            <select
              name="to_party_id"
              value={form.to_party_id}
              onChange={(e) => {
                handleChange(e);

                fetchPartyBalance(e.target.value, "to");
              }}
              className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm"
            >
              <option value="">-- Select --</option>

              {partiesList.map((party) => (
                <option key={party.id} value={party.id}>
                  {party.name}
                </option>
              ))}
            </select>
          </Field>

          <div />
        </div>

        {/* SECOND ROW */}

        <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {/* GOLD */}

          <Field label="Gold" className="lg:col-span-2">
            <Input
              type="number"
              step="0.001"
              name="gold"
              value={form.gold}
              onChange={handleChange}
              className="h-11 rounded-xl"
            />
          </Field>

          {/* SILVER */}

          <Field label="Silver" className="lg:col-span-2">
            <Input
              type="number"
              step="0.001"
              name="silver"
              value={form.silver}
              onChange={handleChange}
              className="h-11 rounded-xl"
            />
          </Field>

          {/* AMOUNT */}

          <Field label="Amount" className="lg:col-span-2">
            <Input
              type="number"
              name="amount"
              value={form.amount}
              onChange={handleChange}
              className="h-11 rounded-xl"
            />
          </Field>

          {/* NARRATION */}

          <Field label="Narration" className="lg:col-span-6">
            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              className="min-h-[70px] w-full rounded-xl border border-border bg-background px-3 py-2 text-sm"
            />
          </Field>
        </div>

        {/* SAVE BUTTON */}

        <div className="mt-6 flex justify-end">
          <Button
            onClick={handleSave}
            disabled={loading}
            className="rounded-xl px-10"
          >
            {loading ? "Saving..." : editId ? "Update" : "Save"}
          </Button>
        </div>

        {/* BALANCES */}

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {/* FROM */}

          {/* FROM PARTY BALANCE */}

          <div className="rounded-2xl border border-border/60 bg-secondary/30 p-5">
            <div className="text-[11px] font-bold uppercase tracking-widest text-primary">
              Selected From Party Balance
            </div>

            {fromBalance ? (
              <div className="mt-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Cash</span>

                  <span className="font-bold text-primary">
                    ₹{formatINR(fromBalance.cash)}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Gold</span>

                  <span className="font-bold text-yellow-500">
                    {formatNum(fromBalance.gold)} g
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Silver</span>

                  <span className="font-bold text-slate-300">
                    {formatNum(fromBalance.silver)} g
                  </span>
                </div>
              </div>
            ) : (
              <div className="mt-2 text-sm text-muted-foreground">—</div>
            )}
          </div>

          {/* TO PARTY BALANCE */}

          <div className="rounded-2xl border border-border/60 bg-secondary/30 p-5">
            <div className="text-[11px] font-bold uppercase tracking-widest text-primary">
              Selected To Party Balance
            </div>

            {toBalance ? (
              <div className="mt-4 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Cash</span>

                  <span className="font-bold text-primary">
                    ₹{formatINR(toBalance.cash)}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Gold</span>

                  <span className="font-bold text-yellow-500">
                    {formatNum(toBalance.gold)} g
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Silver</span>

                  <span className="font-bold text-slate-300">
                    {formatNum(toBalance.silver)} g
                  </span>
                </div>
              </div>
            ) : (
              <div className="mt-2 text-sm text-muted-foreground">—</div>
            )}
          </div>
        </div>
      </Panel>
    </div>
  );
}

// ============================================================
// Rani / Rupu — Add New + List
// ============================================================

export function StockPage({ kind }: { kind: "Rani" | "Rupu" }) {
  const [rows, setRows] = useState<any[]>([]);

  // FETCH DATA
  const fetchData = async () => {
    try {
      const endpoint = kind === "Rani" ? "/ranis" : "/rupus";

      const response = await api.get(endpoint);

      console.log("STOCK RESPONSE =", response.data);

      setRows(
        Array.isArray(response.data.data)
          ? response.data.data
          : response.data.data?.data || [],
      );
    } catch (error) {
      console.log(error);

      setRows([]);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // DELETE
  const handleDelete = async (id: number) => {
    const confirmDelete = window.confirm(`Delete this ${kind}?`);

    if (!confirmDelete) return;

    try {
      const endpoint = kind === "Rani" ? `/ranis/${id}` : `/rupus/${id}`;

      await api.delete(endpoint);

      fetchData();
    } catch (error) {
      console.log(error);

      alert("Delete failed");
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={`${kind} List`}
        subtitle={`All ${kind.toLowerCase()} entries.`}
        actions={
          <Link to={kind === "Rani" ? "/rani/new" : "/rupu/new"}>
            <Button className="rounded-xl">
              <Plus className="mr-2 h-4 w-4" />
              Add New {kind}
            </Button>
          </Link>
        }
      />

      <Panel className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-secondary/60 text-[11px] uppercase tracking-widest text-muted-foreground">
              <tr>
                <th className="px-4 py-3 text-left">Action</th>

                <th className="px-4 py-3 text-left">Date</th>

                <th className="px-4 py-3 text-left">Party</th>

                <th className="px-4 py-3 text-right">Total Gross</th>

                <th className="px-4 py-3 text-right">Total Fine</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-border/60">
              {rows.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-10 text-center text-muted-foreground"
                  >
                    No Data Found
                  </td>
                </tr>
              ) : (
                rows.map((r) => (
                  <tr key={r.id} className="bg-card hover:bg-accent/40">
                    {/* ACTION */}

                    <td className="px-4 py-3">
                      <div className="flex gap-1.5">
                        {/* EDIT */}

                        <Link
                          to={
                            kind === "Rani"
                              ? `/rani/new?id=${r.id}`
                              : `/rupu/new?id=${r.id}`
                          }
                        >
                          <button className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary hover:bg-primary/20">
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                        </Link>

                        {/* DELETE */}

                        <button
                          onClick={() => handleDelete(r.id)}
                          className="flex h-8 w-8 items-center justify-center rounded-lg bg-destructive/10 text-destructive hover:bg-destructive/20"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>

                    {/* DATE */}

                    <td className="px-4 py-3">{r.date}</td>

                    {/* PARTY */}

                    <td className="px-4 py-3">
                      <span className="font-semibold text-primary">
                        {r.party?.name || "-"}
                      </span>
                    </td>

                    {/* GROSS */}

                    <td className="px-4 py-3 text-right tabular-nums">
                      {Number(r.total_gross || 0).toFixed(2)}
                    </td>

                    {/* FINE */}

                    <td className="px-4 py-3 text-right tabular-nums">
                      {Number(r.total_fine || 0).toFixed(2)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* FOOTER */}

        <div className="border-t border-border/60 px-5 py-3 text-xs text-muted-foreground">
          Showing 1 to {rows.length} of {rows.length} entries
        </div>
      </Panel>
    </div>
  );
}

export function StockNewPage({ kind }: { kind: "Rani" | "Rupu" }) {
  const isGold = kind === "Rani";

  const navigate = useNavigate();

  const query = new URLSearchParams(window.location.search);

  const editId = query.get("id");

  const [loading, setLoading] = useState(false);

  const [partiesList, setPartiesList] = useState<any[]>([]);

  const [banksList, setBanksList] = useState<any[]>([]);

  const [form, setForm] = useState({
    date: new Date().toISOString().split("T")[0],

    party_id: "",
    bank_id: "",

    gold: "",
    gold_qty: "",
    gold_rate: "",
    gold_rate_amount: "",

    amount: "",
    badlo: "",
    narration: "",
  });

  const [itemForm, setItemForm] = useState({
    gross: "",
    touch: "",
    fine: "",
    narration: "",
  });

  const [items, setItems] = useState<any[]>([]);

  // =====================================
  // FETCH DATA
  // =====================================

  useEffect(() => {
    fetchParties();

    fetchBanks();

    fetchSingle();
  }, []);

  const fetchParties = async () => {
    try {
      const response = await api.get("/parties");

      setPartiesList(response.data.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchBanks = async () => {
    try {
      const response = await api.get("/banks");

      setBanksList(response.data.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  // =====================================
  // FETCH SINGLE
  // =====================================

  const fetchSingle = async () => {
    if (!editId) return;

    try {
      const endpoint =
        kind === "Rani" ? `/ranis/${editId}` : `/rupus/${editId}`;

      const response = await api.get(endpoint);

      const data = response.data.data;

      // MAIN FORM
      setForm({
        date: data.date || "",

        party_id: data.party_id?.toString() || "",

        bank_id: data.bank_id?.toString() || "",

        gold: data.gold?.toString() || "",

        gold_qty: data.gold_qty?.toString() || "",

        gold_rate: data.gold_rate?.toString() || "",

        gold_rate_amount: data.gold_rate_amount?.toString() || "",

        amount: data.amount?.toString() || "",

        badlo: data.badlo?.toString() || "",

        narration: data.narration || "",
      });

      // LINE ITEMS
      setItems(
        (data.items || []).map((item: any) => ({
          gross: item.gross?.toString() || "",

          touch: item.touch?.toString() || "",

          fine: item.fine?.toString() || "",

          narration: item.narration || "",
        })),
      );
    } catch (error) {
      console.log(error);
    }
  };

  // =====================================
  // AUTO GOLD RATE AMOUNT
  // =====================================

  useEffect(() => {
    const qty = Number(form.gold_qty || 0);

    const rate = Number(form.gold_rate || 0);

    const amount = (qty * rate).toFixed(2);

    setForm((prev) => ({
      ...prev,
      gold_rate_amount: amount,
    }));
  }, [form.gold_qty, form.gold_rate]);

  // =====================================
  // AUTO FINE
  // =====================================

  useEffect(() => {
    const gross = Number(itemForm.gross || 0);

    const touch = Number(itemForm.touch || 0);

    const fine = Number((gross * touch) / 100).toFixed(2);

    setItemForm((prev) => ({
      ...prev,
      fine,
    }));
  }, [itemForm.gross, itemForm.touch]);

  // =====================================
  // HANDLE FORM
  // =====================================

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // =====================================
  // HANDLE ITEM
  // =====================================

  const handleItemChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setItemForm({
      ...itemForm,
      [e.target.name]: e.target.value,
    });
  };

  // =====================================
  // ADD LINE ITEM
  // =====================================

  const addLineItem = () => {
    if (!itemForm.gross || !itemForm.touch) {
      alert("Enter Gross and Touch");

      return;
    }

    setItems([...items, itemForm]);

    setItemForm({
      gross: "",
      touch: "",
      fine: "",
      narration: "",
    });
  };

  // =====================================
  // REMOVE LINE ITEM
  // =====================================

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };

  // =====================================
  // TOTALS
  // =====================================

  const totalGross = items.reduce(
    (sum, item) => sum + Number(item.gross || 0),
    0,
  );

  const totalFine = items.reduce(
    (sum, item) => sum + Number(item.fine || 0),
    0,
  );

  const selectedParty = partiesList.find(
    (party) => String(party.id) === String(form.party_id),
  );

  const selectedBank = banksList.find(
    (bank) => String(bank.id) === String(form.bank_id),
  );

  // =====================================
  // SAVE / UPDATE
  // =====================================

  const handleSave = async () => {
    if (!form.party_id) {
      alert("Select Party");

      return;
    }

    if (items.length === 0) {
      alert("Add at least one item");

      return;
    }

    try {
      setLoading(true);

      const payload = {
        ...form,

        items,
      };

      // DYNAMIC ENDPOINT
      const endpoint = kind === "Rani" ? "/ranis" : "/rupus";

      // =====================================
      // UPDATE
      // =====================================

      if (editId) {
        await api.put(`${endpoint}/${editId}`, payload);

        alert(`${kind} Updated Successfully`);
      }

      // =====================================
      // CREATE
      // =====================================
      else {
        await api.post(endpoint, payload);

        alert(`${kind} Added Successfully`);
      }

      // REDIRECT
      navigate(kind === "Rani" ? "/rani" : "/rupu");
    } catch (error: any) {
      console.log(error);

      alert(error?.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="reference-report-page -m-6 min-h-screen bg-[#f3f5f8] p-5 text-[#071323]">
      <div className="mb-4 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <h1 className="text-[34px] font-normal leading-tight tracking-normal">
          {editId ? `Edit ${kind}` : `Add New ${kind}`}
        </h1>

        <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 lg:w-auto lg:flex lg:gap-5">
          <Button
            type="button"
            onClick={() => navigate("/transaction")}
            className="h-[47px] w-full rounded-[4px] bg-[#007bff] px-4 text-white hover:bg-[#0069d9] lg:w-auto"
          >
            Go To Transaction
          </Button>
          <Button
            type="button"
            onClick={() => navigate(kind === "Rani" ? "/rani" : "/rupu")}
            className="h-[47px] w-full rounded-[4px] bg-[#007bff] px-4 text-white hover:bg-[#0069d9] lg:w-auto"
          >
            {kind} List
          </Button>
        </div>
      </div>

      <div className="rounded-[4px] border border-[#d9dee3] bg-white px-3 py-[18px] shadow-[0_2px_8px_rgba(0,0,0,0.15)]">
        <div className="grid grid-cols-1 gap-x-[18px] gap-y-[10px] md:grid-cols-2 xl:grid-cols-[minmax(180px,240px)_minmax(260px,496px)_minmax(180px,240px)_minmax(180px,240px)_minmax(180px,240px)_minmax(180px,240px)]">
          <div>
            <label className="mb-1 block">Date<span className="text-destructive">*</span></label>
            <Input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              className="h-[47px] rounded-[4px] border-[#cbd3dc] bg-white"
            />
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between">
              <label>Party<span className="text-destructive">*</span></label>
              <button
                type="button"
                onClick={() => setForm({ ...form, party_id: "" })}
                className="text-xs font-semibold text-primary"
              >
                Reset
              </button>
            </div>
            <select
              name="party_id"
              value={form.party_id}
              onChange={handleChange}
              className="h-[47px] w-full rounded-[4px] border border-[#cbd3dc] bg-white px-6 text-sm outline-none"
            >
              <option value="">--Select--</option>
              {partiesList.map((party) => (
                <option key={party.id} value={party.id}>
                  {party.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block">{isGold ? "Gold" : "Silver"}</label>
            <Input
              name="gold"
              value={form.gold}
              onChange={handleChange}
              className="h-[47px] rounded-[4px] border-[#cbd3dc] bg-white"
            />
          </div>

          <div>
            <label className="mb-1 block">{isGold ? "Gold Qty" : "Silver Qty"}</label>
            <Input
              name="gold_qty"
              value={form.gold_qty}
              onChange={handleChange}
              className="h-[47px] rounded-[4px] border-[#cbd3dc] bg-white"
            />
          </div>

          <div>
            <label className="mb-1 block">{isGold ? "Gold Rate" : "Silver Rate"}</label>
            <Input
              name="gold_rate"
              value={form.gold_rate}
              onChange={handleChange}
              className="h-[47px] rounded-[4px] border-[#cbd3dc] bg-white"
            />
          </div>

          <div>
            <label className="mb-1 block">{isGold ? "Gold Rate Amount" : "Silver Rate Amount"}</label>
            <Input
              value={form.gold_rate_amount}
              disabled
              className="h-[47px] rounded-[4px] border-[#cbd3dc] bg-secondary/50"
            />
          </div>

          <div className="md:col-span-2 xl:col-span-2">
            <div className="mb-1 flex items-center justify-between">
              <label>Cash/Bank</label>
              <button
                type="button"
                onClick={() => setForm({ ...form, bank_id: "" })}
                className="text-xs font-semibold text-primary"
              >
                Reset
              </button>
            </div>
            <select
              name="bank_id"
              value={form.bank_id}
              onChange={handleChange}
              className="h-[47px] w-full rounded-[4px] border border-[#cbd3dc] bg-white px-6 text-sm outline-none"
            >
              <option value="">--Select--</option>
              {banksList.map((bank) => (
                <option key={bank.id} value={bank.id}>
                  {bank.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block">Amount</label>
            <Input
              name="amount"
              value={form.amount}
              onChange={handleChange}
              className="h-[47px] rounded-[4px] border-[#cbd3dc] bg-white"
            />
          </div>

          <div>
            <label className="mb-1 block">Badlo</label>
            <Input
              name="badlo"
              value={form.badlo}
              onChange={handleChange}
              className="h-[47px] rounded-[4px] border-[#cbd3dc] bg-white"
            />
          </div>

          <div className="md:col-span-2 xl:col-span-2">
            <label className="mb-1 block">Narration</label>
            <textarea
              name="narration"
              value={form.narration}
              onChange={handleChange}
              className="min-h-[75px] w-full rounded-[4px] border border-[#cbd3dc] bg-white px-3 py-2 text-sm"
            />
          </div>

          <div className="flex items-end md:col-span-2 xl:col-span-1">
            <Button
              type="button"
              onClick={handleSave}
              disabled={loading}
              className="h-[47px] w-full rounded-[4px] bg-[#007bff] px-5 text-white hover:bg-[#0069d9] xl:w-auto"
            >
              {loading ? "Please Wait..." : editId ? "Update" : "Save"}
            </Button>
          </div>

          <div className="font-bold text-primary md:col-span-2 xl:col-span-3">
            Selected Party Balance :
            <span className="ml-2 text-foreground">
              {selectedParty ? selectedParty.name : ""}
            </span>
          </div>

          <div className="font-bold md:col-span-2 xl:col-span-3">
            Selected Cash/Bank :
            <span className="ml-2 text-primary">
              {selectedBank ? selectedBank.name : ""}
            </span>
          </div>
        </div>

        <div className="mt-7 font-bold">Lineitems :</div>

        <div className="mt-2 grid grid-cols-1 gap-x-[18px] gap-y-[10px] md:grid-cols-2 xl:grid-cols-[minmax(180px,234px)_minmax(180px,234px)_minmax(180px,234px)_minmax(260px,360px)_80px]">
          <div className="md:col-span-2 xl:col-span-1">
            <label className="mb-1 block">{kind} Gross <span className="text-destructive">*</span></label>
            <Input
              name="gross"
              value={itemForm.gross}
              onChange={handleItemChange}
              className="h-[47px] rounded-[4px] border-[#cbd3dc] bg-white"
            />
          </div>

          <div>
            <label className="mb-1 block">Touch <span className="text-destructive">*</span></label>
            <Input
              name="touch"
              value={itemForm.touch}
              onChange={handleItemChange}
              className="h-[47px] rounded-[4px] border-[#cbd3dc] bg-white"
            />
          </div>

          <div>
            <label className="mb-1 block">Fine</label>
            <Input
              value={itemForm.fine}
              disabled
              className="h-[47px] rounded-[4px] border-[#cbd3dc] bg-secondary/50"
            />
          </div>

          <div>
            <label className="mb-1 block">Narration</label>
            <textarea
              name="narration"
              value={itemForm.narration}
              onChange={handleItemChange}
              className="min-h-[74px] w-full rounded-[4px] border border-[#cbd3dc] bg-white px-3 py-2 text-sm"
            />
          </div>

          <div className="flex items-center md:col-span-2 xl:col-span-1">
            <Button
              type="button"
              onClick={addLineItem}
              className="h-[47px] w-full rounded-[4px] bg-[#007bff] px-5 text-white hover:bg-[#0069d9] xl:w-auto"
            >
              Add
            </Button>
          </div>
        </div>

        <div className="mt-8 overflow-x-auto px-3">
          <table className="w-full min-w-[1100px] border-collapse bg-white text-sm">
            <tbody>
              <tr className="font-bold">
                <td className="w-[125px] border border-[#d7dde3] px-3 py-[12px]" />
                <td className="w-[255px] border border-[#d7dde3] px-3 py-[12px]">
                  Pending
                </td>
                <td className="w-[205px] border border-[#d7dde3] px-3 py-[12px] text-right">
                  {totalGross.toFixed(2)}
                </td>
                <td className="w-[165px] border border-[#d7dde3] px-3 py-[12px]" />
                <td className="border border-[#d7dde3] px-3 py-[12px]" />
                <td className="w-[290px] border border-[#d7dde3] px-3 py-[12px]" />
              </tr>

              <tr className="font-bold">
                <td className="border border-[#d7dde3] px-3 py-[12px]">Action</td>
                <td className="border border-[#d7dde3] px-3 py-[12px]">{kind}</td>
                <td className="border border-[#d7dde3] px-3 py-[12px]">Touch</td>
                <td className="border border-[#d7dde3] px-3 py-[12px]">Fine</td>
                <td className="border border-[#d7dde3] px-3 py-[12px]">
                  Fine (After Badlo)
                </td>
                <td className="border border-[#d7dde3] px-3 py-[12px]">
                  Narration
                </td>
              </tr>

              {items.map((item, index) => (
                <tr key={index}>
                  <td className="border border-[#d7dde3] px-3 py-[12px]">
                    <button
                      type="button"
                      onClick={() => removeItem(index)}
                      className="text-destructive"
                    >
                      Remove
                    </button>
                  </td>
                  <td className="border border-[#d7dde3] px-3 py-[12px]">
                    {item.gross}
                  </td>
                  <td className="border border-[#d7dde3] px-3 py-[12px]">
                    {item.touch}
                  </td>
                  <td className="border border-[#d7dde3] px-3 py-[12px]">
                    {item.fine}
                  </td>
                  <td className="border border-[#d7dde3] px-3 py-[12px]">
                    {Number(item.fine || 0) - Number(form.badlo || 0)}
                  </td>
                  <td className="border border-[#d7dde3] px-3 py-[12px]">
                    {item.narration}
                  </td>
                </tr>
              ))}

              <tr className="font-bold">
                <td className="border border-[#d7dde3] px-3 py-[12px]">Total</td>
                <td className="border border-[#d7dde3] px-3 py-[12px] text-right">
                  {totalGross.toFixed(0)}
                </td>
                <td className="border border-[#d7dde3] px-3 py-[12px]" />
                <td className="border border-[#d7dde3] px-3 py-[12px]" />
                <td className="border border-[#d7dde3] px-3 py-[12px] text-right">
                  {totalFine.toFixed(0)}
                </td>
                <td className="border border-[#d7dde3] px-3 py-[12px]" />
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// RANI TRANSFER
// ============================================================

// ============================================================
// RANI TRANSFER
// ============================================================

export function RaniTransferPage() {
  const [rows, setRows] = useState<any[]>([]);

  // FETCH
  const fetchTransfers = async () => {
    try {
      const response = await api.get("/rani-transfers");

      setRows(response.data.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  // LOAD
  useEffect(() => {
    fetchTransfers();
  }, []);

  // DELETE
  const handleDelete = async (id: number) => {
    const confirmDelete = window.confirm("Delete this transfer?");

    if (!confirmDelete) return;

    try {
      await api.delete(`/rani-transfers/${id}`);

      fetchTransfers();
    } catch (error) {
      console.log(error);

      alert("Delete failed");
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Rani Transfer"
        subtitle="Transfer gold balances between parties."
        actions={
          <Link to="/rani-transfer/new">
            <Button className="rounded-xl">
              <Plus className="mr-2 h-4 w-4" />
              Add New Transfer
            </Button>
          </Link>
        }
      />

      <Panel className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-secondary/60 text-[11px] uppercase tracking-widest text-muted-foreground">
              <tr>
                <th className="px-4 py-3 text-left">Action</th>

                <th className="px-4 py-3 text-left">Date</th>

                <th className="px-4 py-3 text-left">Transfer To</th>

                <th className="px-4 py-3 text-right">Total Gross</th>

                <th className="px-4 py-3 text-right">Total Fine</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-border/60">
              {rows.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-10 text-center text-muted-foreground"
                  >
                    No Transfer Found
                  </td>
                </tr>
              ) : (
                rows.map((r) => (
                  <tr key={r.id} className="bg-card hover:bg-accent/40">
                    {/* ACTION */}

                    <td className="px-4 py-3">
                      <div className="flex gap-1.5">
                        <button className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary hover:bg-primary/20">
                          <Pencil className="h-3.5 w-3.5" />
                        </button>

                        <button
                          onClick={() => handleDelete(r.id)}
                          className="flex h-8 w-8 items-center justify-center rounded-lg bg-destructive/10 text-destructive hover:bg-destructive/20"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>

                    {/* DATE */}

                    <td className="px-4 py-3">{r.date}</td>

                    {/* PARTY */}

                    <td className="px-4 py-3 font-semibold text-primary">
                      {r.party?.name || "-"}
                    </td>

                    {/* GROSS */}

                    <td className="px-4 py-3 text-right">
                      {Number(r.total_gross || 0).toFixed(3)}
                    </td>

                    {/* FINE */}

                    <td className="px-4 py-3 text-right">
                      {Number(r.total_fine || 0).toFixed(3)}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </Panel>
    </div>
  );
}

export function RaniTransferNewPage() {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  const [partiesList, setPartiesList] = useState<any[]>([]);

  const [pendingRows, setPendingRows] = useState<any[]>([]);

  const [selectedRows, setSelectedRows] = useState<any[]>([]);

  const [form, setForm] = useState({
    date: new Date().toISOString().split("T")[0],

    party_id: "",

    narration: "",
  });

  // =====================================
  // FETCH PARTIES
  // =====================================

  const fetchParties = async () => {
    try {
      const response = await api.get("/parties");

      setPartiesList(response.data.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  // =====================================
  // FETCH PENDING RANIS
  // =====================================

  const fetchPending = async () => {
    try {
      const response = await api.get("/rani-transfers/pending-ranis");

      setPendingRows(response.data.data || []);
    } catch (error) {
      console.log(error);
    }
  };

  // =====================================
  // LOAD
  // =====================================

  useEffect(() => {
    fetchParties();

    fetchPending();
  }, []);

  // =====================================
  // HANDLE FORM
  // =====================================

  const handleChange = (e: any) => {
    setForm({
      ...form,

      [e.target.name]: e.target.value,
    });
  };

  // =====================================
  // SELECT ROW
  // =====================================

  const handleSelect = (row: any) => {
    const exists = selectedRows.find((r) => r.rani_id === row.id);

    // REMOVE
    if (exists) {
      setSelectedRows(selectedRows.filter((r) => r.rani_id !== row.id));
    }

    // ADD
    else {
      setSelectedRows([
        ...selectedRows,

        {
          rani_id: row.id,

          gross: row.gross,

          actual_touch: row.actual_touch,

          actual_fine: row.actual_fine,

          changed_touch: row.actual_touch,

          changed_fine: row.actual_fine,

          narration: "",
        },
      ]);
    }
  };

  // =====================================
  // CHANGE TOUCH
  // =====================================

  const handleTouchChange = (index: number, value: any) => {
    const updated = [...selectedRows];

    updated[index].changed_touch = value;

    updated[index].changed_fine = Number(
      (updated[index].gross * value) / 100,
    ).toFixed(3);

    setSelectedRows(updated);
  };

  // =====================================
  // CHANGE NARRATION
  // =====================================

  const handleNarrationChange = (index: number, value: string) => {
    const updated = [...selectedRows];

    updated[index].narration = value;

    setSelectedRows(updated);
  };

  // =====================================
  // TOTALS
  // =====================================

  const totalGross = selectedRows.reduce(
    (sum, row) => sum + Number(row.gross || 0),

    0,
  );

  const totalFine = selectedRows.reduce(
    (sum, row) => sum + Number(row.changed_fine || 0),

    0,
  );

  const selectedParty = partiesList.find(
    (party) => String(party.id) === String(form.party_id),
  );

  const pendingWithSelection = pendingRows.map((row) => {
    const selectedIndex = selectedRows.findIndex((r) => r.rani_id === row.id);
    const selected = selectedIndex >= 0 ? selectedRows[selectedIndex] : null;

    return {
      row,
      selected,
      selectedIndex,
    };
  });

  // =====================================
  // SAVE
  // =====================================

  const handleSave = async () => {
    if (!form.party_id) {
      alert("Select Transfer Party");

      return;
    }

    if (selectedRows.length === 0) {
      alert("Select minimum 1 row");

      return;
    }

    try {
      setLoading(true);

      await api.post("/rani-transfers", {
        ...form,

        items: selectedRows,
      });

      alert("Transfer Created Successfully");

      navigate("/rani-transfer");
    } catch (error: any) {
      console.log(error);

      alert(error?.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="reference-report-page -m-6 min-h-screen bg-[#f3f5f8] p-3 text-[#071323]">
      <div className="mb-4 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <h1 className="text-[34px] font-normal leading-tight tracking-normal">
          Add New Rani Transfer
        </h1>

        <Button
          type="button"
          onClick={() => navigate("/rani-transfer")}
          className="h-[47px] w-full rounded-[4px] bg-[#007bff] px-4 text-white hover:bg-[#0069d9] sm:w-auto"
        >
          Rani Transfer List
        </Button>
      </div>

      <div className="rounded-[4px] border border-[#d9dee3] bg-white px-3 py-[18px] shadow-[0_2px_8px_rgba(0,0,0,0.15)]">
        <div className="grid grid-cols-1 gap-x-[18px] gap-y-4 lg:grid-cols-[240px_496px_368px]">
          <div>
            <label className="mb-1 block">
              Date<span className="text-destructive">*</span>
            </label>
            <Input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              className="h-[47px] rounded-[4px] border-[#cbd3dc] bg-white"
            />
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between">
              <label>
                Party<span className="text-destructive">*</span>
              </label>
              <button
                type="button"
                onClick={() => setForm({ ...form, party_id: "" })}
                className="text-xs font-semibold text-primary"
              >
                Reset
              </button>
            </div>
            <select
              name="party_id"
              value={form.party_id}
              onChange={handleChange}
              className="h-[47px] w-full rounded-[4px] border border-[#cbd3dc] bg-white px-6 text-sm outline-none"
            >
              <option value="">--Select--</option>

              {partiesList.map((party) => (
                <option key={party.id} value={party.id}>
                  {party.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block">Narration</label>
            <textarea
              name="narration"
              value={form.narration}
              onChange={handleChange}
              className="min-h-[74px] w-full rounded-[4px] border border-[#cbd3dc] bg-white px-3 py-2 text-sm"
            />
          </div>
        </div>

        <div className="mt-4 font-bold text-primary">
          Selected Party Balance :
          <span className="ml-2 text-foreground">
            {selectedParty ? selectedParty.name : ""}
          </span>
        </div>

        <div className="mt-6 overflow-x-auto px-3">
          <table className="w-full min-w-[1420px] border-collapse bg-white text-sm">
            <thead>
              <tr className="font-bold">
                <th className="w-[70px] border border-[#d7dde3] px-3 py-[12px]" />
                <th className="w-[120px] border border-[#d7dde3] px-3 py-[12px] text-left">
                  Rani Date
                </th>
                <th className="w-[185px] border border-[#d7dde3] px-3 py-[12px] text-left">
                  Rani Gross
                </th>
                <th className="w-[198px] border border-[#d7dde3] px-3 py-[12px] text-left">
                  Actual Touch
                </th>
                <th className="w-[210px] border border-[#d7dde3] px-3 py-[12px] text-left">
                  Changed Touch
                </th>
                <th className="w-[190px] border border-[#d7dde3] px-3 py-[12px] text-left">
                  Actual Fine
                </th>
                <th className="w-[200px] border border-[#d7dde3] px-3 py-[12px] text-left">
                  Changed Fine
                </th>
                <th className="w-[220px] border border-[#d7dde3] px-3 py-[12px] text-left">
                  Party
                </th>
                <th className="w-[160px] border border-[#d7dde3] px-3 py-[12px] text-left">
                  Narration
                </th>
              </tr>

              <tr className="font-bold">
                <td className="border border-[#d7dde3] px-3 py-[12px]">
                  Total
                </td>
                <td className="border border-[#d7dde3] px-3 py-[12px]" />
                <td className="border border-[#d7dde3] px-3 py-[12px] text-right">
                  {totalGross.toFixed(3)}
                </td>
                <td className="border border-[#d7dde3] px-3 py-[12px]" />
                <td className="border border-[#d7dde3] px-3 py-[12px]" />
                <td className="border border-[#d7dde3] px-3 py-[12px] text-right">
                  {totalFine.toFixed(3)}
                </td>
                <td className="border border-[#d7dde3] px-3 py-[12px] text-right">
                  {totalFine.toFixed(3)}
                </td>
                <td className="border border-[#d7dde3] px-3 py-[12px]" />
                <td className="border border-[#d7dde3] px-3 py-[12px]" />
              </tr>
            </thead>

            <tbody>
              {pendingWithSelection.map(({ row, selected, selectedIndex }) => (
                <tr key={row.id}>
                  <td className="border border-[#d7dde3] px-3 py-[12px] text-center">
                    <input
                      type="checkbox"
                      checked={!!selected}
                      onChange={() => handleSelect(row)}
                      className="h-5 w-5 rounded border-[#8b8f96]"
                    />
                  </td>
                  <td className="border border-[#d7dde3] px-3 py-[12px]">
                    {row.date}
                  </td>
                  <td className="border border-[#d7dde3] px-3 py-[12px]">
                    <Input
                      value={Number(row.gross || 0).toFixed(3)}
                      disabled
                      className="h-[47px] rounded-[4px] border-[#cbd3dc] bg-secondary/50"
                    />
                  </td>
                  <td className="border border-[#d7dde3] px-3 py-[12px]">
                    <Input
                      value={Number(row.actual_touch || 0).toFixed(3)}
                      disabled
                      className="h-[47px] rounded-[4px] border-[#cbd3dc] bg-secondary/50"
                    />
                  </td>
                  <td className="border border-[#d7dde3] px-3 py-[12px]">
                    <Input
                      type="number"
                      step="0.001"
                      value={
                        selected
                          ? selected.changed_touch
                          : row.actual_touch || ""
                      }
                      onChange={(e) => {
                        if (!selected) handleSelect(row);
                        const index =
                          selectedIndex >= 0
                            ? selectedIndex
                            : selectedRows.length;
                        handleTouchChange(index, e.target.value);
                      }}
                      className="h-[47px] rounded-[4px] border-[#cbd3dc] bg-white"
                    />
                  </td>
                  <td className="border border-[#d7dde3] px-3 py-[12px]">
                    <Input
                      value={Number(row.actual_fine || 0).toFixed(3)}
                      disabled
                      className="h-[47px] rounded-[4px] border-[#cbd3dc] bg-secondary/50"
                    />
                  </td>
                  <td className="border border-[#d7dde3] px-3 py-[12px]">
                    <Input
                      value={Number(
                        selected?.changed_fine ?? row.actual_fine ?? 0,
                      ).toFixed(3)}
                      disabled
                      className="h-[47px] rounded-[4px] border-[#cbd3dc] bg-secondary/50"
                    />
                  </td>
                  <td className="border border-[#d7dde3] px-3 py-[12px] text-primary">
                    {row.party_name}
                  </td>
                  <td className="border border-[#d7dde3] px-3 py-[12px]">
                    <Input
                      value={selected?.narration || ""}
                      onChange={(e) => {
                        if (!selected) handleSelect(row);
                        const index =
                          selectedIndex >= 0
                            ? selectedIndex
                            : selectedRows.length;
                        handleNarrationChange(index, e.target.value);
                      }}
                      className="h-[47px] rounded-[4px] border-[#cbd3dc] bg-white"
                    />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-5 flex justify-end">
          <Button
            onClick={handleSave}
            disabled={loading}
            className="h-[47px] w-full rounded-[4px] bg-[#007bff] px-6 text-white hover:bg-[#0069d9] sm:w-auto"
          >
            {loading ? "Please Wait..." : "Save Transfer"}
          </Button>
        </div>
      </div>
    </div>
  );
}

const raniTransferRows = [
  {
    id: 1,
    date: "03-05-2026",
    gross: 139.35,
    actualTouch: 82.45,
    changedTouch: 82.45,
    actualFine: 114.894,
    changedFine: 114.894,
    party: "DHARMESHBHAI CJ JEWE DC",
  },
  {
    id: 2,
    date: "06-05-2026",
    gross: 58.68,
    actualTouch: 82.54,
    changedTouch: 82.54,
    actualFine: 48.434,
    changedFine: 48.434,
    party: "CHAKABHAI JEWE",
  },
];

export function TransferPage({ kind }: { kind: "Rani" | "Rupu" }) {
  const [rows, setRows] = useState<any[]>([]);

  // FETCH DATA
  const fetchData = async () => {
    try {
      const endpoint = kind === "Rani" ? "/rani-transfers" : "/rupu-transfers";

      const response = await api.get(endpoint);

      console.log("TRANSFER RESPONSE =", response.data);

      setRows(
        Array.isArray(response.data.data)
          ? response.data.data
          : response.data.data?.data || [],
      );
    } catch (error) {
      console.log(error);

      setRows([]);
    }
  };

  useEffect(() => {
    fetchData();
  }, [kind]);

  // DELETE
  const handleDelete = async (id: number) => {
    const confirmDelete = window.confirm(`Delete this ${kind} Transfer?`);

    if (!confirmDelete) return;

    try {
      const endpoint =
        kind === "Rani" ? `/rani-transfers/${id}` : `/rupu-transfers/${id}`;

      await api.delete(endpoint);

      fetchData();
    } catch (error) {
      console.log(error);

      alert("Delete failed");
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title={`${kind} Transfer List`}
        subtitle={`All ${kind.toLowerCase()} transfers.`}
        actions={
          <Link
            to={kind === "Rani" ? "/rani-transfer/new" : "/rupu-transfer/new"}
          >
            <Button className="rounded-xl">
              <Plus className="mr-2 h-4 w-4" />
              Add New {kind} Transfer
            </Button>
          </Link>
        }
      />

      <Panel className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-secondary/60 text-[11px] uppercase tracking-widest text-muted-foreground">
              <tr>
                <th className="px-4 py-3 text-left">Action</th>

                <th className="px-4 py-3 text-left">Date</th>

                <th className="px-4 py-3 text-left">Transfer Party</th>

                <th className="px-4 py-3 text-right">Total Gross</th>

                <th className="px-4 py-3 text-right">Total Fine</th>

                <th className="px-4 py-3 text-left">Narration</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-border/60">
              {rows.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="bg-card px-4 py-10 text-center text-muted-foreground"
                  >
                    No data available in table
                  </td>
                </tr>
              ) : (
                rows.map((r) => (
                  <tr key={r.id} className="bg-card hover:bg-accent/40">
                    {/* ACTION */}

                    <td className="px-4 py-3">
                      <div className="flex gap-1.5">
                        {/* EDIT */}

                        <Link
                          to={
                            kind === "Rani"
                              ? `/rani-transfer/new?id=${r.id}`
                              : `/rupu-transfer/new?id=${r.id}`
                          }
                        >
                          <button className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary hover:bg-primary/20">
                            <Pencil className="h-3.5 w-3.5" />
                          </button>
                        </Link>

                        {/* DELETE */}

                        <button
                          onClick={() => handleDelete(r.id)}
                          className="flex h-8 w-8 items-center justify-center rounded-lg bg-destructive/10 text-destructive hover:bg-destructive/20"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </td>

                    {/* DATE */}

                    <td className="px-4 py-3">{r.date}</td>

                    {/* PARTY */}

                    <td className="px-4 py-3 font-semibold text-primary">
                      {r.party?.name || "-"}
                    </td>

                    {/* GROSS */}

                    <td className="px-4 py-3 text-right tabular-nums">
                      {Number(r.total_gross || 0).toFixed(3)}
                    </td>

                    {/* FINE */}

                    <td className="px-4 py-3 text-right tabular-nums">
                      {Number(r.total_fine || 0).toFixed(3)}
                    </td>

                    {/* NARRATION */}

                    <td className="px-4 py-3">{r.narration || "-"}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-border/60 px-5 py-3 text-xs text-muted-foreground">
          Showing 1 to {rows.length} of {rows.length} entries
        </div>
      </Panel>
    </div>
  );
}

export function TransferNewPage({ kind }: { kind: "Rani" | "Rupu" }) {
  const navigate = useNavigate();

  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

  const [partyId, setPartyId] = useState("");

  const [narration, setNarration] = useState("");

  const [parties, setParties] = useState<any[]>([]);

  const [rows, setRows] = useState<any[]>([]);

  // LOAD PARTIES
  useEffect(() => {
    api.get("/parties").then((res) => {
      setParties(res.data.data || []);
    });
  }, []);

  // LOAD PENDING DATA
  useEffect(() => {
    if (!partyId) {
      setRows([]);

      return;
    }

    const endpoint =
      kind === "Rani"
        ? `/rani-transfers/pending-ranis?party_id=${partyId}`
        : `/rupu-transfers/pending-rupus?party_id=${partyId}`;

    api.get(endpoint).then((res) => {
      const data = res.data.data || [];

      const mapped = data.map((item: any) => ({
        id: item.id,

        checked: false,

        date: String(item.date).split("T")[0],

        gross:
          kind === "Rani" ? Number(item.gross || 0) : Number(item.silver || 0),

        actual_touch:
          kind === "Rani"
            ? Number(item.actual_touch || 0)
            : Number(item.silver_rate || 0),

        actual_fine:
          kind === "Rani"
            ? Number(item.actual_fine || 0)
            : Number(item.badlo || 0),

        changed_touch:
          kind === "Rani"
            ? Number(item.actual_touch || 0)
            : Number(item.silver_rate || 0),

        changed_fine:
          kind === "Rani"
            ? Number(item.actual_fine || 0)
            : Number(item.badlo || 0),

        party_name: item.party_name || "",
      }));

      setRows(mapped);
    });
  }, [partyId, kind]);

  // SAVE
  const handleSave = async () => {
    const selected = rows.filter((r) => r.checked);

    if (selected.length === 0) {
      alert("Select at least one entry");

      return;
    }

    try {
      const endpoint = kind === "Rani" ? "/rani-transfers" : "/rupu-transfers";

      await api.post(endpoint, {
        date,

        party_id: partyId,

        narration,

        items: selected.map((r) => ({
          source_id: r.id,

          gross: r.gross,

          actual_touch: r.changed_touch,

          actual_fine: r.changed_fine,
        })),
      });

      alert(`${kind} Transfer Added Successfully`);

      navigate(kind === "Rani" ? "/rani-transfer" : "/rupu-transfer");
    } catch (error) {
      console.log(error);

      alert("Save failed");
    }
  };

  const totalGross = rows
    .filter((r) => r.checked)
    .reduce((sum, r) => sum + Number(r.gross || 0), 0);

  const totalFine = rows
    .filter((r) => r.checked)
    .reduce((sum, r) => sum + Number(r.changed_fine || 0), 0);

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Add New ${kind} Transfer`}
        subtitle={`Transfer ${kind.toLowerCase()} entries to a party.`}
      />

      <Panel className="space-y-6">
        <div className="grid gap-4 md:grid-cols-3">
          {/* DATE */}

          <div>
            <Label>DATE *</Label>

            <Input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </div>

          {/* PARTY */}

          <div>
            <Label>PARTY *</Label>

            <select
              value={partyId}
              onChange={(e) => setPartyId(e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-3 py-2"
            >
              <option value="">--Select--</option>

              {parties.map((party) => (
                <option key={party.id} value={party.id}>
                  {party.name}
                </option>
              ))}
            </select>
          </div>

          {/* NARRATION */}

          <div>
            <Label>NARRATION</Label>

            <textarea
              value={narration}
              onChange={(e) => setNarration(e.target.value)}
              className="min-h-[42px] w-full rounded-xl border border-border bg-background px-3 py-2"
            />
          </div>
        </div>

        {/* TABLE */}

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-secondary/60 text-[11px] uppercase tracking-widest text-muted-foreground">
              <tr>
                <th className="px-4 py-3"></th>

                <th className="px-4 py-3 text-left">Date</th>

                <th className="px-4 py-3 text-right">Gross</th>

                <th className="px-4 py-3 text-right">Actual Touch</th>

                <th className="px-4 py-3 text-right">Changed Touch</th>

                <th className="px-4 py-3 text-right">Actual Fine</th>

                <th className="px-4 py-3 text-right">Changed Fine</th>

                <th className="px-4 py-3 text-left">Party</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-border/60">
              {/* TOTAL */}

              <tr className="bg-card font-semibold">
                <td className="px-4 py-3">Total</td>

                <td></td>

                <td className="px-4 py-3 text-right">
                  {totalGross.toFixed(3)}
                </td>

                <td></td>

                <td></td>

                <td></td>

                <td className="px-4 py-3 text-right">{totalFine.toFixed(3)}</td>

                <td></td>
              </tr>

              {/* ROWS */}

              {rows.map((r, index) => (
                <tr key={r.id} className="bg-card">
                  <td className="px-4 py-3">
                    <input
                      type="checkbox"
                      checked={r.checked}
                      onChange={(e) => {
                        const updated = [...rows];

                        updated[index].checked = e.target.checked;

                        setRows(updated);
                      }}
                    />
                  </td>

                  <td className="px-4 py-3">{r.date}</td>

                  <td className="px-4 py-3 text-right">
                    {Number(r.gross).toFixed(3)}
                  </td>

                  <td className="px-4 py-3 text-right">
                    {Number(r.actual_touch).toFixed(3)}
                  </td>

                  <td className="px-4 py-3">
                    <Input
                      value={r.changed_touch}
                      onChange={(e) => {
                        const updated = [...rows];

                        updated[index].changed_touch = e.target.value;

                        setRows(updated);
                      }}
                    />
                  </td>

                  <td className="px-4 py-3 text-right">
                    {Number(r.actual_fine).toFixed(3)}
                  </td>

                  <td className="px-4 py-3">
                    <Input
                      value={r.changed_fine}
                      onChange={(e) => {
                        const updated = [...rows];

                        updated[index].changed_fine = e.target.value;

                        setRows(updated);
                      }}
                    />
                  </td>

                  <td className="px-4 py-3 text-primary font-semibold">
                    {r.party_name}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <Button onClick={handleSave}>Save</Button>
      </Panel>
    </div>
  );
}

export function SodaSummary2() {
  const rows = [
    {
      id: 7,
      name: "VIKASH (RADHIKA JEWE)",
      gp: -40,
      gb: 0,
      gc: -40,
      sp: 0,
      sb: 0,
      sc: 0,
    },
    {
      id: 10,
      name: "MANISHBHAI PADRA M PADRA CASH",
      gp: 0,
      gb: 0,
      gc: 0,
      sp: 0,
      sb: 0,
      sc: 0,
    },
    {
      id: 18,
      name: "PRAVINBHAI PADRA P PADRA DS",
      gp: 200,
      gb: 0,
      gc: 200,
      sp: -1,
      sb: 1,
      sc: -2,
    },
    {
      id: 20,
      name: "NILU RADHIKA JE DN",
      gp: -600,
      gb: 0,
      gc: -600,
      sp: 2,
      sb: 0,
      sc: 2,
    },
    {
      id: 21,
      name: "KETANBHAI SAVLI",
      gp: 100,
      gb: 0,
      gc: 100,
      sp: 0,
      sb: 0,
      sc: 0,
    },
    {
      id: 22,
      name: "BABUBHAI JE MUNJALBHAI",
      gp: 10,
      gb: 10,
      gc: 0,
      sp: 0,
      sb: 0,
      sc: 0,
    },
    {
      id: 23,
      name: "NK JE DHAVALBHAI",
      gp: 50,
      gb: 50,
      gc: 0,
      sp: 0,
      sb: 0,
      sc: 0,
    },
    {
      id: 24,
      name: "KETANBHAI DHORIWALA KD",
      gp: 0,
      gb: 0,
      gc: 0,
      sp: 0,
      sb: 0,
      sc: 0,
    },
    {
      id: 25,
      name: "GIRISHBHAI VANODWALA SUVARN SHILPI NIRAVBHAI",
      gp: 0,
      gb: 0,
      gc: 0,
      sp: 0,
      sb: 0,
      sc: 0,
    },
    {
      id: 26,
      name: "MITHILESHBHAI",
      gp: 10,
      gb: 10,
      gc: 0,
      sp: 0,
      sb: 0,
      sc: 0,
    },
  ];
  return (
    <div className="space-y-6">
      <PageHeader
        title="Soda Transactions Summary"
        subtitle="Pending / Bill / Cash soda by account, Gold and Silver."
      />
      <FilterBar>
        <Field label="From Date">
          <Input
            type="date"
            defaultValue="2025-05-07"
            className="h-11 rounded-xl"
          />
        </Field>
        <Field label="To Date">
          <Input
            type="date"
            defaultValue="2026-05-07"
            className="h-11 rounded-xl"
          />
        </Field>
        <Field label="Account *" reset>
          <select className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm">
            <option>--Select--</option>
            {parties.map((p) => (
              <option key={p.id}>{p.name}</option>
            ))}
          </select>
        </Field>
      </FilterBar>
      <Panel className="overflow-hidden p-0">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr>
                <th colSpan={2} className="bg-secondary/60"></th>
                <th
                  colSpan={3}
                  className="bg-amber-500/30 px-4 py-3 text-center text-sm font-bold text-amber-900 dark:text-amber-200"
                >
                  Gold
                </th>
                <th
                  colSpan={3}
                  className="bg-slate-500/30 px-4 py-3 text-center text-sm font-bold text-slate-900 dark:text-slate-200"
                >
                  Silver
                </th>
              </tr>
              <tr className="bg-secondary/60 text-[11px] uppercase tracking-widest text-muted-foreground">
                <th className="px-4 py-3 text-left">Id</th>
                <th className="px-4 py-3 text-left">Account name</th>
                <th className="px-4 py-3 text-right">Pending</th>
                <th className="px-4 py-3 text-right">Bill Soda</th>
                <th className="px-4 py-3 text-right">Cash Soda</th>
                <th className="px-4 py-3 text-right">Pending</th>
                <th className="px-4 py-3 text-right">Bill Soda</th>
                <th className="px-4 py-3 text-right">Cash Soda</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {rows.map((r) => (
                <tr key={r.id} className="bg-card hover:bg-accent/40">
                  <td className="px-4 py-3">{r.id}</td>
                  <td className="px-4 py-3">{r.name}</td>
                  <td className="px-4 py-3 text-right tabular-nums">{r.gp}</td>
                  <td className="px-4 py-3 text-right tabular-nums">{r.gb}</td>
                  <td className="px-4 py-3 text-right tabular-nums">{r.gc}</td>
                  <td className="px-4 py-3 text-right tabular-nums">{r.sp}</td>
                  <td className="px-4 py-3 text-right tabular-nums">{r.sb}</td>
                  <td className="px-4 py-3 text-right tabular-nums">{r.sc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="border-t border-border/60 px-5 py-3 text-xs text-muted-foreground">
          Showing 1 to {rows.length} of 31 entries
        </div>
      </Panel>
    </div>
  );
}

export function TdsReport() {
  const rows = [
    {
      id: 1,
      date: "06-05-2026",
      from: "HITESHBHAI PADRA",
      to: "TDS Account",
      amount: 1415,
      neg: null,
      narration: "-",
    },
    {
      id: 2,
      date: "06-05-2026",
      from: "CHAKABHAI JEWE",
      to: "TDS Account",
      amount: null,
      neg: -724,
      narration: "-",
    },
    {
      id: 3,
      date: "05-05-2026",
      from: "YASHODA",
      to: "TDS Account",
      amount: 4438,
      neg: null,
      narration: "-",
    },
  ];
  const totalPos = rows.reduce((s, r) => s + (r.amount || 0), 0);
  const totalNeg = rows.reduce((s, r) => s + (r.neg || 0), 0);
  return (
    <div className="space-y-6">
      <PageHeader
        title="TDS List"
        subtitle="Tax deducted at source across parties."
      />
      <FilterBar>
        <Field label="From Date">
          <Input type="date" className="h-11 rounded-xl" />
        </Field>
        <Field label="To Date">
          <Input type="date" className="h-11 rounded-xl" />
        </Field>
        <Field label="Party" reset>
          <select className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm">
            <option>--Select--</option>
            {parties.map((p) => (
              <option key={p.id}>{p.name}</option>
            ))}
          </select>
        </Field>
      </FilterBar>
      <Panel className="overflow-hidden p-0">
        <PdfBar />
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-secondary/60 text-[11px] uppercase tracking-widest text-muted-foreground">
              <tr>
                <th className="px-4 py-3 text-left">Action</th>
                <th className="px-4 py-3 text-left">Date</th>
                <th className="px-4 py-3 text-left">From</th>
                <th className="px-4 py-3 text-left">To</th>
                <th className="px-4 py-3 text-right" colSpan={2}>
                  Amount
                </th>
                <th className="px-4 py-3 text-left">Narration</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {rows.map((r) => (
                <tr key={r.id} className="bg-card hover:bg-accent/40">
                  <td className="px-4 py-3">
                    <div className="flex gap-1.5">
                      <button className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 text-primary hover:bg-primary/20">
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button className="flex h-8 w-8 items-center justify-center rounded-lg bg-destructive/10 text-destructive hover:bg-destructive/20">
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                  <td className="px-4 py-3">{r.date}</td>
                  <td className="px-4 py-3">
                    <span className="font-semibold text-primary">{r.from}</span>
                  </td>
                  <td className="px-4 py-3">{r.to}</td>
                  <td className="px-4 py-3 text-right tabular-nums">
                    {r.amount ?? "-"}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-destructive">
                    {r.neg ?? "-"}
                  </td>
                  <td className="px-4 py-3 text-muted-foreground">
                    {r.narration}
                  </td>
                </tr>
              ))}
              <tr className="bg-secondary/40 font-bold">
                <td colSpan={4} className="px-4 py-3 text-right">
                  Total Amount:
                </td>
                <td className="px-4 py-3 text-right tabular-nums">
                  {totalPos.toFixed(2)}
                </td>
                <td className="px-4 py-3 text-right tabular-nums text-destructive">
                  {totalNeg.toFixed(2)}
                </td>
                <td></td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className="border-t border-border/60 px-5 py-3 text-xs text-muted-foreground">
          Showing 1 to {rows.length} of {rows.length} entries
        </div>
      </Panel>
    </div>
  );
}

export function Shortcuts() {
  const list = [
    { to: "/soda-entry", label: "New Soda Entry" },
    { to: "/transaction", label: "All Transactions" },
    { to: "/report/party-summary", label: "Party Summary" },
    { to: "/report/bank-summary", label: "Bank Summary" },
    { to: "/report/item-ledger", label: "Item Ledger" },
    { to: "/report/party-ledger", label: "Party Ledger" },
    { to: "/report/cash-bank-ledger", label: "Cash/Bank Ledger" },
    { to: "/report/soda", label: "Soda Report" },
    { to: "/bank-contra", label: "Bank Contra" },
    { to: "/bank-contra/new", label: "Add Bank Contra" },
    { to: "/havaalo", label: "Havaalo" },
    { to: "/rani", label: "Rani Stock" },
    { to: "/rani-transfer", label: "Rani Transfer" },
    { to: "/rupu", label: "Rupu Stock" },
    { to: "/rupu-transfer", label: "Rupu Transfer" },
    { to: "/tds-report", label: "TDS Report" },
    { to: "/masters/parties", label: "Parties" },
  ];
  return (
    <div className="space-y-6">
      <PageHeader
        title="All Shortcuts"
        subtitle="Jump to any section in one click."
      />
      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-4">
        {list.map((s) => (
          <Link
            key={s.to}
            to={s.to}
            className="group rounded-2xl border border-border/60 bg-card p-5 shadow-soft transition-all hover:-translate-y-0.5 hover:shadow-elevated"
          >
            <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
              Shortcut
            </div>
            <div className="mt-2 text-lg font-bold group-hover:text-primary">
              {s.label}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

function KpiCard({
  label,
  value,
  icon,
}: {
  label: string;
  value: string;
  icon?: React.ReactNode;
}) {
  return (
    <div className="rounded-3xl border border-border/60 bg-card p-5 shadow-soft">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-widest text-muted-foreground">
            {label}
          </div>
          <div className="mt-2 text-2xl font-extrabold tabular-nums">
            {value}
          </div>
        </div>
        {icon && (
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            {icon}
          </div>
        )}
      </div>
    </div>
  );
}
