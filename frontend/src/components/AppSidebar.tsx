import { NavLink, useLocation } from "react-router-dom";
import {
  LayoutDashboard,
  Database,
  FileEdit,
  ArrowLeftRight,
  FileBarChart,
  Building2,
  Package,
  Users,
  Wallet,
  FileText,
  Banknote,
  Truck,
  Crown,
  Repeat,
  Gem,
  Shuffle,
  Receipt,
  Zap,
  ChevronRight,
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  useSidebar,
} from "@/components/ui/sidebar";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";

type Item = { title: string; url: string; icon: any };
type Group = { title: string; icon: any; items: Item[] };

const flat: Item[] = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Soda Entry", url: "/soda-entry", icon: FileEdit },
];

const groups: Group[] = [
  {
    title: "Masters",
    icon: Database,
    items: [
      { title: "Accounts", url: "/masters/accounts", icon: Wallet },
      { title: "Items", url: "/masters/items", icon: Package },
    ],
  },
  {
    title: "Transaction",
    icon: ArrowLeftRight,
    items: [
      { title: "Add New", url: "/transaction", icon: FileEdit },
      { title: "List", url: "/transaction/list", icon: ArrowLeftRight },
    ],
  },
  {
    title: "Report",
    icon: FileBarChart,
    items: [
      { title: "Party Summary", url: "/report/party-summary", icon: Users },
      { title: "Bank Summary", url: "/report/bank-summary", icon: Building2 },
      { title: "Item Ledger", url: "/report/item-ledger", icon: Package },
      { title: "Party Ledger", url: "/report/party-ledger", icon: FileText },
      {
        title: "Cash/Bank Ledger",
        url: "/report/cash-bank-ledger",
        icon: Wallet,
      },
      { title: "Soda Report", url: "/report/soda", icon: Truck },
    ],
  },
  {
    title: "Bank Contra",
    icon: Repeat,
    items: [
      { title: "Add New", url: "/bank-contra/new", icon: FileEdit },
      { title: "List", url: "/bank-contra", icon: ArrowLeftRight },
    ],
  },
  {
    title: "Havaalo",
    icon: Truck,
    items: [{ title: "Havaalo Entries", url: "/havaalo", icon: FileText }],
  },
  {
    title: "Rani",
    icon: Crown,
    items: [
      { title: "Add New", url: "/rani/new", icon: FileEdit },
      { title: "List", url: "/rani", icon: ArrowLeftRight },
    ],
  },
  {
    title: "Rani Transfer",
    icon: Shuffle,
    items: [
      { title: "Add New", url: "/rani-transfer/new", icon: FileEdit },
      { title: "List", url: "/rani-transfer", icon: ArrowLeftRight },
    ],
  },
  {
    title: "Rupu",
    icon: Gem,
    items: [
      { title: "Add New", url: "/rupu/new", icon: FileEdit },
      { title: "List", url: "/rupu", icon: ArrowLeftRight },
    ],
  },
  {
    title: "Rupu Transfer",
    icon: Shuffle,
    items: [
      { title: "Add New", url: "/rupu-transfer/new", icon: FileEdit },
      { title: "List", url: "/rupu-transfer", icon: ArrowLeftRight },
    ],
  },
];

const tail: Item[] = [
  { title: "Soda Txn Summary 2", url: "/soda-summary-2", icon: FileBarChart },
  { title: "TDS Report", url: "/tds-report", icon: FileText },
  { title: "All Shortcuts", url: "/shortcuts", icon: Zap },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const { pathname } = useLocation();
  const isActive = (u: string) => pathname === u;

  const linkCls = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
      isActive
        ? "bg-sidebar-primary text-sidebar-primary-foreground shadow-soft"
        : "text-sidebar-foreground/85 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
    }`;

  return (
    <Sidebar collapsible="icon" className="border-r-0">
      <SidebarHeader className="gradient-sidebar border-b border-sidebar-border/40 px-4 py-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 backdrop-blur-sm ring-1 ring-white/20">
            <Gem className="h-5 w-5 text-white" />
          </div>
          {!collapsed && (
            <div className="leading-tight">
              <div className="text-lg font-extrabold tracking-tight text-white">
                Bullion
              </div>
              <div className="text-[11px] uppercase tracking-widest text-white/70">
                Console
              </div>
            </div>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent className="gradient-sidebar px-2 py-3">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {flat.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton
                    asChild
                    isActive={isActive(item.url)}
                    className="hover:bg-transparent"
                  >
                    <NavLink to={item.url} end className={linkCls}>
                      <item.icon className="h-4 w-4 shrink-0" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        {groups.map((group) => {
          const open = group.items.some((i) => isActive(i.url));
          if (collapsed) {
            return (
              <SidebarGroup key={group.title}>
                <SidebarGroupContent>
                  <SidebarMenu>
                    {group.items.map((item) => (
                      <SidebarMenuItem key={item.url}>
                        <SidebarMenuButton
                          asChild
                          isActive={isActive(item.url)}
                          className="hover:bg-transparent"
                        >
                          <NavLink
                            to={item.url}
                            className={linkCls}
                            title={item.title}
                          >
                            <item.icon className="h-4 w-4 shrink-0" />
                          </NavLink>
                        </SidebarMenuButton>
                      </SidebarMenuItem>
                    ))}
                  </SidebarMenu>
                </SidebarGroupContent>
              </SidebarGroup>
            );
          }
          return (
            <Collapsible
              key={group.title}
              defaultOpen={open}
              className="group/coll"
            >
              <SidebarGroup>
                <CollapsibleTrigger className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-[11px] font-semibold uppercase tracking-widest text-white/60 hover:text-white">
                  <span className="flex items-center gap-2">
                    <group.icon className="h-3.5 w-3.5" />
                    {group.title}
                  </span>
                  <ChevronRight className="h-3.5 w-3.5 transition-transform group-data-[state=open]/coll:rotate-90" />
                </CollapsibleTrigger>
                <CollapsibleContent>
                  <SidebarGroupContent>
                    <SidebarMenu>
                      {group.items.map((item) => (
                        <SidebarMenuItem key={item.url}>
                          <SidebarMenuButton
                            asChild
                            isActive={isActive(item.url)}
                            className="hover:bg-transparent"
                          >
                            <NavLink to={item.url} className={linkCls}>
                              <item.icon className="h-4 w-4 shrink-0" />
                              <span>{item.title}</span>
                            </NavLink>
                          </SidebarMenuButton>
                        </SidebarMenuItem>
                      ))}
                    </SidebarMenu>
                  </SidebarGroupContent>
                </CollapsibleContent>
              </SidebarGroup>
            </Collapsible>
          );
        })}

        <SidebarGroup>
          <SidebarGroupLabel className="text-white/60">
            {!collapsed ? "More" : ""}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {tail.map((item) => (
                <SidebarMenuItem key={item.url}>
                  <SidebarMenuButton
                    asChild
                    isActive={isActive(item.url)}
                    className="hover:bg-transparent"
                  >
                    <NavLink to={item.url} className={linkCls}>
                      <item.icon className="h-4 w-4 shrink-0" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
