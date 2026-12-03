import { createContext, ReactNode, useState } from "react";
import { User } from "../../features/identity/users/models/User";

interface SessionSetting {
  companyName: string;
  icon: string;
}

interface SessionData {
  setting: SessionSetting;
  updateSetting: (setting: SessionSetting) => void;
  profile: User | null;
  photo: Blob | null;
  updateProfile: (profile: User) => void;
  updatePhoto: (photo: Blob) => void;
}

const defaultSetting: SessionSetting = {
  companyName: "Advocacia Redatha",
  icon: "fa-scale-balanced",
};

export const SessionContext = createContext<SessionData>({
  setting: defaultSetting,
  updateSetting: () => {},
  profile: null,
  photo: null,
  updateProfile: () => {},
  updatePhoto: () => {},
});

export function SessionProvider({ children }: { children: ReactNode }) {
  const [setting, setSetting] = useState(defaultSetting);
  const [profile, setProfile] = useState<User | null>(null);
  const [photo, setPhoto] = useState<Blob | null>(null);

  return (
    <SessionContext.Provider value={{
      setting,
      updateSetting: setSetting,
      profile,
      photo,
      updateProfile: setProfile,
      updatePhoto: setPhoto,
    }}>
      {children}
    </SessionContext.Provider>
  );
}
