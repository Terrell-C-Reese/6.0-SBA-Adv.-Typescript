export class APIError extends Error {
  constructor(message: string, public statusCode?: number) {
    super(message);
    this.name = "APIError";
    Object.setPrototypeOf(this, APIError.prototype);
  }
}

export function handleError(error: unknown): void {
  if (error instanceof APIError) {
    console.error(`[APIError ${error.statusCode ?? ""}]: ${error.message}`);
  } else if (error instanceof Error) {
    console.error(`[Error]: ${error.message}`);
  } else {
    console.error("[Unknown Error]:", error);
  }
}