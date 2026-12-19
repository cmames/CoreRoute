# Example 02 — Static Files, Caching & Redirects

A minimal server built with CoreRoute demonstrating:

* Static file serving via `router.serveStaticFiles('./public')`
* Conditional HTTP caching with weak `ETag`, `Last-Modified`, and `304 Not Modified`
* Redirects with `res.redirect('/', 301)`
* Built-in protection blocking hidden dotfiles such as `/.env` with `403 Forbidden`

## Run the example

1. Install dependencies:

    ```bash
    npm install
    ```
2. Start the server:

    ```bash 
    npm start
    ```
3. Open `http://localhost:3000` in your browser to test the endpoints interactively.