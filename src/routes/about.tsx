import { createFileRoute } from '@tanstack/react-router'
import * as layout from '../components/layout/layout.module.scss';

export const Route = createFileRoute('/about')({
  component: () => (
    <div className={layout.container}>
      <h3>This is the About Page</h3>
    </div>
  ),
});
