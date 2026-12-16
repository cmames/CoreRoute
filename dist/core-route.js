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
import { MimeTypes } from './mime-type.js';
import { CoreRouteResponse } from './core-route-response.js';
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
    #gets;
    #puts;
    #posts;
    #deletes;
    #patchs;
    #serverInstance;
    #staticFolder;
    #isStaticServingEnabled;
    #corsOptions = {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, PATCH, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization'
    };
    /**
     * Constructor for the CoreRoute class.<br>
     * Initializes route storage and server settings.<br>
     */
    constructor() {
        this.#gets = [];
        this.#puts = [];
        this.#posts = [];
        this.#deletes = [];
        this.#patchs = [];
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
        return { ...this.#corsOptions }; // Return a copy to prevent external modification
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
    setCors(options) {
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
    get(routePattern, ...callbacks) {
        const { regex, paramNames } = this.#pathToRegex(routePattern);
        this.#gets.push({
            routePattern: routePattern,
            regex: regex,
            paramNames: paramNames,
            handler: this.#composeHandlers(callbacks)
        });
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
    put(routePattern, ...callback) {
        const { regex, paramNames } = this.#pathToRegex(routePattern);
        this.#puts.push({
            routePattern: routePattern,
            regex: regex,
            paramNames: paramNames,
            handler: this.#composeHandlers(callback)
        });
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
    post(routePattern, ...callback) {
        const { regex, paramNames } = this.#pathToRegex(routePattern);
        this.#posts.push({
            routePattern: routePattern,
            regex: regex,
            paramNames: paramNames,
            handler: this.#composeHandlers(callback)
        });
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
    delete(routePattern, ...callback) {
        const { regex, paramNames } = this.#pathToRegex(routePattern);
        this.#deletes.push({
            routePattern: routePattern,
            regex: regex,
            paramNames: paramNames,
            handler: this.#composeHandlers(callback)
        });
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
    patch(routePattern, ...callback) {
        const { regex, paramNames } = this.#pathToRegex(routePattern);
        this.#patchs.push({
            routePattern: routePattern,
            regex: regex,
            paramNames: paramNames,
            handler: this.#composeHandlers(callback)
        });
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
    all(routePattern, ...callback) {
        this.get(routePattern, ...callback);
        this.put(routePattern, ...callback);
        this.post(routePattern, ...callback);
        this.delete(routePattern, ...callback);
        this.patch(routePattern, ...callback);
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
    serveStaticFiles(folder) {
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
     * ```typescript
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
     * ```
     */
    listen(port, optionsOrCallback, callback) {
        let server;
        let options = undefined;
        let listenCallback = undefined;
        console.log('Current working directory (CWD) during server start:', process.cwd()); // ✅ Ajout de ce log
        if (typeof optionsOrCallback === 'function') {
            // Cas 1: listen(port, callback?) - HTTP avec callback optionnel
            listenCallback = optionsOrCallback;
            console.log("Starting HTTP server...");
            server = http.createServer(this.#dispatch.bind(this));
        }
        else if (typeof optionsOrCallback === 'object' && optionsOrCallback !== null) {
            // Cas 2: listen(port, options?, callback?) - HTTPS (ou HTTP avec options ?)
            options = optionsOrCallback; // Cast pour le type HTTPS options
            listenCallback = callback;
            server = https.createServer(options, this.#dispatch.bind(this));
            console.log("Starting HTTPS server...");
        }
        else {
            // Cas 3: listen(port) - HTTP sans callback
            console.log("Starting HTTP server...");
            server = http.createServer(this.#dispatch.bind(this));
        }
        this.#serverInstance = server;
        this.#serverInstance.on('error', (error) => {
            console.error('CoreRoute - Server startup error:', error.message);
        });
        server.listen(port, listenCallback);
    }
    /**
     * Retrieves the underlying HTTP or HTTPS server instance.
     * This is useful for adding advanced features like WebSockets.
     * @returns {http.Server | https.Server | null} The server instance, or null if the server has not been started.
     */
    getServerInstance() {
        return this.#serverInstance;
    }
    /**
     * Closes the server instance gracefully.
     * This method stops the server from accepting new connections and
     * closes all active connections. It is useful for shutting down the server programmatically,
     * for example during testing or when the application needs to exit.
     *
     * @example
     * ```typescript
     * coreRoute.close(); // Stop the server
     * ```
     */
    close() {
        this.#serverInstance?.close();
    }
    /**
     * Type predicate to check if the result is a Promise-like object (Thenable).
     *
     * @private
     * @param {unknown} result The value to check.
     * @returns {result is Promise<unknown>} Returns true if the object has a .then method and can be treated as a Promise.
     */
    #isPromise(result) {
        return typeof result === 'object' && result !== null && 'then' in result;
    }
    /**
     * Dispatches incoming requests to the appropriate route handler or static file handler.<br>
     * This method is the core request handler for the HTTP server. It first checks for matching API routes.<br>
     * If no API route is found and static file serving is enabled, it attempts to serve a static file.<br>
     *<br>
     * @private
     * @param {http.IncomingMessage} req The incoming HTTP request object.
     * @param {http.ServerResponse} res The HTTP server response object.
     */
    #dispatch(req, res) {
        let routesArray = null;
        switch (req.method) {
            case "GET":
                routesArray = this.#gets;
                break;
            case "PUT":
                routesArray = this.#puts;
                break;
            case "POST":
                routesArray = this.#posts;
                break;
            case "DELETE":
                routesArray = this.#deletes;
                break;
            case "PATCH":
                routesArray = this.#patchs;
                break;
            case "OPTIONS": {
                this.#applyCorsHeaders(res);
                res.writeHead(204);
                res.end();
                return;
            }
        }
        const requestUrl = req.url || '/';
        let url;
        try {
            url = new URL(requestUrl, 'http://localhost');
        }
        catch {
            this.#errorHandler(res, 400, "Bad Request");
            return;
        }
        if (routesArray) {
            for (const route of routesArray) {
                const routeRegexResult = route.regex.exec(url.pathname);
                if (routeRegexResult) {
                    const params = {};
                    if (route.paramNames && routeRegexResult.groups) {
                        for (const paramName of route.paramNames) {
                            if (routeRegexResult.groups[paramName]) {
                                params[paramName] = routeRegexResult.groups[paramName];
                            }
                        }
                    }
                    req.params = params;
                    const query = {};
                    for (const [key, value] of url.searchParams.entries()) {
                        const existing = query[key];
                        if (existing === undefined) {
                            query[key] = value;
                        }
                        else if (Array.isArray(existing)) {
                            existing.push(value);
                        }
                        else {
                            query[key] = [existing, value];
                        }
                    }
                    req.query = query;
                    const coreRes = new CoreRouteResponse(res);
                    this.#applyCorsHeaders(res);
                    try {
                        const result = route.handler(req, coreRes);
                        if (this.#isPromise(result)) {
                            result.catch((error) => {
                                console.error('CoreRoute - Async handler error:', error);
                                if (!res.headersSent) {
                                    this.#errorHandler(res, 500, "Internal Server Error");
                                }
                            });
                        }
                    }
                    catch (error) {
                        console.error('CoreRoute - Sync handler error:', error);
                        if (!res.headersSent) {
                            this.#errorHandler(res, 500, "Internal Server Error");
                        }
                    }
                    return;
                }
            }
        }
        if (this.#isStaticServingEnabled) {
            this.#staticHandler(req, res);
        }
        else {
            this.#errorHandler(res, 404, "Route Not Found");
        }
    }
    /**
     * Applies the configured CORS headers to the response object.
     * @private
     * @param {http.ServerResponse} res The response object.
     */
    #applyCorsHeaders(res) {
        for (const header in this.#corsOptions) {
            res.setHeader(header, this.#corsOptions[header]);
        }
    }
    /**
     * Handles requests for static files.<br>
     * Resolves and validates the requested path against the configured static root directory
     * to prevent directory traversal attacks, then delegates file streaming.<br>
     *<br>
     * @private
     * @param {http.IncomingMessage} req The incoming HTTP request object.
     * @param {http.ServerResponse} res The HTTP server response object.
     */
    #staticHandler(req, res) {
        let pathname;
        try {
            const parsedUrl = new URL(req.url || '/', 'http://localhost');
            pathname = decodeURIComponent(parsedUrl.pathname);
        }
        catch {
            this.#errorHandler(res, 400, "Bad Request");
            return;
        }
        if (pathname.includes('\0')) {
            this.#errorHandler(res, 400, "Bad Request");
            return;
        }
        const resolvedRoot = path.resolve(this.#staticFolder);
        const resolvedPath = path.resolve(resolvedRoot, `.${pathname}`);
        // Enforce strict containment inside the static root folder
        if (resolvedPath !== resolvedRoot && !resolvedPath.startsWith(resolvedRoot + path.sep)) {
            this.#errorHandler(res, 403, "Forbidden");
            return;
        }
        // Block any path segment starting with a dot (e.g. .env, .htaccess, .git/config)
        const relativePath = path.relative(resolvedRoot, resolvedPath);
        const hasHiddenSegment = relativePath.split(path.sep).some(segment => segment.startsWith('.'));
        if (hasHiddenSegment) {
            this.#errorHandler(res, 403, "Forbidden");
            return;
        }
        fs.stat(resolvedPath, (statErr, stats) => {
            if (!statErr && stats.isDirectory()) {
                const indexPath = path.join(resolvedPath, 'index.html');
                fs.access(indexPath, fs.constants.R_OK, (indexAccessErr) => {
                    if (!indexAccessErr) {
                        this.#serveFile(indexPath, req, res);
                    }
                    else {
                        this.#errorHandler(res, 404, "File Not Found");
                    }
                });
            }
            else {
                this.#serveFile(resolvedPath, req, res);
            }
        });
    }
    /**
     * Streams a validated static file to the HTTP response.<br>
     * If the file is found, it is streamed to the response. If not found, a 404 error is sent.<br>
     *<br>
     * @private
     * @param {string} filePath The validated absolute path to the file.
     * @param {http.IncomingMessage} req The incoming HTTP request object.
     * @param {http.ServerResponse} res The HTTP server response object.
     */
    #serveFile(filePath, req, res) {
        fs.access(filePath, fs.constants.R_OK, (accessErr) => {
            if (!accessErr) {
                const mimeType = MimeTypes.getType(filePath);
                res.writeHead(200, { "Content-Type": mimeType });
                const stream = fs.createReadStream(filePath);
                stream.on('error', (err) => {
                    console.error('CoreRoute - Static file stream error:', err);
                    if (!res.headersSent) {
                        this.#errorHandler(res, 500, "Internal Server Error");
                    }
                    else {
                        res.destroy();
                    }
                });
                stream.pipe(res);
            }
            else {
                this.#errorHandler(res, 404, "File Not Found");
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
    #errorHandler(res, httpCode, message) {
        res.writeHead(httpCode, { 'Content-Type': 'text/plain' });
        res.end(message);
    }
    /**
     * Utility function to convert a route pattern to a regular expression.
     * It also extracts the parameter names from the route.
     *
     * @private
     * @param {string} routePattern The route pattern (e.g., '/users/:id').
     * @returns {{ regex: RegExp, paramNames: string[] }} An object containing the regex and an array of parameter names.
     */
    #pathToRegex(routePattern) {
        const paramNames = [];
        const escapedRoutePattern = routePattern.replace(/[/\\]/g, '/');
        const regexString = escapedRoutePattern.split('/').map(segment => {
            if (segment.startsWith(':')) {
                const paramName = segment.substring(1);
                paramNames.push(paramName);
                return `(?<${paramName}>[^\\/]+)`;
            }
            else {
                return segment ? segment.replace(/[-/\\^$*+?.()|[\]{}]/g, '\\$&') : '';
            }
        }).filter(segmentRegex => segmentRegex !== '').join('/');
        const regex = new RegExp(`^/${regexString}$`);
        return { regex, paramNames };
    }
    /**
     * Composes multiple request handlers into a single sequential pipeline.
     * @private
     * @param {CoreRouteRequestHandler[]} handlers - Sequence of guards and final controller.
     * @returns {CoreRouteRequestHandler} A single composed handler function.
     */
    #composeHandlers(handlers) {
        if (handlers.length === 0) {
            throw new Error('CoreRoute: At least one handler is required for a route.');
        }
        if (handlers.length === 1) {
            return handlers[0]; // Fast path: zero overhead for standard single-handler routes
        }
        return async (req, res) => {
            for (const handler of handlers) {
                const shouldContinue = await handler(req, res);
                if (res.writableEnded || shouldContinue === false) {
                    return;
                }
            }
        };
    }
}
