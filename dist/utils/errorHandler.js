export class APIError extends Error {
    statusCode;
    constructor(message, statusCode) {
        super(message);
        this.statusCode = statusCode;
        this.name = "APIError";
        Object.setPrototypeOf(this, APIError.prototype);
    }
}
export function handleError(error) {
    if (error instanceof APIError) {
        console.error(`[APIError ${error.statusCode ?? ""}]: ${error.message}`);
    }
    else if (error instanceof Error) {
        console.error(`[Error]: ${error.message}`);
    }
    else {
        console.error("[Unknown Error]:", error);
    }
}
//# sourceMappingURL=errorHandler.js.map