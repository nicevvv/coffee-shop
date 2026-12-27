import { Hono } from 'hono'
import { CoffeeService, type Coffee } from '../services/CoffeeService.ts'

export const coffeeService = new CoffeeService()
export const coffeesRoute = new Hono()

coffeesRoute.get('/', (c) => {
  return c.json(coffeeService.getAll(), 200)
})

coffeesRoute.get('/:id', (c) => {
  const id = Number(c.req.param('id'))
  const coffee = coffeeService.getById(id)
  if (!coffee) {
    return c.json({ error: `ไม่พบกาแฟ id ${id}` }, 404)
  }
  return c.json(coffee, 200)
})

coffeesRoute.post('/', async (c) => {
  const body = await c.req.json<Partial<Coffee>>()
  if (!body.name || !body.type || body.price === undefined) {
    return c.json({ error: 'กรุณาส่ง name, type และ price' }, 400)
  }
  const coffee = coffeeService.create({
    name: body.name,
    price: body.price,
    type: body.type,
  })
  return c.json(coffee, 201)
})

coffeesRoute.patch('/:id', async (c) => {
  const id = Number(c.req.param('id'))
  const body = await c.req.json<Partial<Omit<Coffee, 'id'>>>()
  const updated = coffeeService.update(id, body)
  if (!updated) {
    return c.json({ error: `ไม่พบกาแฟ id ${id}` }, 404)
  }
  return c.json(updated, 200)
})