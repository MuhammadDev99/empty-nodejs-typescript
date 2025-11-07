import http, { IncomingMessage, ServerResponse } from "http"

// Define the port the server will listen on
const port: number = 3000
const hostname: string = "127.0.0.1"

// Create the server instance
const server = http.createServer((req: IncomingMessage, res: ServerResponse) => {
    // Set the response HTTP header with HTTP status and Content type
    res.statusCode = 200
    res.setHeader("Content-Type", "text/plain")

    // Send the response body "Hello, World!"
    res.end("Hello from your Node.js TypeScript Template!\n")
})

// Start the server and listen for connections on the specified port
server.listen(port, hostname, () => {
    console.log(`🚀 Server is running at http://${hostname}:${port}/`)
    console.log("Press Ctrl+C to stop the server.")
})
