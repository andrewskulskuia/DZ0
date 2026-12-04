import 'dotenv/config'
import { createApp } from './app.js'
import { createContainer } from './container.js'

const config = {
  databaseUrl: process.env.DATABASE_URL!,
  port: Number(process.env.PORT) || 3000,
  corsOrigin: process.env.CORS_ORIGIN || 'http://localhost:5173',
  accessTokenSecret: process.env.ACCESS_TOKEN!,
  refreshTokenSecret: process.env.RELOAD_TOKEN!,
}

const container = createContainer(config)
const app = createApp(container, { corsOrigin: config.corsOrigin })

app.listen(config.port, () => {
  console.log(`Server is running on http://localhost:${config.port}`)
})