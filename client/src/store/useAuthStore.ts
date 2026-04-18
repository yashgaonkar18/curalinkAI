import { create } from "zustand";

interface User {
  _id: string;
  name: string;
  email: string;
  token: string;
}

interface AuthStore {
  user: User | null;
  loading: boolean;
  setUser: (user: User | null) => void;
  setLoading: (loading: boolean) => void;
  logout: () => void;
}

export const useAuthStore = create<AuthStore>((set) => ({
  user: JSON.parse(localStorage.getItem('userInfo') || 'null'),
  loading: false,
  setUser: (user) => {
    if (user) {
        localStorage.setItem('userInfo', JSON.stringify(user));
    } else {
        localStorage.removeItem('userInfo');
    }
    set({ user });
  },
  setLoading: (loading) => set({ loading }),
  logout: () => {
    localStorage.removeItem('userInfo');
    set({ user: null });
  }
}));
