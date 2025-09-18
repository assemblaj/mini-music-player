import { useState, type ReactNode } from "react";
import { LayoutContext } from './LayoutContext.ts'; 


export function LayoutProvider({ children }: { children: ReactNode }) {
  const [currentValue, setCurrentValue] = useState<string | null>(null);

  return (
    <LayoutContext.Provider value={{ currentValue, setValue: setCurrentValue }}>
      {children}
    </LayoutContext.Provider>
  );
}


