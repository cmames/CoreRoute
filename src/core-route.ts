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
import * as fs from "fs";
import * as path from "path";
import { pipeline } from 'node:stream';
import { MimeTypes } from './mime-type.js';
import { CoreRouteResponse } from './core-route-response.js';


/**
 * Extended HTTP request interface used by CoreRoute handlers and error hooks.
 * Isolates CoreRoute-specific properties without mutating Node.js's global `http.IncomingMessage`.
 * @interface
 */
export interface CoreRouteRequest extends http.IncomingMessage {
    /**
     * Object storing route parameters extracted from the URL path during dynamic routing.
     */
    params: Record<string, string>;

    /**
     * Object storing query string parameters parsed from the request URL.
     * Repeated keys are automatically grouped into a string array.
     */
    query: Record<string, string | string[]>;

    /**
     * Optional parsed request body populated by body-parsing guards such as `CoreRoute.parseJson()`.
     */
    body?: unknown;

    /**
     * Optional object used by guards or middlewares to attach request-scoped data
     * (such as a decoded JWT payload or authenticated user details) for downstream handlers.
     */
    payload?: Record<string, unknown>;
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
 *
 * @param {CoreRouteRequest} req The extended incoming HTTP request object.
 * @param {CoreRouteResponse} res The CoreRoute response object.
 * @returns {void | boolean | Promise<void | boolean>} Returns `false` to stop the handler chain,
 *          `true` or `void` to continue execution, or a Promise resolving to these values.
 */
export type CoreRouteRequestHandler = (
    req: CoreRouteRequest,
    res: CoreRouteResponse
) => void | boolean | Promise<void | boolean>;

/**
 * Type definition for global error handler functions in CoreRoute.
 *
 * @param {unknown} error The thrown or rejected error value.
 * @param {CoreRouteRequest} req The extended incoming HTTP request object.
 * @param {CoreRouteResponse} res The CoreRoute response object.
 * @returns {void | Promise<void>}
 */
export type CoreRouteErrorHandler = (
    error: unknown,
    req: CoreRouteRequest,
    res: CoreRouteResponse
) => void | Promise<void>;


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
export class CoreRoute {
    #routes: Map<string, Route[]>;
    #serverInstance: http.Server | https.Server | null;
    #staticFolder: string;
    #isStaticServingEnabled: boolean;
    #corsOptions: { [key: string]: string | string[] } = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, PATCH, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization'
    };
    #errorCallback: CoreRouteErrorHandler | null = null;
    #notFoundCallback: CoreRouteRequestHandler | null = null;

