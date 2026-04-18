import { defineConfig } from 'vite'
import { resolve } from 'path'

export default defineConfig({
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        about: resolve(__dirname, 'about.html'),
        aocf: resolve(__dirname, 'aocf.html'),
        blog: resolve(__dirname, 'blog.html'),
        team: resolve(__dirname, 'team.html'),
        'intake-form': resolve(__dirname, 'intake-form.html'),
        'adeyemi-olugbode-2': resolve(__dirname, 'adeyemi-olugbode-2.html'),
        'emem-udo': resolve(__dirname, 'emem-udo.html'),
        'tolu-adeyemi': resolve(__dirname, 'tolu-adeyemi.html'),
        'elderly-care-programs': resolve(__dirname, 'elderly-care-programs.html'),
        'educational-support-initiatives': resolve(__dirname, 'educational-support-initiatives.html'),
        'community-empowerment-projects': resolve(__dirname, 'community-empowerment-projects.html'),
        'empowering-change-through-education': resolve(__dirname, 'empowering-change-through-education.html'),
      },
    },
  },
})
