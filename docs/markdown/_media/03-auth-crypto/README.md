# Example 03 — Zero-Dependency Auth with `node:crypto`

A minimal authentication example built with CoreRoute and Node.js native `node:crypto` (no external JWT library required), demonstrating:

* Signing tokens with HMAC-SHA256 (`crypto.createHmac`)
* Verifying signatures in constant time with `crypto.timingSafeEqual`
* Protecting a route with a sequential guard middleware attaching data to `req.payload`
* Rejecting missing, expired, or tampered tokens with `401 Unauthorized`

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