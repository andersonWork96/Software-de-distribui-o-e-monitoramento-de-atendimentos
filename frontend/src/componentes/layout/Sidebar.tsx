import { NavLink, useLocation } from "react-router-dom";
import { LayoutDashboard, Headphones, Users, Waves, X } from "lucide-react";
import clsx from "clsx";
import { useEffect } from "react";

const itens = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/atendimentos", label: "Atendimentos", icon: Headphones },
  { to: "/atendentes", label: "Atendentes", icon: Users },
];

interface Props {
  aberto: boolean;
  onFechar: () => void;
}

export function Sidebar({ aberto, onFechar }: Props) {
  const location = useLocation();

  useEffect(() => {
    onFechar();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  return (
    <>
      <div
        aria-hidden
        className={clsx(
          "fixed inset-0 bg-ink-950/60 backdrop-blur-sm z-30 transition-opacity md:hidden",
          aberto ? "opacity-100" : "opacity-0 pointer-events-none"
        )}
        onClick={onFechar}
      />

      <aside
        className={clsx(
          "bg-sidebar-gradient text-white flex flex-col border-r border-white/5 z-40",
          "fixed inset-y-0 left-0 w-64 transform transition-all duration-300 ease-out",
          aberto ? "translate-x-0" : "-translate-x-full",
          "md:static md:translate-x-0 md:w-16",
          "lg:w-64"
        )}
      >
        <div className="h-[72px] px-4 lg:px-6 border-b border-white/10 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-9 h-9 shrink-0 rounded-xl bg-gradient-to-br from-flowpay-400 to-flowpay-600 flex items-center justify-center shadow-lg shadow-flowpay-500/30">
              <Waves size={18} strokeWidth={2.5} />
            </div>
            <div className="md:hidden lg:block min-w-0">
              <div className="text-base font-bold tracking-tight leading-tight truncate">
                FlowPay
              </div>
              <div className="text-[10px] uppercase tracking-widest text-white/50 truncate">
                Central de Atendimentos
              </div>
            </div>
          </div>
          <button
            type="button"
            aria-label="Fechar menu"
            onClick={onFechar}
            className="md:hidden text-white/60 hover:text-white p-1 -mr-1"
          >
            <X size={18} />
          </button>
        </div>

        <div className="px-3 pt-4 pb-2 md:hidden lg:block">
          <div className="text-[10px] uppercase tracking-widest text-white/40 px-3 mb-2">
            Navegacao
          </div>
        </div>
        <div className="md:block lg:hidden md:pt-4" />

        <nav className="flex-1 px-2 md:px-2 lg:px-3 space-y-1">
          {itens.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              title={label}
              className={({ isActive }) =>
                clsx(
                  "flex items-center gap-3 rounded-lg text-sm font-medium transition-all group",
                  "px-3 py-2.5 md:px-0 md:py-2.5 md:justify-center lg:px-3 lg:justify-start",
                  isActive
                    ? "bg-white/10 text-white shadow-inner ring-1 ring-white/10"
                    : "text-white/60 hover:bg-white/5 hover:text-white"
                )
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    size={18}
                    strokeWidth={2.2}
                    className={clsx(
                      "shrink-0 transition-colors",
                      isActive
                        ? "text-flowpay-300"
                        : "text-white/50 group-hover:text-white/80"
                    )}
                  />
                  <span className="md:hidden lg:inline truncate">{label}</span>
                  {isActive && (
                    <span className="ml-auto w-1 h-4 bg-flowpay-400 rounded-full md:hidden lg:block" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="p-3 lg:p-4 border-t border-white/10">
          <div className="md:hidden lg:flex items-center gap-2 px-2 py-2 rounded-lg bg-white/5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse-dot" />
            <div className="flex-1 text-xs min-w-0">
              <div className="text-white/80 font-medium leading-tight">Tempo real</div>
              <div className="text-white/40 text-[10px] truncate">
                Conectado via WebSocket
              </div>
            </div>
          </div>
          <div
            className="hidden md:flex lg:hidden justify-center"
            title="Tempo real conectado"
          >
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse-dot" />
          </div>

          <div className="text-[10px] text-white/30 mt-3 px-2 md:hidden lg:block">
            v1.0.0
          </div>
        </div>
      </aside>
    </>
  );
}
