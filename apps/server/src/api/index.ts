import { rpc as serverRpc } from "../index.ts";
import type { API } from "../types/api.ts";

export const api: API = {
  add: async (a: number, b: number) => a + b,
  addWithCallback: async (
    a: number,
    b: number,
    callback?: (result: number) => void,
  ) => {
    callback?.(a + b);
  },
  tasks: {
    async task1() {
      console.log("task 1 called");
      const clientApi = serverRpc.getAPI();
      const result = await clientApi.askRust();
      return `Deno got this message from Rust: "${result}"`;
    },
  },
};
