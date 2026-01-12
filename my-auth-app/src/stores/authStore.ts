import { create } from 'zustand';

interface AuthState {
  isAuthenticated: boolean;
  user: any | null;
  token: string | null;
  login: (token: string, user: any) => void;
  logout: () => void;
}

// Function to get initial state from localStorage
const getInitialAuthState = (): Omit<AuthState, 'login' | 'logout'> => {
  if (typeof window !== 'undefined') {
    const storedToken = localStorage.getItem('authToken');
    const storedUser = localStorage.getItem('authUser');
    
    return {
      isAuthenticated: !!storedToken,
      token: storedToken,
      user: storedUser ? JSON.parse(storedUser) : null,
    };
  }
  
  return {
    isAuthenticated: false,
    user: null,
    token: null,
  };
};

export const useAuthStore = create<AuthState>((set) => ({
  ...getInitialAuthState(),
  login: (token, user) => {
    localStorage.setItem('authToken', token);
    localStorage.setItem('authUser', JSON.stringify(user));
    set({ isAuthenticated: true, token, user });
  },
  logout: () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('authUser');
    set({ isAuthenticated: false, user: null, token: null });
  },
}));