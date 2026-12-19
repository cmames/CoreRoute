# Example 04 — JWT Auth & Admin Route Group

An authentication and authorization example built with CoreRoute and `jsonwebtoken`, demonstrating:

* Issuing and verifying JWT Bearer tokens with `jsonwebtoken`
* Chaining sequential guards (`requireJwt`, `requireAdmin`)
* Grouping admin-only routes under `/api/admin` using `router.group()`
* Returning `401 Unauthorized` for missing/invalid tokens and `403 Forbidden` for non-admin users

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