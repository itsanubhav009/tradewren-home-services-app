// Lists the provider and category routes for the sitemap (run before postexport).
import { writeFileSync } from 'node:fs'
import { categories, providers } from '../src/lib/data.ts'
writeFileSync('dist/.routes.json', JSON.stringify([...categories.map((c) => `/category/${c.id}`), ...providers.map((p) => `/provider/${p.id}`)]))