    /**
     * Constructor for the CoreRoute class.<br>
     * Initializes route storage and server settings.<br>
     */
    constructor() {
        this.#routes = new Map<string, Route[]>([
            ['GET', []],
            ['PUT', []],
            ['POST', []],
            ['DELETE', []],
            ['PATCH', []]
        ]);

        this.#serverInstance = null;
        this.#staticFolder = '';
        this.#isStaticServingEnabled = false;
    }


    /**
     * Retrieves the current CORS headers configuration.
     * <br>
     * This method allows developers to inspect the current CORS policy.
     *
     * @public
     * @returns {Object} An object containing the configured CORS headers.
     */
    getCors() {
        return { ...this.#corsOptions }; 
    }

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
    setCors(options: { [key: string]: string | string[] }) {
        this.#corsOptions = { ...options };
    }
    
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
    get(routePattern: string, ...callbacks: CoreRouteRequestHandler[]): void {
        this.#registerRoute('GET', routePattern, callbacks);
    }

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
    put(routePattern: string, ...callbacks: CoreRouteRequestHandler[]): void {
        this.#registerRoute('PUT', routePattern, callbacks);
    }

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
    post(routePattern: string, ...callbacks: CoreRouteRequestHandler[]): void {
        this.#registerRoute('POST', routePattern, callbacks);
    }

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
    delete(routePattern: string, ...callbacks: CoreRouteRequestHandler[]): void {
        this.#registerRoute('DELETE', routePattern, callbacks);
    }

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
    patch(routePattern: string, ...callbacks: CoreRouteRequestHandler[]): void {
        this.#registerRoute('PATCH', routePattern, callbacks);
    }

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
    all(routePattern: string, ...callbacks: CoreRouteRequestHandler[]): void {
        for (const method of this.#routes.keys()) {
            this.#registerRoute(method, routePattern, callbacks);
        }
    }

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
    group(
        prefix: string,
        ...guardsAndSetup: [...CoreRouteRequestHandler[], (group: RouteGroup) => void]
    ): void {
        if (guardsAndSetup.length === 0) {
            throw new Error('CoreRoute: group() requires a setup callback function.');
        }

        const setup = guardsAndSetup[guardsAndSetup.length - 1] as (group: RouteGroup) => void;
        if (typeof setup !== 'function') {
            throw new Error('CoreRoute: The last argument of group() must be a setup callback function.');
        }

        const sharedGuards = guardsAndSetup.slice(0, -1) as CoreRouteRequestHandler[];

        const groupProxy: RouteGroup = {
            get: (routePattern, ...callbacks) =>
                this.get(this.#joinPaths(prefix, routePattern), ...sharedGuards, ...callbacks),
            put: (routePattern, ...callbacks) =>
                this.put(this.#joinPaths(prefix, routePattern), ...sharedGuards, ...callbacks),
            post: (routePattern, ...callbacks) =>
                this.post(this.#joinPaths(prefix, routePattern), ...sharedGuards, ...callbacks),
            delete: (routePattern, ...callbacks) =>
                this.delete(this.#joinPaths(prefix, routePattern), ...sharedGuards, ...callbacks),
            patch: (routePattern, ...callbacks) =>
                this.patch(this.#joinPaths(prefix, routePattern), ...sharedGuards, ...callbacks),
            all: (routePattern, ...callbacks) =>
                this.all(this.#joinPaths(prefix, routePattern), ...sharedGuards, ...callbacks),
            group: (subPrefix, ...subGuardsAndSetup) => {
                const subSetup = subGuardsAndSetup[subGuardsAndSetup.length - 1] as (group: RouteGroup) => void;
                const subGuards = subGuardsAndSetup.slice(0, -1) as CoreRouteRequestHandler[];
                this.group(
                    this.#joinPaths(prefix, subPrefix),
                    ...sharedGuards,
                    ...subGuards,
                    subSetup
                );
            }
        };

        setup(groupProxy);
    }

    /**
     * Enables serving static files from a specified folder.<br>
     * When enabled, if a requested path does not match any defined API routes,<br>
     * the server will attempt to serve a file from the static folder.<br>
     *<br>
     * @param {string} folder The path to the folder containing static files (e.g., './public').
     * @example
     * coreroute.serveStaticFiles('./public'); // Serve static files from the 'public' directory
     */
    serveStaticFiles(folder: string) { 
        this.#staticFolder = folder;
        this.#isStaticServingEnabled = true;
    }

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
    listen(port: number, optionsOrCallback?: https.ServerOptions | (() => void), callback?: () => void): void {
        let server: http.Server | https.Server;
        let options: https.ServerOptions | undefined = undefined;
        let listenCallback: (() => void) | undefined = undefined;

        if (typeof optionsOrCallback === 'function') {
            listenCallback = optionsOrCallback;
            server = http.createServer(this.#dispatch.bind(this));
        } else if (typeof optionsOrCallback === 'object' && optionsOrCallback !== null) {
            options = optionsOrCallback as https.ServerOptions; 
            listenCallback = callback;
            server = https.createServer(options, this.#dispatch.bind(this));
        } else {
            server = http.createServer(this.#dispatch.bind(this));
        }
        this.#serverInstance = server;
        server.headersTimeout = 10_000;   // 10s max to receive complete HTTP headers
        server.requestTimeout = 30_000;   // 30s max for the entire request (headers + body)
        server.keepAliveTimeout = 5_000;  // 5s max idle time on keep-alive connections
        this.#serverInstance.on('error', (error: Error) => {
            console.error('CoreRoute - Server startup error:', error.message);
        });

        server.listen(port, listenCallback);
    }

    /**
     * Retrieves the underlying HTTP or HTTPS server instance.
     * This is useful for adding advanced features like WebSockets.
     * @returns {http.Server | https.Server | null} The server instance, or null if the server has not been started.
     */
    getServerInstance(): http.Server | https.Server | null {
        return this.#serverInstance;
    }

    /**
     * Closes the server instance gracefully.
     * Stops accepting new connections, closes active idle connections, and resolves
     * once the underlying HTTP/HTTPS server has fully closed.
     *
     * @param {boolean} [forceCloseConnections=false] If true, immediately closes all active connections (keep-alive included).
     * @returns {Promise<void>} Resolves when the server is closed.
     */
    close(forceCloseConnections: boolean = false): Promise<void> {
        return new Promise((resolve, reject) => {
            const server = this.#serverInstance;
            if (!server) {
                resolve();
                return;
            }

            if (forceCloseConnections && typeof server.closeAllConnections === 'function') {
                server.closeAllConnections();
            } else if (typeof server.closeIdleConnections === 'function') {
                server.closeIdleConnections();
            }

            server.close((err) => {
                if (err) {
                    reject(err);
                    return;
                }
                this.#serverInstance = null;
                resolve();
            });
        });
    }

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
    onError(handler: CoreRouteErrorHandler): this {
        this.#errorCallback = handler;
        return this;
    }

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
    onNotFound(handler: CoreRouteRequestHandler): this {
        this.#notFoundCallback = handler;
        return this;
    }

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
    static parseJson(options: JsonBodyOptions = {}): CoreRouteRequestHandler {
        const maxBytes = options.maxBytes ?? 1_048_576;

        return async (req: CoreRouteRequest, res: CoreRouteResponse): Promise<boolean> => {
            const rawContentType = req.headers['content-type'] ?? '';
            const mimeType = rawContentType.split(';')[0].trim().toLowerCase();

            if (mimeType !== 'application/json') {
                res.status(415).json({ error: 'Unsupported Media Type: expected application/json' });
                return false;
            }

            const contentLengthHeader = req.headers['content-length'];
            if (contentLengthHeader !== undefined) {
                const declaredLength = Number(contentLengthHeader);
                if (Number.isFinite(declaredLength) && declaredLength > maxBytes) {
                    res.onFinish(() => req.destroy());
                    res.set('Connection', 'close');
                    res.status(413).json({ error: 'Payload Too Large' });
                    return false;
                }
            }

            const chunks: Buffer[] = [];
            let totalBytes = 0;

            try {
                for await (const chunk of req) {
                    const buffer = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
                    totalBytes += buffer.length;

                    if (totalBytes > maxBytes) {
                        res.onFinish(() => req.destroy());
                        res.set('Connection', 'close');
                        res.status(413).json({ error: 'Payload Too Large' });
                        return false;
                    }

                    chunks.push(buffer);
                }
            } catch {
                if (!res.headersSent) {
                    res.status(400).json({ error: 'Bad Request: failed to read request body' });
                }
                return false;
            }

            if (totalBytes === 0) {
                req.body = undefined;
                return true;
            }

            try {
                const rawBody = Buffer.concat(chunks).toString('utf8');
                req.body = JSON.parse(rawBody);
                return true;
            } catch {
                res.status(400).json({ error: 'Bad Request: invalid JSON payload' });
                return false;
            }
        };
    }

    /**
     * Registers a route for a given HTTP method by compiling its pattern
     * and composing its sequential handlers.
     *
     * @private
     * @param {string} method The HTTP method (GET, PUT, POST, DELETE, PATCH).
     * @param {string} routePattern The URL pattern for the route.
     * @param {CoreRouteRequestHandler[]} callbacks One or more handler functions.
     */
    #registerRoute(method: string, routePattern: string, callbacks: CoreRouteRequestHandler[]): void {
        const list = this.#routes.get(method);
        if (!list) {
            throw new Error(`CoreRoute: Unsupported HTTP method "${method}".`);
        }
        const { regex, paramNames } = this.#pathToRegex(routePattern);
        list.push({
            routePattern,
            regex,
            paramNames,
            handler: this.#composeHandlers(callbacks)
        });
    }

    /**
     * Normalizes and joins a route prefix with a sub-route pattern.
     * Avoids duplicate or trailing slashes while preserving a leading slash.
     *
     * @private
     * @param {string} prefix The group base path prefix.
     * @param {string} routePattern The relative route pattern inside the group.
     * @returns {string} The normalized full route path.
     */
    #joinPaths(prefix: string, routePattern: string): string {
        const cleanPrefix = prefix.trim().replace(/^\/+|\/+$/g, '');
        const cleanRoute = routePattern.trim().replace(/^\/+|\/+$/g, '');

        if (!cleanPrefix && !cleanRoute) {
            return '/';
        }
        if (!cleanPrefix) {
            return `/${cleanRoute}`;
        }
        if (!cleanRoute) {
            return `/${cleanPrefix}`;
        }
        return `/${cleanPrefix}/${cleanRoute}`;
    }

    /**
     * Type predicate to check if the result is a Promise-like object (Thenable).
     *
     * @private
     * @param {unknown} result The value to check.
     * @returns {result is Promise<unknown>} Returns true if the object has a .then method and can be treated as a Promise.
     */
    #isPromise(result: unknown): result is Promise<unknown> {
        return typeof result === 'object' && result !== null && 'then' in result;
    }

    /**
     * Dispatches incoming requests to the appropriate route handler or static file handler.
     * Applies CORS headers once, handles OPTIONS and HEAD requests, returns 405 Method Not Allowed
     * when a path exists for another HTTP method, and falls back to static serving or 404.
     *
     * @private
     * @param {http.IncomingMessage} req The incoming HTTP request object.
     * @param {http.ServerResponse} res The HTTP server response object.
     */
    #dispatch(req: http.IncomingMessage, res: http.ServerResponse): void {
        this.#applyCorsHeaders(req, res);

        const requestUrl = req.url || '/';
        const queryIndex = requestUrl.indexOf('?');
        const pathname = queryIndex === -1 ? requestUrl : requestUrl.slice(0, queryIndex);
        const search = queryIndex === -1 ? '' : requestUrl.slice(queryIndex + 1);

        if (!pathname.startsWith('/') || pathname.startsWith('//')) {
            this.#errorHandler(res, 400, "Bad Request");
            return;
        }

        const method = req.method || 'GET';
        if (method === 'OPTIONS') {
            const allowedMethods = this.#getAllowedMethods(pathname);
            if (allowedMethods.length > 0) {
                res.setHeader('Allow', [...allowedMethods, 'OPTIONS'].join(', '));
            }
            res.writeHead(204);
            res.end();
            return;
        }

        const routesArray = this.#routes.get(method === 'HEAD' ? 'GET' : method) ?? null;
        const coreReq = req as CoreRouteRequest;
        if (routesArray) {
            for (const route of routesArray) {
                const routeRegexResult = route.regex.exec(pathname);
                if (routeRegexResult) {
                    const params: Record<string, string> = Object.create(null);
                    if (route.paramNames && routeRegexResult.groups) {
                        try {
                            for (const paramName of route.paramNames) {
                                const rawValue = routeRegexResult.groups[paramName];
                                if (rawValue !== undefined) {
                                    params[paramName] = decodeURIComponent(rawValue);
                                }
                            }
                        } catch {
                            this.#errorHandler(res, 400, "Bad Request");
                            return;
                        }
                    }
                    coreReq.params = params;

                    const query: Record<string, string | string[]> = Object.create(null);
                    for (const [key, value] of new URLSearchParams(search).entries()) {
                        const existing = query[key];
                        if (existing === undefined) {
                            query[key] = value;
                        } else if (Array.isArray(existing)) {
                            existing.push(value);
                        } else {
                            query[key] = [existing, value];
                        }
                    }
                    coreReq.query = query;

                    const coreRes = new CoreRouteResponse(res);
                    try {
                        const result = route.handler(coreReq, coreRes);
                        if (this.#isPromise(result)) {
                            result.catch((error: unknown) => {
                                this.#handleException(error, coreReq, res, coreRes);
                            });
                        }
                    } catch (error) {
                        this.#handleException(error, coreReq, res, coreRes);
                    }
                    return;
                }
            }
        }

        const allowedMethods = this.#getAllowedMethods(pathname);
        if (allowedMethods.length > 0) {
            if (
                this.#isStaticServingEnabled &&
                (method === 'GET' || method === 'HEAD') &&
                this.#canServeStaticFile(pathname)
            ) {
                this.#staticHandler(coreReq, res);
                return;
            }
            allowedMethods.push('OPTIONS');
            res.setHeader('Allow', allowedMethods.join(', '));
            this.#errorHandler(res, 405, "Method Not Allowed");
            return;
        }

    }

    /**
     * Applies the configured CORS headers to the response object.
     * @private
     * @param {http.ServerResponse} res The response object.
     */
    #applyCorsHeaders(req: http.IncomingMessage, res: http.ServerResponse): void {
        for (const header in this.#corsOptions) {
            const value = this.#corsOptions[header];
            if (header.toLowerCase() === 'access-control-allow-origin' && Array.isArray(value)) {
                const requestOrigin = req.headers.origin;
                if (requestOrigin && value.includes(requestOrigin)) {
                    res.setHeader(header, requestOrigin);
                }
                res.setHeader('Vary', 'Origin');
                continue;
            }
            res.setHeader(header, value);
        }
    }


    /**
     * Handles requests for static files.<br>
     * Resolves and validates the requested path against the configured static root directory
     * to prevent directory traversal attacks, then delegates file streaming.<br>
     *<br>
     * @private
     * @param {CoreRouteRequest} req The incoming HTTP request object.
     * @param {http.ServerResponse} res The HTTP server response object.
     */
    #staticHandler(req: CoreRouteRequest, res: http.ServerResponse) {
        let pathname: string;

        if (req.method !== 'GET' && req.method !== 'HEAD') {
            res.setHeader('Allow', 'GET, HEAD');
            this.#errorHandler(res, 405, 'Method Not Allowed');
            return;
        }

        try {
            const pathWithoutQuery = (req.url || '/').split('?')[0];
            pathname = decodeURIComponent(pathWithoutQuery);
        } catch {
            this.#errorHandler(res, 400, "Bad Request");
            return;
        }

        if (pathname.includes('\0')) {
            this.#errorHandler(res, 400, "Bad Request");
            return;
        }

        const resolvedRoot = path.resolve(this.#staticFolder);
        const resolvedPath = path.resolve(resolvedRoot, `.${pathname}`);

        if (resolvedPath !== resolvedRoot && !resolvedPath.startsWith(resolvedRoot + path.sep)) {
            this.#errorHandler(res, 403, "Forbidden");
            return;
        }

        const relativePath = path.relative(resolvedRoot, resolvedPath);
        const segments = relativePath.split(path.sep);
        const hasHiddenSegment = segments.some(
            (segment, index) => segment.startsWith('.') && !(index === 0 && segment === '.well-known')
        );
        if (hasHiddenSegment) {
            this.#errorHandler(res, 403, "Forbidden");
            return;
        }

        fs.realpath(resolvedRoot, (rootErr, realRoot) => {
            if (rootErr) {
                this.#handleNotFound(req, res);
                return;
            }

            fs.realpath(resolvedPath, (pathErr, realPath) => {
                if (pathErr) {
                    this.#handleNotFound(req, res);
                    return;
                }

                if (realPath !== realRoot && !realPath.startsWith(realRoot + path.sep)) {
                    this.#errorHandler(res, 403, "Forbidden");
                    return;
                }

                fs.stat(realPath, (statErr, stats) => {
                    if (statErr) {
                        this.#handleNotFound(req, res);
                        return;
                    }

                    if (stats.isDirectory()) {
                        const indexPath = path.join(realPath, 'index.html');
                        fs.realpath(indexPath, (indexRealErr, realIndexPath) => {
                            if (indexRealErr || (realIndexPath !== realRoot && !realIndexPath.startsWith(realRoot + path.sep))) {
                                this.#handleNotFound(req, res);
                                return;
                            }
                            fs.stat(realIndexPath, (indexStatErr, indexStats) => {
                                if (!indexStatErr && indexStats.isFile()) {
                                    this.#serveFile(realIndexPath, indexStats, req, res);
                                } else {
                                    this.#handleNotFound(req, res);
                                }
                            });
                        });
                    } else if (stats.isFile()) {
                        this.#serveFile(realPath, stats, req, res);
                    } else {
                        this.#handleNotFound(req, res);
                    }
                });
            });
        });

    }

    /**
     * Streams a validated static file to the HTTP response with conditional cache headers
     * and HTTP byte-range support (206 Partial Content).
     * Computes a weak `ETag` and `Last-Modified` header from file metadata and responds with
     * `304 Not Modified` without opening a read stream when the client cache is still valid.
     *
     * @private
     * @param {string} filePath The validated absolute path to the file.
     * @param {fs.Stats} stats File statistics retrieved via `fs.stat`.
     * @param {CoreRouteRequest} req The incoming HTTP request object.
     * @param {http.ServerResponse} res The HTTP server response object.
     */
    #serveFile(filePath: string, stats: fs.Stats, req: CoreRouteRequest, res: http.ServerResponse): void {
        const etag = `W/"${stats.size.toString(16)}-${Math.floor(stats.mtimeMs).toString(16)}"`;
        const lastModified = stats.mtime.toUTCString();

        const ifNoneMatch = req.headers['if-none-match'];
        const ifModifiedSince = req.headers['if-modified-since'];

        // Check ETag first (RFC 9110 takes precedence over If-Modified-Since)
        const etagMatches = ifNoneMatch !== undefined && ifNoneMatch.split(',').map(v => v.trim()).includes(etag);
        const notModifiedSince = ifNoneMatch === undefined
            && ifModifiedSince !== undefined
            && Date.parse(ifModifiedSince) >= Math.floor(stats.mtimeMs / 1000) * 1000;

        if (etagMatches || notModifiedSince) {
            res.writeHead(304, {
                'ETag': etag,
                'Last-Modified': lastModified
            });
            res.end();
            return;
        }

        const mimeType = MimeTypes.getType(filePath);
        const baseHeaders: http.OutgoingHttpHeaders = {
            'Content-Type': mimeType,
            'ETag': etag,
            'Last-Modified': lastModified,
            'Accept-Ranges': 'bytes',
            'X-Content-Type-Options': 'nosniff'
        };

        const rangeHeader = req.headers.range;
        let start = 0;
        let end = stats.size > 0 ? stats.size - 1 : 0;
        let statusCode = 200;

        if (rangeHeader && stats.size > 0) {
            const match = /^bytes=(\d*)-(\d*)$/.exec(rangeHeader.trim());
            if (!match) {
                res.writeHead(416, {
                    'Content-Range': `bytes */${stats.size}`,
                    'Accept-Ranges': 'bytes'
                });
                res.end();
                return;
            }

            const [, startStr, endStr] = match;

            if (startStr === '' && endStr === '') {
                res.writeHead(416, {
                    'Content-Range': `bytes */${stats.size}`,
                    'Accept-Ranges': 'bytes'
                });
                res.end();
                return;
            }

            if (startStr === '') {
                const suffixLength = Number(endStr);
                if (!Number.isSafeInteger(suffixLength) || suffixLength <= 0) {
                    res.writeHead(416, {
                        'Content-Range': `bytes */${stats.size}`,
                        'Accept-Ranges': 'bytes'
                    });
                    res.end();
                    return;
                }
                start = Math.max(0, stats.size - suffixLength);
                end = stats.size - 1;
            } else {
                start = Number(startStr);
                end = endStr === '' ? stats.size - 1 : Number(endStr);

                if (
                    !Number.isSafeInteger(start) ||
                    !Number.isSafeInteger(end) ||
                    start < 0 ||
                    start >= stats.size ||
                    end < start
                ) {
                    res.writeHead(416, {
                        'Content-Range': `bytes */${stats.size}`,
                        'Accept-Ranges': 'bytes'
                    });
                    res.end();
                    return;
                }
                end = Math.min(end, stats.size - 1);
            }

            statusCode = 206;
            baseHeaders['Content-Range'] = `bytes ${start}-${end}/${stats.size}`;
            baseHeaders['Content-Length'] = end - start + 1;
        } else {
            baseHeaders['Content-Length'] = stats.size;
        }

        if (req.method === 'HEAD') {
            res.writeHead(statusCode, baseHeaders);
            res.end();
            return;
        }

        const stream = stats.size > 0
            ? fs.createReadStream(filePath, { start, end })
            : fs.createReadStream(filePath);

        stream.on('open', () => {
            if (!res.headersSent) {
                res.writeHead(statusCode, baseHeaders);
            }
            pipeline(stream, res, (err) => {
                if (err && err.code !== 'ERR_STREAM_PREMATURE_CLOSE') {
                    console.error('CoreRoute static stream error:', err);
                }
            });
        });

        stream.on('error', (err: NodeJS.ErrnoException) => {
            if (err.code === 'EACCES' || err.code === 'ENOENT') {
                this.#handleNotFound(req, res);
                return;
            }
            console.error('CoreRoute - Static file stream error:', err);
            if (!res.headersSent) {
                this.#errorHandler(res, 500, "Internal Server Error");
            } else {
                res.destroy();
            }
        });
    }

    /**
     * Centralized error handler for sending error responses to the client.<br>
     * This method sets the appropriate HTTP status code and sends a plain text error message.<br>
     *<br>
     * @private
     * @param {http.ServerResponse} res The HTTP server response object.
     * @param {number} httpCode The HTTP status code to send in the response (e.g., 404, 500).
     * @param {string} message The error message to send in the response body.
     */
    #errorHandler(res: http.ServerResponse, httpCode: number, message: string): void { 
        res.writeHead(httpCode, {
            'Content-Type': 'text/plain',
            'X-Content-Type-Options': 'nosniff'
        });
        res.end(message);
    }

    /**
     * Utility function to convert a route pattern to a regular expression.
     * It also extracts the parameter names from the route.
     * Trailing slashes are made optional so that `/users` matches both `/users` and `/users/`.
     *
     * @private
     * @param {string} routePattern The route pattern (e.g., '/users/:id').
     * @returns {{ regex: RegExp, paramNames: string[] }} An object containing the regex and an array of parameter names.
     */
    #pathToRegex(routePattern: string): { regex: RegExp, paramNames: string[] } {
        const paramNames: string[] = [];
        const escapedRoutePattern = routePattern.replace(/[/\\]/g, '/');
        const regexString = escapedRoutePattern.split('/').map(segment => {
            if (segment.startsWith(':')) {
                const paramName = segment.substring(1);
                if (!/^[a-zA-Z_$][a-zA-Z0-9_$]*$/.test(paramName)) {
                    throw new Error(
                        `CoreRoute: Invalid route parameter name ":${paramName}" in "${routePattern}". ` +
                        `Parameter names must be valid JavaScript identifiers.`
                    );
                }
                paramNames.push(paramName);
                return `(?<${paramName}>[^\\/]+)`;
            }
            return segment ? segment.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&') : '';
        }).filter(segmentRegex => segmentRegex !== '').join('/');

        const regex = regexString === ''
            ? /^\/$/
            : new RegExp(`^/${regexString}/?$`);
        return { regex, paramNames };
    }


    /**
     * Composes multiple request handlers into a single sequential pipeline.
     * @private
     * @param {CoreRouteRequestHandler[]} handlers - Sequence of guards and final controller.
     * @returns {CoreRouteRequestHandler} A single composed handler function.
     */
    #composeHandlers(handlers: CoreRouteRequestHandler[]): CoreRouteRequestHandler {
        if (handlers.length === 0) {
            throw new Error('CoreRoute: At least one handler is required for a route.');
        }
        if (handlers.length === 1) {
            return handlers[0];
        }

        return async (req: CoreRouteRequest, res: CoreRouteResponse) => {
            for (const handler of handlers) {
                const shouldContinue = await handler(req, res);
                if (res.writableEnded) {
                    return;
                }
                if (shouldContinue === false) {
                    if (!res.headersSent) {
                        console.error('CoreRoute: guard returned false without sending a response.');
                        res.status(500).send('Internal Server Error');
                    }
                    return;
                }
            }
        };
    }

    /**
     * Invokes the custom error handler if registered, otherwise falls back to the default plain-text error response.
     *
     * @private
     * @param {unknown} error The caught error.
     * @param {http.IncomingMessage} req The incoming HTTP request object.
     * @param {http.ServerResponse} res The raw HTTP server response object.
     * @param {CoreRouteResponse} coreRes The wrapped CoreRoute response object.
     */
    #handleException(error: unknown, req: CoreRouteRequest, res: http.ServerResponse, coreRes: CoreRouteResponse): void {
        if (res.headersSent) {
            console.error('CoreRoute - Handler error after headers were sent:', error);
            res.destroy();
            return;
        }


        if (!this.#errorCallback) {
            console.error('CoreRoute - Handler error:', error);
            this.#errorHandler(res, 500, "Internal Server Error");
            return;
        }

        try {
            const result = this.#errorCallback(error, req, coreRes);
            if (this.#isPromise(result)) {
                result.catch((hookError: unknown) => {
                    console.error('CoreRoute - Unhandled error in onError hook:', hookError);
                    if (!res.headersSent) {
                        this.#errorHandler(res, 500, "Internal Server Error");
                    }
                });
            }
        } catch (hookError) {
            console.error('CoreRoute - Unhandled error in onError hook:', hookError);
            if (!res.headersSent) {
                this.#errorHandler(res, 500, "Internal Server Error");
            }
        }
    }

    /**
     * Invokes the custom 404 handler if registered, otherwise falls back to the default plain-text 404 response.
     *
     * @private
     * @param {http.IncomingMessage} req The incoming HTTP request object.
     * @param {http.ServerResponse} res The raw HTTP server response object.
     */
    #handleNotFound(req: CoreRouteRequest, res: http.ServerResponse): void {
        if (res.headersSent) {
            return;
        }

        if (!this.#notFoundCallback) {
            this.#errorHandler(res, 404, "Route Not Found");
            return;
        }

        const coreRes = new CoreRouteResponse(res);
        try {
            const result = this.#notFoundCallback(req, coreRes);
            if (this.#isPromise(result)) {
                result.catch((error: unknown) => {
                    this.#handleException(error, req, res, coreRes);
                });
            }
        } catch (error) {
            this.#handleException(error, req, res, coreRes);
        }
    }

    /**
     * Returns the list of HTTP methods registered for a given pathname.
     * Automatically includes HEAD when GET is matched.
     *
     * @private
     * @param {string} pathname The request pathname.
     * @returns {string[]} Array of allowed HTTP method names.
     */
    #getAllowedMethods(pathname: string): string[] {
        const allowed: string[] = [];
        for (const [method, routes] of this.#routes.entries()) {
            if (routes.some(route => route.regex.test(pathname))) {
                allowed.push(method);
                if (method === 'GET') {
                    allowed.push('HEAD');
                }
            }
        }
        return allowed;
    }

    /**
     * Checks synchronously whether a valid, non-hidden static file or directory index
     * exists for the given pathname without escaping the static root.
     *
     * @private
     * @param {string} pathname The decoded request pathname.
     * @returns {boolean} True if a static file can be served for this path.
     */
    #canServeStaticFile(pathname: string): boolean {
        let decodedPath: string;
        try {
            decodedPath = decodeURIComponent(pathname);
        } catch {
            return false;
        }

        if (decodedPath.includes('\0')) {
            return false;
        }

        const resolvedRoot = path.resolve(this.#staticFolder);
        const resolvedPath = path.resolve(resolvedRoot, `.${decodedPath}`);
        if (resolvedPath !== resolvedRoot && !resolvedPath.startsWith(resolvedRoot + path.sep)) {
            return false;
        }

        const relativePath = path.relative(resolvedRoot, resolvedPath);
        const segments = relativePath.split(path.sep);
        const hasHiddenSegment = segments.some(
            (segment, index) => segment.startsWith('.') && !(index === 0 && segment === '.well-known')
        );
        if (hasHiddenSegment) {
            return false;
        }

        try {
            const realRoot = fs.realpathSync(resolvedRoot);
            const realPath = fs.realpathSync(resolvedPath);
            if (realPath !== realRoot && !realPath.startsWith(realRoot + path.sep)) {
                return false;
            }
            const stats = fs.statSync(realPath);
            if (stats.isFile()) {
                return true;
            }
            if (stats.isDirectory()) {
                const indexPath = fs.realpathSync(path.join(realPath, 'index.html'));
                return (
                    (indexPath === realRoot || indexPath.startsWith(realRoot + path.sep)) &&
                    fs.statSync(indexPath).isFile()
                );
            }
            return false;
        } catch {
            return false;
        }
    }

}