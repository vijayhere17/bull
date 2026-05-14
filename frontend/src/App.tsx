import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/ThemeProvider";
import AppLayout from "@/components/AppLayout";
import Dashboard from "./pages/Dashboard";
import SodaEntry from "./pages/SodaEntry";
import Transactions from "./pages/Transactions";
import PartySummary from "./pages/PartySummary";
import {
  PartiesPage,
  BanksPage,
  AccountsPage,
  ItemsPage,
} from "./pages/Masters";
import {
  BankSummary,
  ItemLedger,
  PartyLedger,
  CashBankLedger,
  SodaReport,
  BankContra,
  BankContraNew,
  Havaalo,
  HavaaloNew,
  StockPage,
  StockNewPage,
  TransferPage,
  TransferNewPage,
  SodaSummary2,
  TdsReport,
  Shortcuts,
} from "./pages/Reports";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <ThemeProvider>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <Routes>
            <Route element={<AppLayout />}>
              <Route path="/" element={<Dashboard />} />
              <Route path="/soda-entry" element={<SodaEntry />} />
              <Route
                path="/transaction"
                element={<Transactions view="new" />}
              />
              <Route
                path="/transaction/list"
                element={<Transactions view="list" />}
              />
              <Route
                path="/transaction/receipts"
                element={<Transactions filter="receipt" view="list" />}
              />
              <Route
                path="/transaction/payments"
                element={<Transactions filter="payment" view="list" />}
              />
              <Route path="/masters/parties" element={<PartiesPage />} />
              <Route path="/masters/accounts" element={<AccountsPage />} />
              <Route path="/masters/items" element={<ItemsPage />} />
              <Route path="/masters/banks" element={<BanksPage />} />
              <Route path="/report/party-summary" element={<PartySummary />} />
              <Route path="/report/bank-summary" element={<BankSummary />} />
              <Route path="/report/item-ledger" element={<ItemLedger />} />
              <Route path="/report/party-ledger" element={<PartyLedger />} />
              <Route
                path="/report/cash-bank-ledger"
                element={<CashBankLedger />}
              />
              <Route path="/report/soda" element={<SodaReport />} />
              <Route path="/bank-contra" element={<BankContra />} />
              <Route path="/bank-contra/new" element={<BankContraNew />} />
              <Route path="/havaalo" element={<Havaalo />} />
              <Route path="/havaalo/new" element={<HavaaloNew />} />
              <Route path="/rani" element={<StockPage kind="Rani" />} />

              <Route path="/rani/new" element={<StockNewPage kind="Rani" />} />
              <Route
                path="/rani-transfer"
                element={<TransferPage kind="Rani" />}
              />
              <Route
                path="/rani-transfer/new"
                element={<TransferNewPage kind="Rani" />}
              />
              <Route path="/rupu" element={<StockPage kind="Rupu" />} />
              <Route path="/rupu/new" element={<StockNewPage kind="Rupu" />} />
              <Route
                path="/rupu-transfer"
                element={<TransferPage kind="Rupu" />}
              />
              <Route
                path="/rupu-transfer/new"
                element={<TransferNewPage kind="Rupu" />}
              />
              <Route path="/soda-summary-2" element={<SodaSummary2 />} />
              <Route path="/tds-report" element={<TdsReport />} />
              <Route path="/shortcuts" element={<Shortcuts />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </ThemeProvider>
  </QueryClientProvider>
);

export default App;
