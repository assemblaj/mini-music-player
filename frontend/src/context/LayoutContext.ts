/* eslint-disable @typescript-eslint/no-unused-vars */
import React from 'react';


export const LayoutContext = React.createContext<LayoutContextType | undefined>({
  currentValue: "/", 
  setValue:  (value: string | null) => {}
});

interface LayoutContextType {
  currentValue: string | null;
  setValue: (value:string | null) => void;
}

export function useLayout() {
  const context = React.useContext(LayoutContext);
  if (!context) {
    console.log("issue here? ")
    throw new Error("useConttext must be used within a ContextProvider");
  }
  return context;
};
