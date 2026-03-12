// Custom error classes
class ApplicationError extends Error {
    constructor(
        public message: string,
        public code: string,
        public statusCode: number = 500,
        public details?: Record<string, any>,
    ) {
        super(message);
        this.name = this.constructor.name;
        Error.captureStackTrace(this, this.constructor);
    }
}

class ValidationError extends ApplicationError {
    constructor(message: string, details?: Record<string, any>) {
        super(message, "VALIDATION_ERROR", 400, details);
    }
}

// Result type for explicit error handling
type Result<T, E = Error> = { ok: true; value: T } | { ok: false; error: E };

function Ok<T>(value: T): Result<T, never> {
    return { ok: true, value };
}

function Err<E>(error: E): Result<never, E> {
    return { ok: false, error };
}

async function fetchWithTimeout(url: string, timeout: number) {
    try {
        const controller = new AbortController();
        const id = setTimeout(() => controller.abort(), timeout);
        const response = await fetch(url, { signal: controller.signal });
        clearTimeout(id);
        return Ok(await response.json());
    } catch (error) {
        return Err(error as Error);
    }
}
