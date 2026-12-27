import { describe, it, expect } from 'vitest'
import { app } from '../app.ts'

describe('GET /api/coffees', () => {
  it('แสดงเมนูทั้งหมด', async () => {
    const res = await app.request('/api/coffees')
    expect(res.status).toBe(200)
    expect(Array.isArray(await res.json())).toBe(true)
  })
  it('แสดงเมนู id เดี่ยว', async () => {
    const res = await app.request('/api/coffees/1')
    expect(res.status).toBe(200)
    expect(Array.isArray(await res.json())).toBe(false)
  })
})