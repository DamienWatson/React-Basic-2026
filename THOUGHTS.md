# Structure Breakdown

## State management
### Server State

Example:
```
import { useQuery } from '@tanstack/react-query';
import { axiosInstance } from '@/lib/axios';

export const useGetProducts = () => {
  return useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const { data } = await axiosInstance.get('/products');
      return data;
    },
  });
};
```

### Client State
In most cases Redux is more Heavy than what is required. Investigate Lighter weight state management like Zustand.

Example:
```
import { create } from 'zustand';

interface ThemeState {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

export const useThemeStore = create<ThemeState>((set) => ({
  theme: 'light',
  toggleTheme: () => set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),
}));
```