/**
 * Demo API for the deployed dashboard.
 *
 * Locally `npm run demo` serves demo/db.json through json-server. Vercel cannot
 * run that process, so this route handler answers the same /api/* paths from the
 * same demo data. It mirrors demo/routes.json (singular paths map onto
 * collections) and demo/middleware.js (the action endpoints that are not plain
 * REST reads), so the UI behaves the same way in both places.
 *
 * Writes are kept in memory for the life of the serverless instance, which is
 * enough for a demo walk. Nothing here touches a real backend.
 */
import db from "../../../demo/db.json";

export const dynamic = "force-dynamic";

type Db = Record<string, any>;
const data: Db = JSON.parse(JSON.stringify(db));

/** demo/routes.json: a singular path segment maps onto a collection. */
const SINGULAR: Record<string, string> = {
  branch: "branches",
  manager: "managers",
  chef: "chefs",
  sale: "sales",
  delivery: "deliveries",
  banner: "banners",
  flower: "flowers",
  order: "orders",
  specialization: "specializations",
};

function json(body: unknown, status = 200) {
  return new Response(JSON.stringify(body ?? null), {
    status,
    headers: { "content-type": "application/json; charset=utf-8" },
  });
}

function collection(name: string): any[] {
  const value = data[name];
  return Array.isArray(value) ? value : [];
}

function findById(list: any[], id: string) {
  return list.find((item) => String(item?.id) === id);
}

function nextId(list: any[]) {
  return list.reduce((max, item) => Math.max(max, Number(item?.id) || 0), 0) + 1;
}

async function body(request: Request): Promise<any> {
  const type = request.headers.get("content-type") ?? "";
  try {
    if (type.includes("application/json")) {
      return await request.json();
    }
    if (type.includes("form")) {
      const form = await request.formData();
      const result: Record<string, unknown> = {};
      form.forEach((value, key) => {
        result[key] = typeof value === "string" ? value : value.name;
      });
      return result;
    }
  } catch {
    // fall through: treat as an empty body
  }
  return {};
}

async function handle(request: Request, segments: string[]) {
  const method = request.method.toUpperCase();
  const [first, second] = segments;

  if (!first) {
    return json({ message: "Demo API", collections: Object.keys(data) });
  }

  // Action endpoints, mirroring demo/middleware.js.
  if (first === "login" && method === "POST") {
    return json({ token: "demo-token" });
  }
  if (first === "logout") {
    return json({ message: "Logged out" });
  }
  if (first === "change-password") {
    return json({ message: "Password changed" });
  }
  if (first === "profile") {
    return method === "GET" ? json(data.profile) : json(data.profile);
  }
  if (first === "reports" && second === "delivery-summary") {
    return json(data["delivery-summary"] ?? []);
  }
  if (first === "reports" && second === "mark-delivery-completed") {
    return json({ message: "Delivery marked as completed" });
  }
  if (/^(accept|reject|delete)-/.test(first)) {
    return json({ message: "Demo mode: request accepted", success: true });
  }

  // Singular detail path: /api/order/12 -> orders[12]
  if (second && SINGULAR[first]) {
    const list = collection(SINGULAR[first]);
    const id = segments[1];
    if (method === "GET") {
      const item = findById(list, id);
      return item ? json(item) : json({ message: "Not found" }, 404);
    }
    if (method === "DELETE") {
      const index = list.findIndex((item) => String(item?.id) === id);
      if (index >= 0) list.splice(index, 1);
      return json({});
    }
    if (method === "PUT" || method === "PATCH") {
      const payload = await body(request);
      const item = findById(list, id);
      if (!item) return json({ message: "Not found" }, 404);
      Object.assign(item, payload);
      return json(item);
    }
  }

  // Plain collection path.
  const list = collection(first);
  if (method === "GET") {
    if (second) {
      const item = findById(list, second);
      return item ? json(item) : json({ message: "Not found" }, 404);
    }
    return json(list);
  }

  if (method === "POST") {
    const payload = await body(request);
    const created = { id: nextId(list), ...payload };
    list.push(created);
    return json(created, 201);
  }

  if (method === "DELETE" && second) {
    const index = list.findIndex((item) => String(item?.id) === second);
    if (index >= 0) list.splice(index, 1);
    return json({});
  }

  if (method === "PUT" || method === "PATCH") {
    const payload = await body(request);
    if (second) {
      const item = findById(list, second);
      if (!item) return json({ message: "Not found" }, 404);
      Object.assign(item, payload);
      return json(item);
    }
    return json(payload);
  }

  return json({ message: "Demo mode: item saved", success: true }, 201);
}

type Context = { params: Promise<{ path?: string[] }> };

export async function GET(request: Request, context: Context) {
  return handle(request, (await context.params).path ?? []);
}

export async function POST(request: Request, context: Context) {
  return handle(request, (await context.params).path ?? []);
}

export async function PUT(request: Request, context: Context) {
  return handle(request, (await context.params).path ?? []);
}

export async function PATCH(request: Request, context: Context) {
  return handle(request, (await context.params).path ?? []);
}

export async function DELETE(request: Request, context: Context) {
  return handle(request, (await context.params).path ?? []);
}
