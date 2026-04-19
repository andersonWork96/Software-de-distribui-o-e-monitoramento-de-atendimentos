import { Outlet } from "react-router-dom";
import { useState, createContext, useContext } from "react";
import { Sidebar } from "./Sidebar";

interface LayoutContextValue {
  abrirMenu: () => void;
}

const LayoutContext = createContext<LayoutContextValue | null>(null);

export function useLayout() {
  const ctx = useContext(LayoutContext);
  if (!ctx) {
    throw new Error("useLayout precisa estar dentro do Layout");
  }
  return ctx;
}

export function Layout() {
  const [menuAberto, setMenuAberto] = useState(false);

  return (
    <LayoutContext.Provider value={{ abrirMenu: () => setMenuAberto(true) }}>
      <div className="flex h-full">
        <Sidebar aberto={menuAberto} onFechar={() => setMenuAberto(false)} />
        <main className="flex-1 flex flex-col min-w-0 w-full">
          <Outlet />
        </main>
      </div>
    </LayoutContext.Provider>
  );
}
