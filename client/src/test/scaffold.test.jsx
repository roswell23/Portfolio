import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import App from '../App.jsx';

const clientDir = resolve(import.meta.dirname, '..', '..');
const repoRootDir = resolve(clientDir, '..');

describe('P1-S1 Vite + React Scaffold & Design Token Stylesheets', () => {
  it('renders the App shell without crashing', () => {
    render(<App />);
    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
  });

  it('contains zero backend, database, or server-auth dependencies in package.json', () => {
    const pkg = JSON.parse(readFileSync(resolve(clientDir, 'package.json'), 'utf8'));
    const allDeps = {
      ...pkg.dependencies,
      ...pkg.devDependencies,
    };
    const forbidden = ['express', 'pg', 'prisma', '@prisma/client', 'argon2', 'jsonwebtoken', 'fastify', 'koa'];
    for (const dep of forbidden) {
      expect(allDeps).not.toHaveProperty(dep);
    }
    expect(allDeps).toHaveProperty('react');
    expect(allDeps).toHaveProperty('react-dom');
    expect(allDeps).toHaveProperty('lucide-react');
  });

  it('defines all Light and Dark tokens from docs/design/tokens.json in src/styles/variables.css', () => {
    const tokens = JSON.parse(readFileSync(resolve(repoRootDir, 'docs/design/tokens.json'), 'utf8'));
    const variablesCss = readFileSync(resolve(clientDir, 'src/styles/variables.css'), 'utf8');

    const camelToKebab = (key) => key.replace(/([A-Z])/g, '-$1').toLowerCase();

    for (const [tokenKey, tokenValue] of Object.entries(tokens.themes.dark)) {
      const cssVar = `--${camelToKebab(tokenKey)}: ${tokenValue};`;
      expect(variablesCss).toContain(cssVar);
    }

    for (const [tokenKey, tokenValue] of Object.entries(tokens.themes.light)) {
      const cssVar = `--${camelToKebab(tokenKey)}: ${tokenValue};`;
      expect(variablesCss).toContain(cssVar);
    }

    expect(variablesCss).toContain(`--container-max: ${tokens.layout.containerMaxWidth};`);
    expect(variablesCss).toContain(`--ease-out: ${tokens.motion.easeOut};`);
    expect(variablesCss).toContain(`--duration-fast: ${tokens.motion.fast};`);
    expect(variablesCss).toContain(`--duration-theme: ${tokens.motion.theme};`);
    expect(variablesCss).toContain(`--duration-drawer: ${tokens.motion.drawer};`);
  });
});
