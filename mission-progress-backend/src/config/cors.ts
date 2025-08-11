const FRONTEND_DEV = process.env.FRONTEND_DEV || "NA";
const ALLOW_ALL = process.env.ALLOW_ALL || "NA";

export const CORS_CONFIG = {
  origin: [FRONTEND_DEV, ALLOW_ALL],
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true,
};
