require("dotenv").config();

const app = require("./app");
const { connectMongo } = require("./infra/database/mongo");

const port = process.env.PORT || 4000;

async function bootstrap() {
  try {
    if (!process.env.JWT_SECRET) {
      throw new Error("JWT_SECRET is not set");
    }

    await connectMongo();

    app.listen(port, () => {
      // Keep startup logs explicit for easier local debugging.
      console.log(`Backend API running on http://localhost:${port}`);
    });
  } catch (error) {
    console.error("Failed to start backend", error);
    process.exit(1);
  }
}

bootstrap();
