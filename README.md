# React Build 2026

Structure Breakdown
// https://medium.com/@kasunnadeera100/how-to-structure-a-scalable-react-project-2026-guide-d533298dff24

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

## Structures (src)

### Components
components/
├── feedback/            # Global loaders, toast notifications
├── form/                # Form wrappers
├── layout/              # Page structures and layouts
└── ui/                  # Base primitives
    ├── Button.tsx
    ├── Input.tsx
    └── Dialog.tsx

### Authentication
features/authentication/
├── api/                 # API requests specific to auth (login, register)
├── components/          # Components ONLY used in auth (LoginForm, PasswordReset)
├── hooks/               # Hooks specific to auth (useAuthValidation)
├── store/               # Local state slice for auth 
├── types/               # TS interfaces for auth (User, LoginCredentials)
└── index.ts             # The Public API of this feature

### Lib & Utils
lib/                     # Configuring third party libraries
utils/                   # Pure JaveScript functions

### Routing & Pages
Pages contain close to no logic, just used for mapping out the URL route.