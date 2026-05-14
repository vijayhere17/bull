import { useEffect, useState } from "react";
import api from "@/lib/api";
import { Link } from "react-router-dom";
import { Input } from "@/components/ui/input";
import { ArrowUpDown, FileText } from "lucide-react";

interface PartySummaryRow {
  id: number;
  name: string;
  balance: number;
  gold: number;
  silver: number;
  gold_soda: number;
  gold_bill_soda: number;
  gold_cash_soda: number;
  silver_soda: number;
  silver_bill_soda: number;
  silver_cash_soda: number;
  gold_rate: number;
  silver_rate: number;
}

interface PartyOption {
  id: number;
  name: string;
}

const formatPlain = (value: number | string, digits = 3) =>
  Number(value || 0).toLocaleString("en-IN", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
    useGrouping: false,
  });

export default function PartySummary() {
  const [rows, setRows] = useState<PartySummaryRow[]>([]);
  const [parties, setParties] = useState<PartyOption[]>([]);
  const [loading, setLoading] = useState(false);
  const [partyId, setPartyId] = useState("all");
  const [date, setDate] = useState(new Date().toISOString().split("T")[0]);

  useEffect(() => {
    fetchParties();
  }, []);

  useEffect(() => {
    fetchData();
  }, [partyId, date]);

  const fetchParties = async () => {
    try {
      const response = await api.get("/parties");
      setParties(response.data.data || []);
    } catch (error) {
      console.error(error);
    }
  };

  const fetchData = async () => {
    try {
      setLoading(true);

      let url = "/reports/party-summary?";

      if (partyId !== "all") {
        url += `party_id=${partyId}&`;
      }

      if (date) {
        url += `date=${date}`;
      }

      const response = await api.get(url);
      setRows(response.data.data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const totalBalance = rows.reduce(
    (sum, row) => sum + Number(row.balance || 0),
    0,
  );
  const totalGold = rows.reduce(
    (sum, row) => sum + Number(row.gold_soda || 0),
    0,
  );
  const totalGoldBill = rows.reduce(
    (sum, row) => sum + Number(row.gold_bill_soda || 0),
    0,
  );
  const totalGoldCash = rows.reduce(
    (sum, row) => sum + Number(row.gold_cash_soda || 0),
    0,
  );
  const totalSilver = rows.reduce(
    (sum, row) => sum + Number(row.silver_soda || 0),
    0,
  );
  const totalSilverBill = rows.reduce(
    (sum, row) => sum + Number(row.silver_bill_soda || 0),
    0,
  );
  const totalSilverCash = rows.reduce(
    (sum, row) => sum + Number(row.silver_cash_soda || 0),
    0,
  );

  const signed = (value: number | string, digits = 0) => {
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

  const quantity = (value: number | string, digits = 3) => {
    const amount = Number(value || 0);

    return (
      <span className={amount < 0 ? "text-[#ff1f35]" : "text-[#006dff]"}>
        {formatPlain(amount, digits)}
      </span>
    );
  };

  const rate = (value: number | string) => (
    <div className="mt-2 text-[#006dff]">@{Number(value || 0).toFixed(1)}</div>
  );

  const sortIcon = <ArrowUpDown className="inline h-4 w-4 text-[#b8bcc2]" />;

  return (
    <div className="reference-report-page -m-6 min-h-screen bg-[#f3f5f8] p-4 text-[#071323]">
      <h1 className="mb-5 text-[34px] font-normal leading-tight tracking-normal">
        Party Summary
      </h1>

      <div className="mb-[18px] rounded-[4px] border border-[#d9dee3] bg-white px-[13px] py-[18px] shadow-[0_2px_8px_rgba(0,0,0,0.15)]">
        <div className="grid grid-cols-1 gap-x-[18px] gap-y-4 md:grid-cols-[496px_368px]">
          <div>
            <div className="mb-1 flex items-center justify-between">
              <label className="text-[18px] font-bold leading-[22px] text-[#071323]">
                Party
              </label>

              <button
                type="button"
                onClick={() => setPartyId("all")}
                className="pr-1 text-[14px] font-normal leading-[18px] text-[#071323]"
              >
                Reset
              </button>
            </div>

            <select
              value={partyId}
              onChange={(event) => setPartyId(event.target.value)}
              className="h-[47px] w-full rounded-[4px] border border-[#cbd3dc] bg-white px-[26px] text-[18px] font-normal text-[#8b8f96] outline-none"
            >
              <option value="all">--Select--</option>
              {parties.map((party) => (
                <option key={party.id} value={party.id}>
                  {party.name}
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
              onChange={(event) => setDate(event.target.value)}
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

        <div className="max-h-[570px] overflow-auto">
          <table className="w-full min-w-[1490px] border-collapse bg-white text-[18px]">
            <thead>
              <tr>
                <th className="w-[26%] border border-[#d7dde3] px-3 py-[16px] text-left font-bold">
                  Name
                </th>
                <th
                  colSpan={3}
                  className="border border-[#d7dde3] px-3 py-[16px] text-center font-bold"
                >
                  Balance
                </th>
                <th
                  colSpan={3}
                  className="border border-[#d7dde3] px-3 py-[16px] text-center font-bold"
                >
                  Net Gold
                </th>
                <th
                  colSpan={3}
                  className="border border-[#d7dde3] px-3 py-[16px] text-center font-bold"
                >
                  Net Silver
                </th>
              </tr>

              <tr className="font-bold">
                <td className="border border-[#d7dde3] px-3 py-[17px]">
                  Total
                </td>
                <td className="border border-[#d7dde3] px-3 py-[17px] text-right">
                  {signed(totalBalance, 0)}
                </td>
                <td className="border border-[#d7dde3] px-3 py-[17px] text-right">
                  {signed(totalGold, 2)}
                </td>
                <td className="border border-[#d7dde3] px-3 py-[17px] text-right">
                  {signed(totalSilver, 3)}
                </td>
                <td className="border border-[#d7dde3] px-3 py-[17px] text-right">
                  {formatPlain(totalGold)}
                  {rate(rows[0]?.gold_rate)}
                </td>
                <td className="border border-[#d7dde3] px-3 py-[17px] text-right">
                  {formatPlain(totalGoldBill)}
                  {rate(rows[0]?.gold_rate)}
                </td>
                <td className="border border-[#d7dde3] px-3 py-[17px] text-right">
                  {formatPlain(totalGoldCash)}
                  {rate(rows[0]?.gold_rate)}
                </td>
                <td className="border border-[#d7dde3] px-3 py-[17px] text-right">
                  {formatPlain(totalSilver)}
                  {rate(rows[0]?.silver_rate)}
                </td>
                <td className="border border-[#d7dde3] px-3 py-[17px] text-right">
                  {formatPlain(totalSilverBill)}
                  {rate(rows[0]?.silver_rate)}
                </td>
                <td className="border border-[#d7dde3] px-3 py-[17px] text-right">
                  {formatPlain(totalSilverCash)}
                  {rate(rows[0]?.silver_rate)}
                </td>
              </tr>

              <tr className="font-bold">
                {[
                  "Name",
                  "Amount",
                  "Gold",
                  "Silver",
                  "Soda",
                  "Bill Soda",
                  "Cash Soda",
                  "Soda",
                  "Bill Soda",
                  "Cash Soda",
                ].map((label, index) => (
                  <th
                    key={`${label}-${index}`}
                    className="border border-[#d7dde3] px-3 py-[15px] text-left align-bottom"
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
              {!loading &&
                rows.map((row) => (
                  <tr key={row.id} className="text-[#006dff]">
                    <td className="border border-[#d7dde3] px-3 py-[13px] align-top">
                      <Link to="/report/party-ledger" className="hover:underline">
                        {row.name}
                      </Link>
                    </td>
                    <td className="border border-[#d7dde3] px-3 py-[13px] text-right align-top">
                      {signed(row.balance, 0)}
                    </td>
                    <td className="border border-[#d7dde3] px-3 py-[13px] text-right align-top">
                      {signed(row.gold, 2)}
                    </td>
                    <td className="border border-[#d7dde3] px-3 py-[13px] text-right align-top">
                      {signed(row.silver, 3)}
                    </td>
                    <td className="border border-[#d7dde3] px-3 py-[13px] text-right align-top">
                      {quantity(row.gold_soda)}
                      {rate(row.gold_rate)}
                    </td>
                    <td className="border border-[#d7dde3] px-3 py-[13px] text-right align-top">
                      {quantity(row.gold_bill_soda)}
                      {rate(row.gold_rate)}
                    </td>
                    <td className="border border-[#d7dde3] px-3 py-[13px] text-right align-top">
                      {quantity(row.gold_cash_soda)}
                      {rate(row.gold_rate)}
                    </td>
                    <td className="border border-[#d7dde3] px-3 py-[13px] text-right align-top">
                      {quantity(row.silver_soda)}
                      {rate(row.silver_rate)}
                    </td>
                    <td className="border border-[#d7dde3] px-3 py-[13px] text-right align-top">
                      {quantity(row.silver_bill_soda)}
                      {rate(row.silver_rate)}
                    </td>
                    <td className="border border-[#d7dde3] px-3 py-[13px] text-right align-top">
                      {quantity(row.silver_cash_soda)}
                      {rate(row.silver_rate)}
                    </td>
                  </tr>
                ))}

              {loading && (
                <tr>
                  <td
                    colSpan={10}
                    className="border border-[#d7dde3] px-4 py-10 text-center text-[#6b7280]"
                  >
                    Loading...
                  </td>
                </tr>
              )}

              {!loading && rows.length === 0 && (
                <tr>
                  <td
                    colSpan={10}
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
