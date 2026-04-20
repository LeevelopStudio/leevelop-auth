import "./config/env";

import app from "./app";
import { env } from "./config/env";

console.log("DB:", env.DATABASE_URL.replace(/:(.*?)@/, ":****@"));

app.listen(env.PORT, () => {
    console.log(`${env.APP_NAME} running on port ${env.PORT}`);
})