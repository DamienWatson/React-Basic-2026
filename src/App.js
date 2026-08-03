import DefaultLayout from './components/layout/default-layout.jsx';
import Button from './components/ui/Button.jsx';

export default function App() {
  return (
    <DefaultLayout>
      <h1>React Build (2026)</h1>
      <p>Vanilla build: Running Webpack, Babel &amp; SCSS Modules.</p>
      <p><Button>Test</Button></p>
    </DefaultLayout>
  );
};
