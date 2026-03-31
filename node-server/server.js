const WebSocket = require("ws");

const wss = new WebSocket.Server({
    port: 3000,
    host: "0.0.0.0"
});

console.log("WebSocket server running on port 3000");

wss.on("connection", (ws, req) => {

    console.log("ESP32 connected");

    ws.on("message", (message) => {
        console.log("Telemetry:", message.toString());
    });

    setInterval(() => {
        const command = JSON.stringify({ led: true });
        console.log("Sending command:", command);
        ws.send(command);
    }, 10000);

});
