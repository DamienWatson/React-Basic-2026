import DefaultLayout from './components/layout/layout.tsx';
import Button from './components/ui/Button.tsx';

export default function App() {
  return (
    <DefaultLayout>
      <h1>React Build (2026)</h1>
      <p>Vanilla build: Running Webpack, Babel, SCSS Modules and Tanstack Router.</p>
      <p><Button>Test</Button></p>
    </DefaultLayout>
  );
};
