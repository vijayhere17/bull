import { useEffect, useState } from "react";
import { PageHeader, Panel, DataTable } from "@/components/ui/page-parts";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus, Edit3, Trash2 } from "lucide-react";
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

// ======================
// PARTIES PAGE
// ======================

export function PartiesPage() {
  const [parties, setParties] = useState<any[]>([]);

  const [formData, setFormData] = useState({
    name: "",
    gold_balance: "",
    silver_balance: "",
    cash_balance: "",
  });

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
    fetchParties();
  }, []);

  // HANDLE CHANGE
  const handleChange = (e: any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // SAVE PARTY
  const handleSubmit = async () => {
    try {
      await api.post("/parties", formData);

      alert("Party Added Successfully");

      fetchParties();

      setFormData({
        name: "",
        gold_balance: "",
        silver_balance: "",
        cash_balance: "",
      });
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Parties"
        subtitle="Master list of every party you trade with."
        actions={
          <Button className="rounded-xl">
            <Plus className="mr-2 h-4 w-4" />
            Add Party
          </Button>
        }
      />

      {/* ADD PARTY FORM */}
      <Panel>
        <h2 className="mb-4 text-lg font-bold">Add Party</h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Input
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Party Name"
            className="h-11 rounded-xl"
          />

          <Input
            type="number"
            name="gold_balance"
            value={formData.gold_balance}
            onChange={handleChange}
            placeholder="Gold Balance"
            className="h-11 rounded-xl"
          />

          <Input
            type="number"
            name="silver_balance"
            value={formData.silver_balance}
            onChange={handleChange}
            placeholder="Silver Balance"
            className="h-11 rounded-xl"
          />

          <Input
            type="number"
            name="cash_balance"
            value={formData.cash_balance}
            onChange={handleChange}
            placeholder="Cash Balance"
            className="h-11 rounded-xl"
          />
        </div>

        <div className="mt-4">
          <Button onClick={handleSubmit} className="rounded-xl">
            Save Party
          </Button>
        </div>
      </Panel>

      {/* PARTY TABLE */}
      <Panel>
        <DataTable
          getKey={(r) => r.id}
          rows={parties}
          columns={[
            {
              key: "name",
              label: "Name",
            },
            {
              key: "gold_balance",
              label: "Gold",
              align: "right",
              render: (r) => `${formatNum(r.gold_balance)} g`,
            },
            {
              key: "silver_balance",
              label: "Silver",
              align: "right",
              render: (r) => `${formatNum(r.silver_balance)} g`,
            },
            {
              key: "cash_balance",
              label: "Balance",
              align: "right",
              render: (r) => formatINR(r.cash_balance),
            },
          ]}
        />
      </Panel>
    </div>
  );
}

// ======================
// BANKS PAGE
// ======================

export function BanksPage() {
  const [banks, setBanks] = useState<any[]>([]);

  const [formData, setFormData] = useState({
    name: "",
    type: "",
    balance: "",
  });

  // FETCH BANKS
  const fetchBanks = async () => {
    try {
      const response = await api.get("/banks");

      setBanks(response.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchBanks();
  }, []);

  // HANDLE CHANGE
  const handleChange = (e: any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // SAVE BANK
  const handleSubmit = async () => {
    try {
      await api.post("/banks", formData);

      alert("Bank Added Successfully");

      fetchBanks();

      setFormData({
        name: "",
        type: "",
        balance: "",
      });
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Banks"
        subtitle="All operating bank accounts."
        actions={
          <Button className="rounded-xl">
            <Plus className="mr-2 h-4 w-4" />
            Add Bank
          </Button>
        }
      />

      {/* ADD BANK FORM */}
      <Panel>
        <h2 className="mb-4 text-lg font-bold">Add Bank</h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {/* BANK NAME */}
          <Input
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Bank Name"
            className="h-11 rounded-xl"
          />

          {/* BANK TYPE */}
          <select
            name="type"
            value={formData.type}
            onChange={handleChange}
            className="h-11 rounded-xl border border-border bg-background px-3 text-sm"
          >
            <option value="">Select Type</option>
            <option value="Current">Current</option>
            <option value="Savings">Savings</option>
          </select>

          {/* BALANCE */}
          <Input
            type="number"
            name="balance"
            value={formData.balance}
            onChange={handleChange}
            placeholder="Balance"
            className="h-11 rounded-xl"
          />
        </div>

        <div className="mt-4">
          <Button onClick={handleSubmit} className="rounded-xl">
            Save Bank
          </Button>
        </div>
      </Panel>

      {/* BANK TABLE */}
      <Panel>
        <DataTable
          getKey={(r) => r.id}
          rows={banks}
          columns={[
            {
              key: "name",
              label: "Account",
            },
            {
              key: "type",
              label: "Type",
            },
            {
              key: "balance",
              label: "Balance",
              align: "right",
              render: (r) => formatINR(r.balance),
            },
          ]}
        />
      </Panel>
    </div>
  );
}

// ======================
// ACCOUNTS PAGE
// ======================

export function AccountsPage() {
  const [accounts, setAccounts] = useState<any[]>([]);

  const [formData, setFormData] = useState({
    name: "",
    account_group: "",
    address: "",
    mobile_no: "",
    opening_gold: "",
    opening_silver: "",
    opening_amount: "",
    tds: "",
    is_cash_bank: false,
  });

  // FETCH ACCOUNTS
  const fetchAccounts = async () => {
    try {
      const response = await api.get("/accounts");
      setAccounts(response.data.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchAccounts();
  }, []);

  // HANDLE CHANGE
  const handleChange = (e: any) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  // SAVE ACCOUNT
  const handleSubmit = async () => {
    try {
      await api.post("/accounts", formData);

      alert("Account Added Successfully");

      fetchAccounts();

      setFormData({
        name: "",
        account_group: "",
        address: "",
        mobile_no: "",
        opening_gold: "",
        opening_silver: "",
        opening_amount: "",
        tds: "",
        is_cash_bank: false,
      });
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Accounts"
        subtitle="Master account chart with opening balances and cash-bank flags."
        actions={
          <Button className="rounded-xl">
            <Plus className="mr-2 h-4 w-4" />
            Add Account
          </Button>
        }
      />

      {/* ADD ACCOUNT FORM */}
      <Panel>
        <h2 className="mb-4 text-lg font-bold">Add Account</h2>

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-12">
          <div className="xl:col-span-5">
            <Input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Account Name"
              className="h-11 rounded-xl"
            />
          </div>

          <div className="xl:col-span-3">
            <select
              name="account_group"
              value={formData.account_group}
              onChange={handleChange}
              className="h-11 w-full rounded-xl border border-border bg-background px-3 text-sm"
            >
              <option value="">Select Account Group</option>
              <option value="Party">Party</option>
              <option value="Bank">Bank</option>
              <option value="Cash">Cash</option>
              <option value="Expense">Expense</option>
            </select>
          </div>

          <div className="xl:col-span-4">
            <Input
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Address"
              className="h-11 rounded-xl"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 xl:grid-cols-12 mt-4">
          <div className="xl:col-span-2">
            <Input
              name="mobile_no"
              value={formData.mobile_no}
              onChange={handleChange}
              placeholder="Mobile No"
              className="h-11 rounded-xl"
            />
          </div>

          <div className="xl:col-span-2">
            <Input
              type="number"
              name="opening_gold"
              value={formData.opening_gold}
              onChange={handleChange}
              placeholder="Opening Gold"
              className="h-11 rounded-xl"
            />
          </div>

          <div className="xl:col-span-2">
            <Input
              type="number"
              name="opening_silver"
              value={formData.opening_silver}
              onChange={handleChange}
              placeholder="Opening Silver"
              className="h-11 rounded-xl"
            />
          </div>

          <div className="xl:col-span-2">
            <Input
              type="number"
              name="opening_amount"
              value={formData.opening_amount}
              onChange={handleChange}
              placeholder="Opening Amount"
              className="h-11 rounded-xl"
            />
          </div>

          <div className="xl:col-span-2">
            <Input
              type="number"
              name="tds"
              value={formData.tds}
              onChange={handleChange}
              placeholder="TDS (%)"
              className="h-11 rounded-xl"
            />
          </div>

          <div className="xl:col-span-2 flex items-end justify-between gap-4">
            <label className="inline-flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                name="is_cash_bank"
                checked={formData.is_cash_bank}
                onChange={handleChange}
                className="h-4 w-4 rounded border-border text-primary"
              />
              Is Cash Bank
            </label>
            <Button onClick={handleSubmit} className="rounded-xl px-6">
              Save
            </Button>
          </div>
        </div>
      </Panel>

      {/* ACCOUNTS TABLE */}
      <Panel>
        <DataTable
          getKey={(r) => r.id}
          rows={accounts}
          columns={[
            {
              key: "action",
              label: "Action",
              align: "center",
              render: (r) => (
                <div className="flex items-center justify-center gap-2">
                  <Button
                    variant="secondary"
                    size="sm"
                    className="px-2"
                    onClick={() => console.log("Edit account", r.id)}
                  >
                    <Edit3 className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    className="px-2"
                    onClick={() => console.log("Delete account", r.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              ),
            },
            {
              key: "name",
              label: "Account Name",
            },
            {
              key: "account_group",
              label: "Account Group",
            },
            {
              key: "mobile_no",
              label: "Mobile No",
            },
            {
              key: "address",
              label: "Address",
            },
            {
              key: "tds",
              label: "TDS",
              align: "right",
              render: (r) => formatNum(r.tds),
            },
            {
              key: "is_cash_bank",
              label: "Is Cash Bank",
              render: (r) => (r.is_cash_bank ? "Yes" : "No"),
            },
          ]}
        />
      </Panel>
    </div>
  );
}

// ======================
// ITEMS PAGE
// ======================

export function ItemsPage() {
  const [items, setItems] = useState<any[]>([]);

  const [formData, setFormData] = useState({
    name: "",
    opening_stock: "",
  });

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
    fetchItems();
  }, []);

  // HANDLE CHANGE
  const handleChange = (e: any) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // SAVE ITEM
  const handleSubmit = async () => {
    try {
      await api.post("/items", {
        name: formData.name,
        opening_stock: formData.opening_stock,
      });

      alert("Item Added Successfully");

      fetchItems();

      setFormData({
        name: "",
        opening_stock: "",
      });
    } catch (error) {
      console.log(error);
      alert("Something went wrong");
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Items"
        subtitle="Bullion inventory stock management."
        actions={
          <Button className="rounded-xl">
            <Plus className="mr-2 h-4 w-4" />
            Add Item
          </Button>
        }
      />

      {/* ADD ITEM FORM */}
      <Panel>
        <h2 className="mb-4 text-lg font-bold">Add Item</h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* ITEM NAME */}
          <Input
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Item Name"
            className="h-11 rounded-xl"
          />

          {/* OPENING STOCK */}
          <Input
            type="number"
            name="opening_stock"
            value={formData.opening_stock}
            onChange={handleChange}
            placeholder="Opening Stock"
            className="h-11 rounded-xl"
          />
        </div>

        <div className="mt-4">
          <Button onClick={handleSubmit} className="rounded-xl">
            Save Item
          </Button>
        </div>
      </Panel>

      {/* ITEMS TABLE */}
      <Panel>
        <DataTable
          getKey={(r) => r.id}
          rows={items}
          columns={[
            {
              key: "name",
              label: "Item",
            },
            {
              key: "opening_stock",
              label: "Opening",
              align: "right",
              render: (r) => formatNum(r.opening_stock),
            },
            {
              key: "stock",
              label: "Current Stock",
              align: "right",
              render: (r) => formatNum(r.stock),
            },
          ]}
        />
      </Panel>
    </div>
  );
}
