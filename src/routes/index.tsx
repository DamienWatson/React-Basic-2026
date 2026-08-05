import * as React from 'react';
import { Link, createFileRoute } from '@tanstack/react-router';
import DefaultLayout from '../components/layout/default-layout.tsx';
import Button from '../components/ui/Button.tsx';

export const Route = createFileRoute('/')({
  component: IndexComponent,
});

function IndexComponent() {
  return (
    <DefaultLayout>
      <h1>React Build (2026)</h1>
      <p>Vanilla build: Running Webpack, Babel &amp; SCSS Modules.</p>
      <p><Button>Test</Button></p>
    </DefaultLayout>
  );
}