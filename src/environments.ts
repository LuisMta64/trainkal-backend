export const loadEnvironmentsDev = () => ({
    POSTGRES_PASSWORD: process.env.POSTGRES_PASSWORD || "" ,
    POSTGRES_USER: process.env.POSTGRES_USER || "",
    POSTGRES_DB: process.env.POSTGRES_DB || "",
    POSTGRES_HOST: process.env.POSTGRES_HOST || "localhost",
    POSTGRES_PORT: +process.env.POSTGRES_PORT! || 5432,
    NEST_HOST: process.env.NEST_HOST || "localhost",
    NEST_PORT: +process.env.NEST_PORT! || 3000,
    JWT_SECRET: process.env.JWT_SECRET || "some-key",
    GEMINI_API_KEY: process.env.GEMINI_API_KEY || "some-key",
})