import { useQueryClient } from '@tanstack/react-query';
import {
  BookOpen,
  ChevronRight,
  FileSpreadsheet,
  LogOut,
  Receipt,
  Settings,
  ShoppingBag,
  Terminal,
  Users,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { logoutRequest } from '@/api/modules/auth';
import { Card } from '@/components/ui';
import { env } from '@/lib/env';
import { getRefreshToken } from '@/lib/tokenStorage';
import { useAuthStore } from '@/store/authStore';

const MENU_ITEMS = [
  {
    to: '/sales?tab=purchases',
    title: 'Purchases & Returns',
    subtitle: 'Vendor bills, settlements & debit/credit notes',
    icon: ShoppingBag,
    color: 'bg-sky-50 text-sky-600 dark:bg-sky-950/60 dark:text-sky-400',
  },
  {
    to: '/more/royalties',
    title: 'Author Royalties',
    subtitle: 'Payable balances, earned royalties & sales share',
    icon: BookOpen,
    color: 'bg-olive-50 text-olive-700 dark:bg-olive-950/60 dark:text-olive-400',
  },
  {
    to: '/more/staff',
    title: 'Staff & Cashiers',
    subtitle: 'Live counters, daily shift reports & salaries',
    icon: Users,
    color: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-950/60 dark:text-indigo-400',
  },
  {
    to: '/more/tax',
    title: 'Tax Reports (GST)',
    subtitle: 'Output tax, input credit & net GST liability',
    icon: Receipt,
    color: 'bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400',
  },
  {
    to: '/more/settings',
    title: 'Settings & Security',
    subtitle: 'Theme, PIN app lock, install app & profile',
    icon: Settings,
    color: 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300',
  },
] as const;

export function MorePage() {
  const queryClient = useQueryClient();
  const user = useAuthStore((s) => s.user);
  const clearSession = useAuthStore((s) => s.clearSession);

  const handleLogout = async () => {
    const refresh = getRefreshToken();
    await logoutRequest(refresh);
    queryClient.clear();
    clearSession();
  };

  return (
    <div className="space-y-4">
      <Card className="flex items-center gap-3">
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-olive-600 text-lg font-bold text-white">
          {(user?.name || 'O').charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-bold text-slate-900 dark:text-slate-100">
            {user?.name || 'Chairman'}
          </p>
          <p className="truncate text-xs text-slate-500 dark:text-slate-400">
            {user?.role || 'Owner'} · {user?.username || 'Olive Publications'}
          </p>
        </div>
      </Card>

      <Card padded={false} className="divide-y divide-slate-100 dark:divide-slate-800">
        {MENU_ITEMS.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.to}
              to={item.to}
              className="tap-press flex min-h-[64px] items-center justify-between gap-3 px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800/50"
            >
              <div className="flex min-w-0 items-center gap-3">
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${item.color}`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {item.title}
                  </p>
                  <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                    {item.subtitle}
                  </p>
                </div>
              </div>
              <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
            </Link>
          );
        })}

        {env.isDev && (
          <Link
            to="/dev/inspector"
            className="tap-press flex min-h-[64px] items-center justify-between gap-3 px-4 py-3 hover:bg-slate-50 dark:hover:bg-slate-800/50"
          >
            <div className="flex min-w-0 items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-400">
                <Terminal className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                  API Inspector (Dev)
                </p>
                <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                  Test endpoints &amp; inspect raw JSON payloads
                </p>
              </div>
            </div>
            <ChevronRight className="h-4 w-4 shrink-0 text-slate-400" />
          </Link>
        )}
      </Card>

      <Card className="flex items-center gap-3 bg-slate-100/70 dark:bg-slate-900/60">
        <FileSpreadsheet className="h-4 w-4 shrink-0 text-slate-400" />
        <p className="text-[11px] text-slate-500 dark:text-slate-400">
          All financial figures are read-only executive summaries from Olive Publications ERP.
        </p>
      </Card>

      <button
        type="button"
        onClick={handleLogout}
        className="tap-press flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl border border-red-200 bg-red-50 px-4 text-sm font-semibold text-red-700 hover:bg-red-100 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-300"
      >
        <LogOut className="h-4 w-4" />
        Logout
      </button>
    </div>
  );
}
