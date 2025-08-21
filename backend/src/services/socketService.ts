import { WebSocketServer, WebSocket } from 'ws';

let wss: WebSocketServer;

export const initSocketService = (server: any) => {
  wss = new WebSocketServer({ server });

  wss.on('connection', (ws: WebSocket) => {
    console.log('Client connected');
    ws.on('close', () => console.log('Client disconnected'));
  });
};

export const sendProgressUpdate = (userId: string, progress: any) => {
  wss.clients.forEach((client) => {
    // Here you would typically have a way to identify which client belongs to which user
    // For simplicity, we'll broadcast to all clients for now
    client.send(JSON.stringify({ type: 'progress', data: progress }));
  });
};
