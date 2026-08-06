import { createFileRoute, useNavigate } from '@tanstack/react-router';
import Button from '../components/ui/Button.tsx';
import * as layout from '../components/layout/layout.module.scss';

export const Route = createFileRoute('/')({
  component: () => {
    const navigate = useNavigate();
    
    const handleAboutClick = () => {
      navigate({ to: '/about' });
    };
    
    return (
      <div className={layout.container}>
        <h1>React Build (2026)</h1>
        <p>Vanilla build: Running Webpack, Babel, SCSS Modules and Tanstack Router.</p>
        <p><Button onClick={handleAboutClick}>About</Button></p>
      </div>
    );
  }
});
