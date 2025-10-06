/**
 * Vite Configuration File
 * 
 * Vite is a modern build tool that provides:
 * - Lightning fast dev server with Hot Module Replacement (HMR)
 * - Optimized production builds
 * - Native ES modules support
 * - Built-in TypeScript support
 * 
 * Key Concepts:
 * - defineConfig: TypeScript-friendly configuration helper
 * - Plugins: Extend Vite's functionality (React plugin for JSX support)
 * - ES Modules: Uses import/export syntax (type: "module" in package.json)
 */

import { defineConfig } from 'vite'        // Vite's configuration helper
import react from '@vitejs/plugin-react'  // React plugin for JSX transformation

// Export default configuration object
// https://vite.dev/config/
export default defineConfig({
  plugins: [react()], // React plugin enables JSX compilation and HMR for React
  base: '/api-testing-tool/', // GitHub Pages subdirectory path
})
