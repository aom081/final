import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
} from "react";
import itemsService from "../services/itemsService";
import { ITEM_TYPES } from "./itemsConstants";

const ItemsContext = createContext(null);

const initialState = {
  items: [],
  loading: false,
  error: null,
  lastFetched: null,
};

function reducer(state, action) {
  switch (action.type) {
    case "LOADING":
      return { ...state, loading: true, error: null };
    case "ERROR":
      return { ...state, loading: false, error: action.error };
    case "SET_ITEMS":
      return {
        ...state,
        loading: false,
        error: null,
        items: action.items,
        lastFetched: Date.now(),
      };
    case "ADD_ITEM":
      return { ...state, items: [action.item, ...state.items] };
    case "UPDATE_ITEM":
      return {
        ...state,
        items: state.items.map((i) =>
          i.itemId === action.item.itemId ? action.item : i
        ),
      };
    case "REMOVE_ITEM":
      return {
        ...state,
        items: state.items.filter((i) => i.itemId !== action.id),
      };
    default:
      return state;
  }
}

export function ItemsProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);
  const [activeType, setActiveType] = useState("ALL");

  const fetchItems = useCallback(
    async (opts = {}) => {
      dispatch({ type: "LOADING" });
      try {
        // Could branch by type; using generic list
        const data = await itemsService.list({
          type: activeType !== "ALL" ? activeType : undefined,
          ...opts,
        });
        dispatch({
          type: "SET_ITEMS",
          items: Array.isArray(data) ? data : data?.items || [],
        });
      } catch (e) {
        dispatch({ type: "ERROR", error: e.message || "Failed to load items" });
      }
    },
    [activeType]
  );

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  const createItem = async (payload) => {
    // optimistic: temp ID
    const tempId = "temp-" + Date.now();
    const optimistic = { ...payload, itemId: tempId };
    dispatch({ type: "ADD_ITEM", item: optimistic });
    try {
      const created = await itemsService.create(payload);
      dispatch({ type: "UPDATE_ITEM", item: created });
      return created;
    } catch (e) {
      dispatch({ type: "REMOVE_ITEM", id: tempId });
      throw e;
    }
  };

  const updateItem = async (id, payload) => {
    const prev = state.items.find((i) => i.itemId === id);
    if (prev) dispatch({ type: "UPDATE_ITEM", item: { ...prev, ...payload } });
    try {
      const updated = await itemsService.update(id, payload);
      dispatch({ type: "UPDATE_ITEM", item: updated });
      return updated;
    } catch (e) {
      if (prev) dispatch({ type: "UPDATE_ITEM", item: prev }); // rollback
      throw e;
    }
  };

  const deleteItem = async (id) => {
    const prev = state.items.find((i) => i.itemId === id);
    dispatch({ type: "REMOVE_ITEM", id });
    try {
      await itemsService.remove(id);
    } catch (e) {
      if (prev) dispatch({ type: "ADD_ITEM", item: prev });
      throw e;
    }
  };

  const value = useMemo(
    () => ({
      ...state,
      activeType,
      setActiveType,
      refresh: fetchItems,
      createItem,
      updateItem,
      deleteItem,
    }),
    [state, activeType, fetchItems]
  );

  return (
    <ItemsContext.Provider value={value}>{children}</ItemsContext.Provider>
  );
}

export const useItems = () => {
  const ctx = useContext(ItemsContext);
  if (!ctx) throw new Error("useItems must be used within ItemsProvider");
  return ctx;
};

export const useItem = (id) => {
  const { items } = useItems();
  return items.find((i) => i.itemId === id);
};

export default ItemsContext;
