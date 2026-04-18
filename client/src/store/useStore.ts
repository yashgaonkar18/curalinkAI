import { create } from "zustand";
import type { Message, ResponseData } from "../types";

interface Store {
  messages: Message[];
  data: ResponseData | null;
  loading: boolean;

  addMessage: (msg: Message) => void;
  setData: (data: ResponseData) => void;
  setLoading: (loading: boolean) => void;
}

export const useStore = create<Store>((set) => ({
  messages: [],
  data: null,
  loading: false,

  addMessage: (msg) =>
    set((state) => ({ messages: [...state.messages, msg] })),

  setData: (data) => set({ data }),

  setLoading: (loading) => set({ loading }),
}));