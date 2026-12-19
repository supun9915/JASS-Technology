import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

const MAX = 3;
interface Ctx {
  ids: string[];
  toggle: (id: string) => void;
  has: (id: string) => boolean;
  clear: () => void;
  full: boolean;
}
const C = createContext<Ctx | null>(null);

export function CompareProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);
  const value = useMemo<Ctx>(
    () => ({
      ids,
      has: (id) => ids.includes(id),
      toggle: (id) =>
        setIds((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : cur.length >= MAX ? cur : [...cur, id])),
      clear: () => setIds([]),
      full: ids.length >= MAX,
    }),
    [ids],
  );
  return <C.Provider value={value}>{children}</C.Provider>;
}

export function useCompare() {
  const v = useContext(C);
  if (!v) throw new Error("useCompare must be used inside CompareProvider");
  return v;
}
