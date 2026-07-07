import { getAuth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

export const dynamic = "force-dynamic";

let handlerPromise = null;

function getHandlers() {
  if (!handlerPromise) {
    handlerPromise = getAuth().then((auth) => toNextJsHandler(auth));
  }
  return handlerPromise;
}

export async function GET(request) {
  const { GET: handler } = await getHandlers();
  return handler(request);
}

export async function POST(request) {
  const { POST: handler } = await getHandlers();
  return handler(request);
}
