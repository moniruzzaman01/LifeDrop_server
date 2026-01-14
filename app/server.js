import app from "./app.js";
import config from "./config/config.js";
import connectDB from "./config/db.js";

async function main() {
  try {
    await connectDB();

    app.listen(config.port, () => {
      console.log(`🚀 LifeDrop server running on port ${config.port}`);
    });
  } catch (error) {
    console.error("❌ Server failed to start:", error.message);
    process.exit(1);
  }
}

main();
