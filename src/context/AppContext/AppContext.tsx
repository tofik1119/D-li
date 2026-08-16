import {createContext} from "react";
import type {AppContextValue} from "@/context/AppContext/types.ts";

export const AppContext = createContext<AppContextValue | null>(null);