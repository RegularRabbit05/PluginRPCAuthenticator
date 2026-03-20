import { Hono } from 'hono'
import { env } from 'hono/adapter';
const app = new Hono()

async function tokenHandler(c) {
    const { DISCORD_CLIENT_ID, DISCORD_CLIENT_SECRET } = env(c);
    const body = await c.req.json();

    const response = await fetch(`https://discord.com/api/oauth2/token`, {
        method: "POST",
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
        },
        body: new URLSearchParams({
            client_id: DISCORD_CLIENT_ID,
            client_secret: DISCORD_CLIENT_SECRET,
            grant_type: "authorization_code",
            code: body.code,
            redirect_uri: "https://127.0.0.1"
        }),
    });

    const { access_token } = await response.json();

    return c.json({token: access_token });
}

app.all('', tokenHandler)

export default app