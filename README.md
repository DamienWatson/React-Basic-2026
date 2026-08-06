# React Build 2026
This build is a Vanilla build, running Webpack, Babel, TypeScript & SASS Modules. 

## File Structures (src)
```
src/
├── assets/              # Static files: images, fonts, global CSS
├── components/          # GLOBAL shared components (buttons, inputs, modals)
│   ├── feedback/        # Global loaders, toast notifications
│   ├── form/            # Form wrappers
│   ├── ui/              # Shadcn/ui or primitive components
│   └── layout/          # App shells, sidebars, headers
├── config/              # Global app config, environment variables
├── features/            # THE CORE: Domain-specific modules
│   ├── authentication/
│   │   ├── api/         # API requests specific to auth (login, register)
│   │   ├── components/  # Components ONLY used in auth (LoginForm, PasswordReset)
│   │   ├── hooks/       # Hooks specific to auth (useAuthValidation)
│   │   ├── store/       # Local state slice for auth 
│   │   ├── types/       # TS interfaces for auth (User, LoginCredentials)
│   │   └── index.ts     # The Public API of this feature
│   ├── dashboard/
│   └── products/
├── hooks/               # GLOBAL custom hooks (e.g., useTheme, useWindowSize)
├── lib/                 # Pre-configured 3rd party libraries (axios, sentry)
├── pages/               # Route configurations (brings features together)
├── providers/           # Global React Context providers (Theme, AuthProvider)
├── routes/              # React Router setup
├── store/               # Global state (Zustand/Redux) - Keep this minimal!
├── types/               # Global TypeScript interfaces
└── utils/               # Global pure functions (formatters, regex)
```
