import { Routes, Route, Navigate } from "react-router-dom";
import { Layout } from "./componentes/layout/Layout";
import { Dashboard } from "./paginas/Dashboard";
import { Atendimentos } from "./paginas/Atendimentos";
import { Atendentes } from "./paginas/Atendentes";
import { useDashboardSocket } from "./hooks/useDashboardSocket";
import { TutorialProvider } from "./tutorial/useTutorial";
import { Tutorial } from "./tutorial/Tutorial";

export default function App() {
  useDashboardSocket();

  return (
    <TutorialProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashboard />} />
          <Route path="/atendimentos" element={<Atendimentos />} />
          <Route path="/atendentes" element={<Atendentes />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Route>
      </Routes>
      <Tutorial />
    </TutorialProvider>
  );
}
