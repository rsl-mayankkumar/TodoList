import {
  createContext,
  useCallback,
  useMemo,
  useReducer,
} from "react";
import { initialItems } from "../data/initialItems";
import { getVisibleItems } from "../utils/listHelpers";

export const AppContext = createContext(null);

const initialState = {
  items: initialItems,
  filter: "all",
};

function appReducer(state, action) {
  switch (action.type) {
    case "add":
      return {
        ...state,
        items: [
          ...state.items,
          {
            id: Date.now(),
            description: action.description,
            completed: false,
          },
        ],
      };
    case "complete":
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.id
            ? { ...item, completed: !item.completed }
            : item,
        ),
      };
    case "edit":
      return {
        ...state,
        items: state.items.map((item) =>
          item.id === action.id
            ? { ...item, description: action.description }
            : item,
        ),
      };
    case "delete":
      return {
        ...state,
        items: state.items.filter((item) => item.id !== action.id),
      };
    case "filter":
      return {
        ...state,
        filter: action.filter,
      };
    default:
      return state;
  }
}

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(appReducer, initialState);

  const visibleItems = useMemo(
    () => getVisibleItems(state.items, state.filter),
    [state.items, state.filter],
  );

  const addItem = useCallback((description) => {
    dispatch({ type: "add", description });
  }, []);

  const completeItem = useCallback((id) => {
    dispatch({ type: "complete", id });
  }, []);

  const editItem = useCallback((id, description) => {
    dispatch({ type: "edit", id, description });
  }, []);

  const deleteItem = useCallback((id) => {
    dispatch({ type: "delete", id });
  }, []);

  const setFilter = useCallback((filter) => {
    dispatch({ type: "filter", filter });
  }, []);

  const value = useMemo(
    () => ({
      items: state.items,
      filter: state.filter,
      visibleItems,
      addItem,
      completeItem,
      editItem,
      deleteItem,
      setFilter,
    }),
    [
      state.items,
      state.filter,
      visibleItems,
      addItem,
      completeItem,
      editItem,
      deleteItem,
      setFilter,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
