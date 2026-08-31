import { useContext } from "react";
import { AppContext } from "../context/AppContext";

export function useTaskList() {
  const context = useContext(AppContext);

  if (!context) {
    throw new Error("useTaskList must be used inside AppProvider");
  }

  return context;
}
