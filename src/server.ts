import app from "./app";
import { env } from "./lib/config/env";
import { connectDB } from "./lib/db/connection";

connectDB()
    .then(() => app.listen(env.port, () => console.log(`Server is running on port ${env.port}`)))
    .catch((err) => console.log("DB error:", err.message));
