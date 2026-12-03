import { readFileSync } from "node:fs";

/**
 * Creates a Nest ConfigModule loader for Docker secrets mounted at <KEY>_FILE.
 * ConfigService gives loaded values priority over environment variables.
 * Unreadable files fail startup. Keys without a file use normal config lookup.
 */
export function createSecretsConfig(keys: readonly string[]): () => Record<string, string> {
  return () => {
    const secrets: Record<string, string> = {};

    for (const key of keys) {
      const filePath = process.env[`${key}_FILE`];
      if (filePath) {
        secrets[key] = readFileSync(filePath, "utf8").trim();
      }
    }

    return secrets;
  };
}
