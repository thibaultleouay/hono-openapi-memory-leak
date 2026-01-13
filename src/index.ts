import { Hono } from 'hono'
import { HonoAPI } from './route'
import { writeHeapSnapshot } from "v8";

const app = new Hono()

app.get('/', (c) => {
  writeHeapSnapshot(`./heap-${Date.now()}.heapsnapshot`);
  return c.text('Hello Hono!')
})

app.route('/api',HonoAPI)
export default app
