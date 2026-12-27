import { Hono } from 'hono'
import { coffeesRoute } from './routes/coffees.ts'

export const app = new Hono()
  .get('/api/hello', (c) => c.json({ message: 'Hello Coffee Shop!' }))
  .route('/api/coffees', coffeesRoute)