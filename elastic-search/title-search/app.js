// app.js
import Fastify from "fastify";
import routes from "./routes/index.js";
import rateLimit from "@fastify/rate-limit";
import cors from "@fastify/cors";

const buildApp = () => {
  const fastify = Fastify({
    logger: true,
  });

  // Global middleware/plugins
  fastify.register(rateLimit, {
    max: 100,         
    timeWindow: "1m", 
  });

  // Routes with prefix
//   fastify.use(cors());
fastify.register(cors, { origin: "*" });

  fastify.register(routes, { prefix: "/api/v1" });

  return fastify;
};

export default buildApp;
