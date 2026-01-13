export class ESP32ConnectionError extends Error {
    constructor(
        public readonly message: string,
        public readonly statusCode: number
    ) {
        super(message);
        this.name = "ESP32 Connection Error";
    }
}
