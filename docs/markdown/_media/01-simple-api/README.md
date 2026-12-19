# Example 01 — Simple REST API

A minimal in-memory REST API built with CoreRoute demonstrating:

* `GET`, `POST`, and `DELETE` routing
* `CoreRoute.parseJson()` with a custom `maxBytes` limit
* Dynamic URL parameters (`req.params.id`)
* Global `onError` and `onNotFound` hooks
* Static file serving for the built-in test page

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