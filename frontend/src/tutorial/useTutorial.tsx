import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export interface PassoTutorial {
  alvo?: string;
  titulo: string;
  descricao: ReactNode;
}

interface TutorialContextValue {
  ativo: boolean;
  passos: PassoTutorial[];
  passoAtual: number;
  chave?: string;
  iniciar: (passos: PassoTutorial[], chave?: string) => void;
  proximo: () => void;
  anterior: () => void;
  pular: () => void;
  fechar: () => void;
}

const TutorialContext = createContext<TutorialContextValue | null>(null);

export function useTutorial() {
  const ctx = useContext(TutorialContext);
  if (!ctx) throw new Error("useTutorial precisa estar dentro do TutorialProvider");
  return ctx;
}

export function useAutoTutorial(passos: PassoTutorial[], chave: string) {
  const { iniciar } = useTutorial();
  useEffect(() => {
    const jaViu = localStorage.getItem(`tutorial:${chave}`);
    if (jaViu) return;
    const timer = setTimeout(() => iniciar(passos, chave), 600);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [chave]);
}

export function TutorialProvider({ children }: { children: ReactNode }) {
  const [passos, setPassos] = useState<PassoTutorial[]>([]);
  const [passoAtual, setPassoAtual] = useState(0);
  const [ativo, setAtivo] = useState(false);
  const [chave, setChave] = useState<string | undefined>();

  const iniciar = useCallback((novosPassos: PassoTutorial[], novaChave?: string) => {
    setPassos(novosPassos);
    setPassoAtual(0);
    setChave(novaChave);
    setAtivo(true);
  }, []);

  const fechar = useCallback(() => {
    setAtivo(false);
    if (chave) {
      localStorage.setItem(`tutorial:${chave}`, "1");
    }
  }, [chave]);

  const pular = useCallback(() => fechar(), [fechar]);

  const proximo = useCallback(() => {
    setPassoAtual((p) => {
      if (p < passos.length - 1) return p + 1;
      fechar();
      return p;
    });
  }, [passos.length, fechar]);

  const anterior = useCallback(() => {
    setPassoAtual((p) => Math.max(0, p - 1));
  }, []);

  return (
    <TutorialContext.Provider
      value={{ ativo, passos, passoAtual, chave, iniciar, proximo, anterior, pular, fechar }}
    >
      {children}
    </TutorialContext.Provider>
  );
}
