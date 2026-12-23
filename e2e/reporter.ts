import { fileURLToPath } from 'node:url'

export const reporter: [string][] = [[fileURLToPath(import.meta.resolve('playwright-ctrf-json-reporter'))]]
