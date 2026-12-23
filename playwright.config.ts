import { defineConfig } from '@playwright/test'
import { reporter } from './e2e/reporter.ts'

export default defineConfig({ testDir: './e2e/tests', reporter })
