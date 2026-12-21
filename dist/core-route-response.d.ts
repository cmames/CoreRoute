import * as http from 'http';
/**
 * A wrapper class for http.ServerResponse to provide a more convenient and chainable API.
 * This class encapsulates the standard Node.js response object, exposing a simplified
 * set of methods similar to Express.
 */
export declare class CoreRouteResponse {
    #private;
    /**
     * Indicates whether the response headers have been sent.
     * This property is read-only.
     * @returns {boolean} True if headers have been sent, otherwise false.
     */
    get headersSent(): boolean;
    /**
     * Indicates whether the response stream has been ended.
     * @returns {boolean} True if the response has ended, otherwise false.
     */
    get writableEnded(): boolean;
    constructor(res: http.ServerResponse);
    /**
     * Sets the HTTP status code for the response.
     * @param {number} code The HTTP status code.
     * @returns {this} The instance of the response object for method chaining.
     */
    status(code: number): this;
    /**
     * Sets a single response header or multiple headers.
     * @param {string | object} field The header field name or an object of header fields.
     * @param {string | string[]} [value] The header field value.
     * @returns {this} The instance of the response object for method chaining.
     */
    set(field: string | http.OutgoingHttpHeaders, value?: string | string[]): this;
    /**
     * Sets the Content-Type HTTP header using a file extension.
     * @param {string} type The file extension (e.g., 'json', 'html').
     * @returns {this} The instance of the response object for method chaining.
     */
    type(type: string): this;
    /**
    * Sends a JSON response. Automatically sets the Content-Type header to 'application/json'
    * if it has not already been set. Serializes the payload before writing headers so that
    * serialization errors can still be handled cleanly as a 500 response.
    * @param {T} data The data object to be sent as a JSON response.
    * @param {(this: unknown, key: string, value: unknown) => unknown} [replacer] Optional JSON.stringify replacer.
    * @param {string | number} [space] Optional indentation for pretty-printing.
    * @returns {void}
    */
    json<T>(data: T, replacer?: (this: unknown, key: string, value: unknown) => unknown, space?: string | number): void;
    /**
     * Sends a generic response with a flexible data type.
     * @param {object | Buffer | string} data The data to be sent.
     * @returns {void}
     */
    send(data: object | Buffer | string): void;
    /**
     * Ends the response process without sending any data.
     * @returns {void}
     */
    end(): void;
    /**
     * Redirects the client to the specified URL with an HTTP redirect status code.
     * Uses the explicitly passed status code, or a previously set status via `res.status()`,
     * or defaults to `302 Found`.
     * Rejects URLs containing control characters (such as CR/LF) to prevent header injection.
     * Note: when redirecting based on user input, validate the target against an allowlist
     * or restrict it to relative paths starting with a single `/` to prevent open redirects.
     *
     * @param {string} url The target URL or relative path for the `Location` header.
     * @param {number} [statusCode] The HTTP redirect status code (e.g., 301, 302, 303, 307, 308).
     * @returns {void}
     */
    redirect(url: string, statusCode?: number): void;
    /**
     * Registers a one-time listener invoked when the response has been completely sent to the client.
     * Useful for safely destroying an incoming request stream after sending an error response (e.g., 413).
     *
     * @param {() => void} callback Function to execute once the response finishes flushing.
     * @returns {this} The instance of the response object for method chaining.
     */
    onFinish(callback: () => void): this;
}
