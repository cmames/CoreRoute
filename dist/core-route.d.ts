/**
 * @module core-route
 *
 * Contains the main {@link CoreRoute} class, which is the HTTP router implementation for CoreRoute.
 *
 * This module exports the {@link CoreRoute} class and related interfaces and types necessary for
 * defining and using the router.
 */
import * as http from 'http';
import * as https from 'https';
import { CoreRouteResponse } from './core-route-response.js';
/**
 * @module http-augmentation
 * @description Augmentation of the built-in 'http' module to add custom properties.
 *
 * This module augmentation extends the `http.IncomingMessage` interface
 * to include the `params` property (for dynamic route parameters), the
 * `query` property (for query string parameters) and the optional
 * `payload` property (for attaching decoded authentication or middleware data).
 */
declare module 'http' {
    /**
     * Interface augmentation for `http.IncomingMessage`.
     *
     * Adds `params`, `query`, and `payload` properties to the `IncomingMessage` interface.
     */
    interface IncomingMessage {
        /**
         * Object storing route parameters extracted from the URL path during dynamic routing.
         *
         * @property params
         * @type {Record<string, string>}
         */
        params: Record<string, string>;
        /**
         * Object storing query string parameters parsed from the request URL.
         * Repeated keys are automatically grouped into a string array.
         *
         * @property query
         * @type {Record<string, string | string[]>}
         */
        query: Record<string, string | string[]>;
        /**
         * Optional parsed request body populated by body-parsing guards such as `CoreRoute.parseJson()`.
         *
         * @property [body]
         * @type {unknown}
         */
        body?: unknown;
        /**
         * Optional object used by guards or middlewares to attach request-scoped data
         * (such as a decoded JWT payload or authenticated user details) for downstream handlers.
         *
         * @property [payload]
         * @type {Record<string, unknown>}
         */
        payload?: Record<string, unknown>;
    }
}
/**
 * Interface defining the structure of a route.
 * Each route associates a URL pattern with a composed handler function.
 * @interface
 */
export interface Route {
    /**
     * The URL pattern to match for this route.
     * Can include parameters in the format `:paramName`.
     * Example: '/api/users/:userId'
     */
    routePattern: string;
    /**
     * The regular expression generated from the `routePattern`.
     * Used internally for efficient URL matching.
     * @internal
     */
    regex: RegExp;
    /**
     * An array of parameter names extracted from the `routePattern`.
     * Example: ['userId'] for the pattern '/api/users/:userId'.
     * @internal
     */
    paramNames: string[];
    /**
     * The composed handler function executed when the route is matched.
     */
    handler: CoreRouteRequestHandler;
}
/**
 * Interface representing a prefixed route group with shared sequential guards.
 * Exposed as the callback argument of {@link CoreRoute.group}.
 * @interface
 */
export interface RouteGroup {
    get(routePattern: string, ...callbacks: CoreRouteRequestHandler[]): void;
    put(routePattern: string, ...callbacks: CoreRouteRequestHandler[]): void;
    post(routePattern: string, ...callbacks: CoreRouteRequestHandler[]): void;
    delete(routePattern: string, ...callbacks: CoreRouteRequestHandler[]): void;
    patch(routePattern: string, ...callbacks: CoreRouteRequestHandler[]): void;
    all(routePattern: string, ...callbacks: CoreRouteRequestHandler[]): void;
    group(prefix: string, ...guardsAndSetup: [...CoreRouteRequestHandler[], (group: RouteGroup) => void]): void;
}
/**
 * Type definition for route handler and guard functions in CoreRoute.
 * A CoreRouteRequestHandler processes incoming HTTP requests either as a guard/middleware
 * or as the final route controller sending back a response.
 *
 * @param {http.IncomingMessage} req The incoming HTTP request object.
 * @param {CoreRouteResponse} res The CoreRoute response object.
 * @returns {void | boolean | Promise<void | boolean>} Returns `false` to stop the handler chain
 *          (for example, when a guard rejects a request), `true` or `void` to continue execution
 *          to the next handler, or a Promise resolving to these values.
 */
