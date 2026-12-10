// Packages the Next.js standalone build into a folder IIS can serve directly.
//
//   npm run build:iis      ->  dist/iis/   (copy this folder's contents to the IIS site)
//
// `next build` with output:'standalone' writes .next/standalone/server.js plus the
// minimal node_modules it needs, but leaves out public/ and .next/static/ (they are
// meant to be served separately). This script puts them back alongside server.js
// and adds the IIS web.config, so the result is one self-contained folder.
import { cpSync, existsSync, mkdirSync, rmSync, readdirSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const root = process.cwd()
const standalone = join(root, '.next', 'standalone')
const out = join(root, 'dist', 'iis')

if (!existsSync(join(standalone, 'server.js'))) {
  console.error('No .next/standalone/server.js found. Run `next build` first (output: "standalone").')
  process.exit(1)
}

rmSync(out, { recursive: true, force: true })
mkdirSync(out, { recursive: true })

// 1. The standalone server and its traced node_modules
cpSync(standalone, out, { recursive: true })
// 2. Static assets the standalone server expects next to it
cpSync(join(root, '.next', 'static'), join(out, '.next', 'static'), { recursive: true })
cpSync(join(root, 'public'), join(out, 'public'), { recursive: true })
// 3. IIS config + a folder for Node's stdout logs
cpSync(join(root, 'deploy', 'iis', 'web.config'), join(out, 'web.config'))
mkdirSync(join(out, 'logs'), { recursive: true })
writeFileSync(join(out, 'logs', 'README.txt'), 'Node.js output logs written by IIS HttpPlatformHandler.\n')

// Never ship local env files: production secrets are set on the server.
for (const f of readdirSync(out)) {
  if (f === '.env' || f.startsWith('.env.')) rmSync(join(out, f), { force: true })
}

// Sanity check: the Prisma query engine must be present or every DB call fails.
const prismaDir = join(out, 'node_modules', '.prisma', 'client')
const engines = existsSync(prismaDir) ? readdirSync(prismaDir).filter(f => f.includes('query_engine')) : []
if (!engines.length) {
  console.error('Prisma query engine missing from the package (node_modules/.prisma/client). Aborting.')
  process.exit(1)
}

console.log(`IIS package ready: ${out}`)
console.log(`  Prisma engine(s): ${engines.join(', ')}`)
