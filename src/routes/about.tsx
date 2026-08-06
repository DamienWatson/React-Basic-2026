import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/about')({
  component: () => (
    <h3>This is the About Page.</h3>
  ),
});
