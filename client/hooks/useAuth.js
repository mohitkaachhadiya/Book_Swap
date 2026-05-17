import { useContext } from "react";
import { Appcontex } from "../contex/Appcontex";

export const useAuth = () => useContext(Appcontex);
