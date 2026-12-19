// @ts-check
import { defineConfig } from 'astro/config';

// Al publicarse con GitHub Actions, GitHub define GITHUB_REPOSITORY ("usuario/repo").
// Con eso se calcula la dirección del sitio sin configurar nada a mano:
//  - repo "usuario.github.io" → https://usuario.github.io/
//  - cualquier otro nombre    → https://usuario.github.io/nombre-del-repo/
// En tu computadora (npm run dev) la base es "/".
const [owner, repo] = (process.env.GITHUB_REPOSITORY ?? '').split('/');
const isUserSite = repo && owner && repo.toLowerCase() === `${owner.toLowerCase()}.github.io`;

export default defineConfig({
  site: owner ? `https://${owner.toLowerCase()}.github.io` : 'http://localhost:4321',
  base: repo && !isUserSite ? `/${repo}` : '/',
});
