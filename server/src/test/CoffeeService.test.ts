import { describe, it, expect, beforeEach } from 'vitest'
import { CoffeeService } from '../services/CoffeeService.ts'

describe('CoffeeService', () => {
  let service: CoffeeService

  beforeEach(() => {
    service = new CoffeeService()
  })

  it('ดึงรายการกาแฟทั้งหมดได้', () => {
    const all = service.getAll()
    expect(all.length).toBeGreaterThan(0)
  })

  it('ค้นหากาแฟตาม id ที่มีอยู่ได้', () => {
    const coffee = service.getById(1)
    expect(coffee).toBeDefined()
    expect(coffee?.name).toBe('Espresso')
  })

  it('คืนค่า undefined เมื่อค้นหา id ที่ไม่มีอยู่', () => {
    const coffee = service.getById(999)
    expect(coffee).toBeUndefined()
  })

  it('เพิ่มเมนูกาแฟใหม่ได้', () => {
    const created = service.create({
      name: 'Matcha',
      price: 75,
      type: 'frappe',
    })
    expect(created.id).toBe(6)
    expect(created.name).toBe('Matcha')
    expect(created.available).toBe(true)
  })

  it('อัปเดตสถานะ available ด้วย update() ได้', () => {
    const updated = service.update(1, { available: false })
    expect(updated).toBeDefined()
    expect(updated?.available).toBe(false)
  })
})