import { createContext, ReactNode, useState } from "react";

interface SessionSetting {
  companyName: string;
  icon: string;
}

interface SessionData {
  setting: SessionSetting;
  updateSetting: (setting: SessionSetting) => void;
}

const defaultSetting: SessionSetting = {
  companyName: "Advocacia Redatha",
  icon: "fa-scale-balanced",
};

export const SessionContext = createContext<SessionData>({
  setting: defaultSetting,
  updateSetting: () => {},
});

export function SessionProvider({ children }: { children: ReactNode }) {
  const [setting, setSetting] = useState(defaultSetting);

  return (
    <SessionContext.Provider value={{ setting, updateSetting: setSetting }}>
      {children}
    </SessionContext.Provider>
  );
}
