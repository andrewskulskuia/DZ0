import "dotenv/config";

export interface Config {
    databaseUrl: string;
    passwordPepper: Buffer;
    jwtAccessSecret: string;
    jwtRefreshSecret: string;
    corsOrigin: string;
    serverPort: number;
    nodeEnv: string;
}

function required(name: string): string {
    const value = process.env[name];
    if (!value) {
        throw new Error(`${name} is not defined`);
    }
    return value;
}

function optionalInt(name: string, fallback: number): number {
    const raw = process.env[name];
    if (raw === undefined || raw === "") {
        return fallback;
    }
    const value = Number(raw);
    if (value <= 0 || !Number.isSafeInteger(value)) {
        throw new Error(`${name} must be positive integer`);
    }
    return value;
}

function optionalString(name: string, fallback: string): string {
    const raw = process.env[name];
    if (raw === undefined || raw === "") {
        return fallback;
    }
    return raw;
}

export function createConfig(): Config {
    const pepperHex = required("PASSWORD_PEPPER");
    const passwordPepper = Buffer.from(pepperHex, "hex");

    if (passwordPepper.length === 0) {
        throw new Error("PASSWORD_PEPPER must be a non-empty hex string");
    }

    return {
        databaseUrl: required("DATABASE_URL"),
        passwordPepper,
        jwtAccessSecret: required("JWT_ACCESS_SECRET"),
        jwtRefreshSecret: required("JWT_REFRESH_SECRET"),
        corsOrigin: required("CORS_ORIGIN"),
        serverPort: optionalInt("SERVER_PORT", 3000),
        nodeEnv: optionalString("NODE_ENV", "development"),
    };
}