export type CoreRouteRequestHandler = (req: http.IncomingMessage, res: CoreRouteResponse) => void | boolean | Promise<void | boolean>;
/**
 * Type definition for global error handler functions in CoreRoute.
 * Invoked when a synchronous or asynchronous exception occurs inside a route handler or guard.
 *
 * @param {unknown} error The thrown or rejected error value.
 * @param {http.IncomingMessage} req The incoming HTTP request object.
 * @param {CoreRouteResponse} res The CoreRoute response object.
 * @returns {void | Promise<void>}
 */
export type CoreRouteErrorHandler = (error: unknown, req: http.IncomingMessage, res: CoreRouteResponse) => void | Promise<void>;
/**
 * Options for configuring the {@link CoreRoute.parseJson} middleware guard.
 * @interface
 */
export interface JsonBodyOptions {
    /**
     * Maximum allowed request body size in bytes.
     * Defaults to 1,048,576 bytes (1 MiB).
     */
    maxBytes?: number;
}
/**
 * @author Mames Christophe
 * @license GPL-3.0-or-later
 * @class
 * A simplified HTTP Router class for Node.js applications.<br>
 * <br>
 * This class allows you to define routes for different HTTP methods (GET, PUT, POST, DELETE, PATCH, ALL)<br>
 * and to serve static files from a specified folder. It is designed as a lightweight alternative<br>
 * to full-fledged frameworks like ExpressJS for simpler projects.<br>
 *<br>
 */
