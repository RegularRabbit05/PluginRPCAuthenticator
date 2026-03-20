import { Hono } from 'hono'
import { env } from 'hono/adapter';
const app = new Hono()

async function keyHandler(c) {
    const { BACKEND_ENDPOINT, BACKEND_KEY } = env(c);
    const body = await c.req.json();

    if (!body.token || typeof body.token !== 'string') {
        return c.text('Invalid request body', 400);
    }

    const response = await fetch(`${BACKEND_ENDPOINT}/api/v1/management/${body.token}/register`, {
        method: "POST",
        headers: {
            "Authorization": BACKEND_KEY
        },
    });

    const responseData = await response.text();
    return c.text(responseData, response.status);
}

app.all('', keyHandler)

export default app