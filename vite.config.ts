
import { defineConfig } from 'vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const config = defineConfig({
  base: '/biomolecules/',
  resolve: { tsconfigPaths: true },
  plugins: [
    tailwindcss(),
    tanstackStart({
      router: {
        basepath: '/biomolecules',
      },
      prerender: {
        enabled: true,
        crawlLinks: true,
        autoStaticPathsDiscovery: true,
        autoSubfolderIndex: true,
        failOnError: true,
      },
      pages: [
        { path: '/learn/carbohydrates' },
        { path: '/learn/proteins' },
        { path: '/learn/enzymes' },
        { path: '/learn/vitamins' },
        { path: '/learn/nucleic-acids' },
        { path: '/learn/hormones' },
      ],
    }),
    viteReact(),
  ],
})

export default config
