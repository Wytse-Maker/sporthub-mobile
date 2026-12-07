import { createContext, useContext, useState } from "react";

const SettingsContext = createContext(null);

export const SettingsProvider = ({ children }) => {
  const [showPastEvents, setShowPastEvents] = useState(true);

  return (
    <SettingsContext.Provider
      value={{
        showPastEvents,
        setShowPastEvents,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  return useContext(SettingsContext);
};
