import { Hono } from 'hono'
import token from './login/handler'

const app = new Hono()
app.notFound((c) => c.text(`${c.req.path} was not found`, 404))

app.route('/token', token)

export default app