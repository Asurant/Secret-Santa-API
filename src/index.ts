import { Hono } from 'hono'

const app = new Hono()

import {listSantas, createSanta, deleteSanta} from "./db/queries"

app.get("/api/santas", (c) => {return c.json(listSantas())})

app.post("/api/santas", async(c) =>{
  const body = await c.req.json().catch(()=> null)
  const recipient = (body?.recipient ?? "").toString().trim()
  const item = (body?.item ?? "").toString().trim()
  const cost = Number(body?.cost);
  
  if (!recipient) return c.json({error: "recipient is required"}, 400)
  if (!item) return c.json({error: "item is required"}, 400)
  if (!Number.isFinite(cost) || cost < 0) return c.json({error: "cost must be a positive number"}, 400)
  
  const created = createSanta(recipient, item, cost)
  return c.json(created, 201)
})

app.delete("/api/santas/:id", (c) => {
  const id = Number(c.req.param("id"))
  if (!Number.isFinite(id)) return c.json({ error: "bad id" }, 400)

  const res = deleteSanta(id)
  if (res.changes === 0) return c.json({ error: "not found" }, 404)

  return c.json({ ok: true })
})


const port = Number(process.env.PORT) || 3000

export default {
  port,
  fetch: app.fetch,
}
