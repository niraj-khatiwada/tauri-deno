import * as kkrpc from "@kunkun/kkrpc";

import * as api from "./api/index.ts";
import { type API as ServerApi } from "./types/api.ts";
import { type API as ClientApi } from "../../client/src/types/api.ts";

let rpc: kkrpc.RPCChannel<ServerApi, ClientApi, kkrpc.IoInterface>;

// DEV: In development, we use kkrpc via a websocket. Any changes to the server is hot-reloaded instantly.
// PROD: In production, we connect the server via Tauri Sidecar. The backend server will be bundled for production and connected via cmd interface.
console.log(">>", Deno.env.toObject());
if (Deno.env.get("NODE_ENV") === "production") {
  const stdio = new kkrpc.DenoIo(Deno.stdin.readable);
  rpc = new kkrpc.RPCChannel<ServerApi, ClientApi>(stdio, {
    expose: api.api,
  });
} else {
  const server = Deno.serve(
    { port: Number(Deno.env.get("PORT") ?? 3002) },
    (req: Request) => {
      if (req.headers.get("upgrade") != "websocket") {
        return new Response(null, { status: 426 });
      }
      const { socket, response } = Deno.upgradeWebSocket(req);

      socket.addEventListener("open", () => {
        const serverIO = new kkrpc.WebSocketServerIO(socket);
        rpc = new kkrpc.RPCChannel<ServerApi, ClientApi>(serverIO, {
          expose: api.api,
        });
      });
      return response;
    },
  );
  // biome-ignore lint/suspicious/noConsole: <>
  console.log(
    `Deno server is running at ${server.addr.hostname}:${server.addr.port}`,
  );
}

export { rpc };