export declare class CoreRoute {
    #private;
    /**
     * Constructor for the CoreRoute class.<br>
     * Initializes route storage and server settings.<br>
     */
    constructor();
    /**
     * Retrieves the current CORS headers configuration.
     * <br>
     * This method allows developers to inspect the current CORS policy.
     *
     * @public
     * @returns {Object} An object containing the configured CORS headers.
     */
    getCors(): {
        [key: string]: string | string[];
    };
    /**
     * Sets a new CORS header configuration.
     * <br>
     * This method allows developers to override the default CORS policy for the entire application,
     * providing fine-grained control over cross-origin requests.
     *
     * @public
     * @param {Object} options An object containing key-value pairs of CORS headers.
     * @example
     * // To allow requests only from a specific domain
     * const coreRoute = new CoreRoute();
     * coreRoute.setCors({
     * 'Access-Control-Allow-Origin': 'https://mon-application.com',
     * 'Access-Control-Allow-Methods': 'GET, POST',
     * 'Access-Control-Allow-Headers': 'Content-Type'
     * });
     *
     * // To re-enable the default wildcard policy
     * coreRoute.setCors({
     * 'Access-Control-Allow-Origin': '*',
     * 'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, PATCH, OPTIONS',
     * 'Access-Control-Allow-Headers': 'Content-Type, Authorization'
     * });
     */
    setCors(options: {
        [key: string]: string | string[];
    }): void;
    /**
     * Defines one or more sequential handler functions for handling GET requests to a specific route.<br>
     * Handlers are executed in order. If a guard handler ends the response or returns `false`,
     * subsequent handlers are skipped.<br>
     *<br>
     * @param {string} routePattern The path for the GET request (e.g., '/api/users').
     * @param {...CoreRouteRequestHandler} callbacks One or more functions to handle the GET request
     *                                               (e.g., authentication guards followed by the final controller).
     * @example
     * // Simple route with a single controller
     * coreroute.get('/api/users', (req, res) => {
     *   res.status(200).json({ message: 'User data' });
     * });
     *
     * @example
     * // Protected route using a guard middleware and req.payload
     * const verifyToken: CoreRouteRequestHandler = (req, res) => {
     *   const authHeader = req.headers.authorization;
     *   if (!authHeader) {
     *     res.status(401).json({ error: 'Unauthorized' });
     *     return false;
     *   }
     *   req.payload = { userId: 42, role: 'admin' };
     *   return true;
     * };
     *
     * coreroute.get('/api/profile', verifyToken, (req, res) => {
     *   res.status(200).json({ profile: req.payload });
     * });
     */
    get(routePattern: string, ...callbacks: CoreRouteRequestHandler[]): void;
    /**
     * Defines one or more sequential handler functions for handling PUT requests to a specific route.<br>
     * Supports multiple sequential guards and controllers; see {@link CoreRoute.get} for multi-handler usage examples.<br>
     *<br>
     * @param {string} routePattern The path for the PUT request.
     * @param {...CoreRouteRequestHandler} callbacks One or more functions to handle the PUT request.
     * @example
     * coreroute.put('/api/items/:id', (req, res) => {
     *   res.status(200).json({ message: `Item ${req.params.id} updated` });
     * });
     */
    put(routePattern: string, ...callbacks: CoreRouteRequestHandler[]): void;
    /**
     * Defines one or more sequential handler functions for handling POST requests to a specific route.<br>
     * Supports multiple sequential guards and controllers; see {@link CoreRoute.get} for multi-handler usage examples.<br>
     *<br>
     * @param {string} routePattern The path for the POST request.
     * @param {...CoreRouteRequestHandler} callbacks One or more functions to handle the POST request.
     * @example
     * coreroute.post('/api/items', (req, res) => {
     *   // Handle create item logic
     * });
     */
    post(routePattern: string, ...callbacks: CoreRouteRequestHandler[]): void;
    /**
     * Defines one or more sequential handler functions for handling DELETE requests to a specific route.<br>
     * Supports multiple sequential guards and controllers; see {@link CoreRoute.get} for multi-handler usage examples.<br>
     *<br>
     * @param {string} routePattern The path for the DELETE request.
     * @param {...CoreRouteRequestHandler} callbacks One or more functions to handle the DELETE request.
     * @example
     * coreroute.delete('/api/items/:id', (req, res) => {
     *   // Handle delete item logic
     * });
     */
    delete(routePattern: string, ...callbacks: CoreRouteRequestHandler[]): void;
    /**
     * Defines one or more sequential handler functions for handling PATCH requests to a specific route.<br>
     * Supports multiple sequential guards and controllers; see {@link CoreRoute.get} for multi-handler usage examples.<br>
     *<br>
     * @param {string} routePattern The path for the PATCH request.
     * @param {...CoreRouteRequestHandler} callbacks One or more functions to handle the PATCH request.
     * @example
     * coreroute.patch('/api/items/:id', (req, res) => {
     *   // Handle partial update item logic
     * });
     */
    patch(routePattern: string, ...callbacks: CoreRouteRequestHandler[]): void;
    /**
     * Defines one or more sequential handler functions for handling requests for ALL HTTP methods to a specific route.<br>
     * Supports multiple sequential guards and controllers; see {@link CoreRoute.get} for multi-handler usage examples.<br>
     *<br>
     * @param {string} routePattern The path for the ALL methods request.
     * @param {...CoreRouteRequestHandler} callbacks One or more functions to handle all types of requests to this route.
     * @example
     * coreroute.all('/api/items', (req, res) => {
     *   // Handle request for any HTTP method to /api/items
     * });
     */
    all(routePattern: string, ...callbacks: CoreRouteRequestHandler[]): void;
    /**
     * Registers a group of routes sharing a common URL prefix and optional sequential guards.
     * Groups can be nested; prefixes and guards are automatically inherited in order.
     *
     * @public
     * @param {string} prefix The base URL prefix applied to all routes in the group.
     * @param {...Array<CoreRouteRequestHandler | ((group: RouteGroup) => void)>} guardsAndSetup
     *        Optional shared guard handlers followed by the setup callback receiving the group proxy.
     * @example
     * router.group('/api/admin', verifyToken, isAdmin, (admin) => {
     *   admin.get('/users', listUsers);         // GET /api/admin/users
     *   admin.delete('/users/:id', deleteUser); // DELETE /api/admin/users/:id
     * });
     */
    group(prefix: string, ...guardsAndSetup: [...CoreRouteRequestHandler[], (group: RouteGroup) => void]): void;
    /**
     * Enables serving static files from a specified folder.<br>
     * When enabled, if a requested path does not match any defined API routes,<br>
     * the server will attempt to serve a file from the static folder.<br>
     *<br>
     * @param {string} folder The path to the folder containing static files (e.g., './public').
     * @example
     * coreroute.serveStaticFiles('./public'); // Serve static files from the 'public' directory
     */
    serveStaticFiles(folder: string): void;
    /**
     * Starts the server on the specified port, optionally with HTTPS.<br>
     * This method can start either an HTTP server or an HTTPS server based on the arguments provided.<br>
     * <br>
     * **Overloads:**
     *
     * 1.  `listen(port: number, callback?: () => void): void` - Starts an HTTP server.
     * 2.  `listen(port: number, options?: https.ServerOptions, callback?: () => void): void` - Starts an HTTPS server if `options` are provided, otherwise defaults to HTTP.
     *
     * @param {number} port The port number on which the server should listen.
     * @param {https.ServerOptions | (() => void)} [optionsOrCallback] Either HTTPS server options or a callback function.
     *                                                    If it's an object, it's treated as HTTPS options.
     *                                                    If it's a function, it's treated as the callback for HTTP server start.
     *                                                    If omitted, no callback is executed after server starts.
     * @param {() => void} [callback] An optional callback function to be executed once the server starts listening.
     *                                 This is used only when the second argument is HTTPS options.
     * @returns {void}
     * @example
     * // Start HTTP server with a callback
     * router.listen(3000, () => {
     *   console.log('HTTP server listening on port 3000');
     * });
     *
     * // Start HTTPS server with options and a callback
     * const httpsOptions = { ... };
     * router.listen(443, httpsOptions, () => {
     *   console.log('HTTPS server listening on port 443');
     * });
     *
     * // Start HTTP server without a callback
     * router.listen(8080);
     *
     * // Start HTTPS server with options but without a callback
     * const httpsOptionsNoCallback = { ... };
     * router.listen(8443, httpsOptionsNoCallback);
     */
    listen(port: number, optionsOrCallback?: https.ServerOptions | (() => void), callback?: () => void): void;
    /**
     * Retrieves the underlying HTTP or HTTPS server instance.
     * This is useful for adding advanced features like WebSockets.
     * @returns {http.Server | https.Server | null} The server instance, or null if the server has not been started.
     */
    getServerInstance(): http.Server | https.Server | null;
    /**
     * Closes the server instance gracefully.
     * Stops accepting new connections, closes active idle connections, and resolves
     * once the underlying HTTP/HTTPS server has fully closed.
     *
     * @param {boolean} [forceCloseConnections=false] If true, immediately closes all active connections (keep-alive included).
     * @returns {Promise<void>} Resolves when the server is closed.
     */
    close(forceCloseConnections?: boolean): Promise<void>;
    /**
     * Registers a custom global error handler for uncaught synchronous and asynchronous exceptions
     * raised within route handlers or guards.
     *
     * @public
     * @param {CoreRouteErrorHandler} handler The error handler function receiving `(error, req, res)`.
     * @returns {this} The CoreRoute instance for method chaining.
     * @example
     * router.onError((err, req, res) => {
     *   console.error(err);
     *   res.status(500).json({ error: 'Something went wrong' });
     * });
     */
    onError(handler: CoreRouteErrorHandler): this;
    /**
     * Registers a custom global handler invoked when no route matches the incoming request
     * and no static file is found.
     *
     * @public
     * @param {CoreRouteRequestHandler} handler The 404 handler function receiving `(req, res)`.
     * @returns {this} The CoreRoute instance for method chaining.
     * @example
     * router.onNotFound((req, res) => {
     *   res.status(404).json({ error: `Route ${req.url} not found` });
     * });
     */
    onNotFound(handler: CoreRouteRequestHandler): this;
    /**
     * Creates a sequential guard handler that reads and parses a JSON request body into `req.body`.
     * Verifies the `Content-Type` header includes `application/json`, enforces a configurable size limit,
     * and responds with `413 Payload Too Large` or `400 Bad Request` on invalid input.
     *
     * @param {JsonBodyOptions} [options] Configuration options for JSON parsing.
     * @returns {CoreRouteRequestHandler} A guard handler suitable for route definitions.
     * @example
     * router.post('/api/users', CoreRoute.parseJson({ maxBytes: 512 * 1024 }), (req, res) => {
     *   res.status(201).json({ received: req.body });
     * });
     */
    static parseJson(options?: JsonBodyOptions): CoreRouteRequestHandler;
}
