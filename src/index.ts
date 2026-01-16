import { Hono } from 'hono'
import { HonoAPI } from './route'
import { writeHeapSnapshot } from "v8";
import { serve } from '@hono/node-server'
const app = new Hono()

app.get('/', (c) => {
  writeHeapSnapshot(`./heap-${Date.now()}.heapsnapshot`);
  return c.text('Hello Hono!')
})

app.route('/api', HonoAPI)

serve({
  fetch: app.fetch,
  port: 3000
}, (info) => {
  console.log(`Server is running on http://localhost:${info.port}`)
})
