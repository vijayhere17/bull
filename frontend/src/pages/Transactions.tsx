import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PageHeader, Panel, DataTable } from "@/components/ui/page-parts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Edit3, Trash2, FileText } from "lucide-react";
import api from "@/lib/api";

const formatINR = (amount: number | string) => {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 2,
  }).format(Number(amount));
};

export default function Transactions({
  filter,
  view,
}: {
  filter?: "receipt" | "payment";
  view?: "new" | "list";
}) {
  const navigate = useNavigate();
  const [transactions, setTransactions] = useState<any[]>([]);

  const [accounts, setAccounts] = useState<any[]>([]);
  const [items, setItems] = useState<any[]>([]);
  const [filterAccount, setFilterAccount] = useState("");
  const [filterAgainstAccount, setFilterAgainstAccount] = useState("");
  const [filterDate, setFilterDate] = useState("");

  const today = new Date().toISOString().split("T")[0];

  const [formData, setFormData] = useState({
    date: today,
    account_id: "",
    against_account_id: "",
    account_name: "",
    against_account_name: "",
    item_name: "",
    rate: "",
    cut_rate: false,
    quantity: "",
    qty_round_off: "",
    mcx: "",
    amount: "",
    remarks: "",
    type: filter || "receipt",
  });

  // FETCH TRANSACTIONS
  const fetchTransactions = async () => {
    try {
      const response = await api.get("/transactions");
      setTransactions(response.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  // FETCH ACCOUNTS
  const fetchAccounts = async () => {
    try {
      const response = await api.get("/accounts");
      setAccounts(response.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  // FETCH ITEMS
  const fetchItems = async () => {
    try {
      const response = await api.get("/items");
      setItems(response.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTransactions();
    fetchAccounts();
    fetchItems();
  }, []);

  // FILTER ROWS
  const filteredTransactions = useMemo(() => {
    let rows = transactions;

    if (filter) {
      rows = rows.filter((t) => t.type?.toLowerCase() === filter.toLowerCase());
    }

    if (filterAccount) {
      rows = rows.filter((t) => t.account_name === filterAccount);
    }

    if (filterAgainstAccount) {
      rows = rows.filter(
        (t) => t.against_account_name === filterAgainstAccount,
      );
    }

    if (filterDate) {
      rows = rows.filter((t) => t.date === filterDate);
    }

    return rows;
  }, [transactions, filter, filterAccount, filterAgainstAccount, filterDate]);

  // HANDLE CHANGE
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const target = e.target as
      | HTMLInputElement
      | HTMLSelectElement
      | HTMLTextAreaElement;
    const { name, value, type } = target;
    const checked = "checked" in target ? target.checked : false;

    if (name === "account_id") {
      const account = accounts.find((a) => String(a.id) === value);
      setFormData({
        ...formData,
        account_id: value,
        account_name: account?.name || "",
      });
      return;
    }

    if (name === "against_account_id") {
      const account = accounts.find((a) => String(a.id) === value);
      setFormData({
        ...formData,
        against_account_id: value,
        against_account_name: account?.name || "",
      });
      return;
    }

    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // SAVE TRANSACTION
  const handleSubmit = async () => {
    try {
      const payload = {
        ...formData,
        amount: formData.amount.toString().replace(/,/g, ""),
      };

      await api.post("/transactions", payload);

      alert("Transaction Saved Successfully");

      fetchTransactions();

      setFormData({
        date: today,
        account_id: "",
        against_account_id: "",
        account_name: "",
        against_account_name: "",
        item_name: "",
        rate: "",
        cut_rate: false,
        quantity: "",
        qty_round_off: "",
        mcx: "",
        amount: "",
        remarks: "",
        type: filter || "receipt",
      });
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };

  const selectedAccount = accounts.find(
    (a) => String(a.id) === formData.account_id,
  );
  const selectedAgainstAccount = accounts.find(
    (a) => String(a.id) === formData.against_account_id,
  );

  const selectedAccountBalance = selectedAccount
    ? formatINR(selectedAccount.opening_amount)
    : "-";
  const selectedAgainstAccountBalance = selectedAgainstAccount
    ? formatINR(selectedAgainstAccount.opening_amount)
    : "-";

  const pageView = view ?? (filter ? "list" : "new");
  const isNewView = pageView === "new";
  const title = isNewView
    ? "Add New Transaction"
    : filter
      ? filter === "receipt"
        ? "Receipts"
        : "Payments"
      : "Transaction List";

  const subtitle = isNewView
    ? "Use account and against account to record each transaction."
    : filter
      ? `Showing all ${filter.toLowerCase()} transactions.`
      : "Detailed listing of all transactions.";

  const headerActions = !isNewView ? (
    <Button size="sm" onClick={() => navigate("/transaction")}>
      Add New
    </Button>
  ) : null;

  return (
    <div className="space-y-6">
      <PageHeader title={title} subtitle={subtitle} actions={headerActions} />

      {/* FORM PANEL */}
      {isNewView && (
        <Panel>
          <div className="mb-6 grid grid-cols-1 gap-4 xl:grid-cols-[1.1fr_2.1fr_1fr_1.1fr]">
            <Field label="Date*">
              <Input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="h-11 rounded-xl"
              />
            </Field>

            <Field label="Account*">
              <select
                name="account_id"
                value={formData.account_id}
                onChange={handleChange}
                className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm"
              >
                <option value="">--Select--</option>
                {accounts.map((account) => (
                  <option key={account.id} value={account.id}>
                    {account.name}
                  </option>
                ))}
              </select>
            </Field>

            <div className="flex items-end">
              <button
                type="button"
                onClick={() =>
                  setFormData({
                    ...formData,
                    account_id: "",
                    account_name: "",
                  })
                }
                className="h-11 w-full rounded-xl border border-border bg-background text-sm font-semibold text-foreground transition hover:border-primary"
              >
                Reset
              </button>
            </div>

            <Field label="Against Account*">
              <select
                name="against_account_id"
                value={formData.against_account_id}
                onChange={handleChange}
                className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm"
              >
                <option value="">--Select--</option>
                {accounts.map((account) => (
                  <option key={account.id} value={account.id}>
                    {account.name}
                  </option>
                ))}
              </select>
            </Field>

            <div className="flex items-end">
              <button
                type="button"
                onClick={() =>
                  setFormData({
                    ...formData,
                    against_account_id: "",
                    against_account_name: "",
                  })
                }
                className="h-11 w-full rounded-xl border border-border bg-background text-sm font-semibold text-foreground transition hover:border-primary"
              >
                Reset
              </button>
            </div>

            <Field label="Amount">
              <Input
                type="text"
                name="amount"
                value={formData.amount}
                onChange={handleChange}
                placeholder="Amount"
                className="h-11 rounded-xl"
              />
            </Field>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-[1.2fr_1.2fr_0.9fr_0.9fr_2fr_auto]">
            <Field label="Item">
              <select
                name="item_name"
                value={formData.item_name}
                onChange={handleChange}
                className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm"
              >
                <option value="">Select Item</option>
                {items.map((item) => (
                  <option key={item.id} value={item.name}>
                    {item.name}
                  </option>
                ))}
              </select>
            </Field>

            <Field label="Rate">
              <div className="flex items-center gap-3">
                <Input
                  type="text"
                  name="rate"
                  value={formData.rate}
                  onChange={handleChange}
                  placeholder="Rate"
                  className="h-11 rounded-xl"
                />
                <label className="inline-flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    name="cut_rate"
                    checked={formData.cut_rate}
                    onChange={handleChange}
                    className="h-4 w-4 rounded border-border text-primary"
                  />
                  Cut Rate
                </label>
              </div>
            </Field>

            <Field label="Qty">
              <Input
                type="text"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                placeholder="Qty"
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

            <Field label="Narration">
              <textarea
                name="remarks"
                value={formData.remarks}
                onChange={handleChange}
                placeholder="Narration"
                className="h-28 w-full rounded-xl border border-border bg-background px-3 py-2 text-sm leading-relaxed"
              />
            </Field>

            <div className="flex items-end">
              <Button onClick={handleSubmit} className="h-11 w-full rounded-xl">
                Save
              </Button>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-[1.1fr_1.1fr]">
            <div className="rounded-3xl border border-border/60 bg-muted p-4 text-sm text-muted-foreground">
              <p className="mb-1 font-semibold uppercase tracking-[0.25em] text-primary/90">
                Selected Account Balance
              </p>
              <p className="text-base font-semibold text-foreground">
                {selectedAccountBalance}
              </p>
            </div>
            <div className="rounded-3xl border border-border/60 bg-muted p-4 text-sm text-muted-foreground">
              <p className="mb-1 font-semibold uppercase tracking-[0.25em] text-primary/90">
                Selected Against Account
              </p>
              <p className="text-base font-semibold text-foreground">
                {selectedAgainstAccountBalance} Cr
              </p>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-4 xl:grid-cols-[1.2fr_1fr]">
            <div className="rounded-3xl border border-border/60 bg-muted p-4 text-sm text-muted-foreground">
              <p className="mb-2 font-semibold text-foreground">Amount :</p>
              <p>{formData.amount ? formatINR(formData.amount) : "-"}</p>
            </div>
            <Field label="Qty Round Off">
              <Input
                type="text"
                name="qty_round_off"
                value={formData.qty_round_off}
                onChange={handleChange}
                placeholder="Qty Round Off"
                className="h-11 rounded-xl"
              />
            </Field>
          </div>

          <div className="mt-4 flex justify-end">
            <select
              className="h-11 w-40 rounded-xl border border-border bg-background px-3 text-sm"
              value="all"
              onChange={() => {}}
            >
              <option value="all">All</option>
            </select>
          </div>
        </Panel>
      )}

      {!isNewView && (
        <Panel>
          <div className="grid grid-cols-1 gap-4 xl:grid-cols-4">
            <Field label="Date">
              <Input
                type="date"
                value={filterDate}
                onChange={(e) => setFilterDate(e.target.value)}
                className="h-11 rounded-xl"
              />
            </Field>

            <Field label="Account">
              <div className="space-y-2">
                <select
                  value={filterAccount}
                  onChange={(e) => setFilterAccount(e.target.value)}
                  className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm"
                >
                  <option value="">--Select--</option>
                  {accounts.map((account) => (
                    <option key={account.id} value={account.name}>
                      {account.name}
                    </option>
                  ))}
                </select>
                <div className="flex justify-end text-xs font-semibold text-primary hover:text-primary/80">
                  <button type="button" onClick={() => setFilterAccount("")}>Reset</button>
                </div>
              </div>
            </Field>

            <Field label="Against Account">
              <div className="space-y-2">
                <select
                  value={filterAgainstAccount}
                  onChange={(e) => setFilterAgainstAccount(e.target.value)}
                  className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm"
                >
                  <option value="">--Select--</option>
                  {accounts.map((account) => (
                    <option key={account.id} value={account.name}>
                      {account.name}
                    </option>
                  ))}
                </select>
                <div className="flex justify-end text-xs font-semibold text-primary hover:text-primary/80">
                  <button type="button" onClick={() => setFilterAgainstAccount("")}>Reset</button>
                </div>
              </div>
            </Field>
          </div>
        </Panel>
      )}

      {/* TABLE PANEL */}
      {!isNewView && (
        <Panel>
          <div className="mb-4 flex items-center justify-between">
            <button
              type="button"
              className="inline-flex items-center gap-2 rounded-xl border border-border/60 bg-muted px-3 py-2 text-sm font-semibold text-foreground shadow-sm hover:bg-muted/90"
            >
              <FileText className="h-4 w-4 text-destructive" />
              Export PDF
            </button>
            <div />
          </div>
          <DataTable
            getKey={(r) => r.id}
            rows={filteredTransactions}
            columns={[
              {
                key: "action",
                label: "Action",
                render: (r) => (
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => alert(`Edit transaction ${r.id}`)}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-white hover:bg-primary/90"
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => alert(`Delete transaction ${r.id}`)}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-destructive text-white hover:bg-destructive/90"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ),
                align: "center",
              },
              {
                key: "date",
                label: "Date",
              },
              {
                key: "account_name",
                label: "Account",
                render: (r) => r.account_name ?? r.account?.name ?? "-",
              },
              {
                key: "against_account_name",
                label: "Against Account",
                render: (r) =>
                  r.against_account_name ?? r.against_account?.name ?? "-",
              },
              {
                key: "amount",
                label: "Amount",
                align: "right",
                render: (r) => formatINR(r.amount),
              },
            ]}
          />
        </Panel>
      )}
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
