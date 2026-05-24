# Tauri + Deno

Read the [blogpost](https://codeforreal.com/blogs/using-bun-or-deno-as-a-web-server-in-tauri/?utm_source=github.com) for the complete implementation details.

> [!NOTE]
> Please switch to [main](https://github.com/niraj-khatiwada/tauri-bun/tree/main) branch to view the old setup.
> 
This repo shows you how to setup a cross-platform desktop app using Tauri but
with Bun. We create a bi-directional RPC between Bun server and our Tauri client using [kkrpc](https://docs.kkrpc.kunkun.sh/). This setup requires almost zero extra code in Rust backend aside from Tauri Sidecar configuration.
<br />
<br />

##### A Tauri + Bun version is available [here](https://github.com/niraj-khatiwada/tauri-bun).

<img src="/assets/hero.png" style="object-fit: contain;" />
<img src="/assets/process_diagram.png" style="object-fit: contain;" />

### Development

Install [Deno](https://deno.com/). The project uses npm workspace so make sure
to install [Node](https://nodejs.org) as well. (Deno doesn't work quite well
with frontend inside client `apps/client` so we need to install Node.js as well.
The Bun version of this repo requires only Bun.)

- Install packages:
```
npm install
```

- Run the client server:

```
npm run dev -w client
```

- Run the web server:

```
cd ./apps/server
deno install
deno run dev
```

- Run the Tauri server:
Tauri depends on the compiled Deno server binary; run this at least once before starting the dev server:
```
cd ./apps/server
deno run compile
```
```
npm run tauri:dev
```

### Production

In production, the Deno web server is compiled as a standalone binary and this
binary is embedded as a sidecar in Tauri.

```
npm run tauri:build
```
