import {AppContext} from "@/context/AppContext/AppContext.tsx";
import {useContext} from "react";

const useAppContext = () => {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useAppContext must be used inside AppProvider");
  }

  return context;
}

export default useAppContext