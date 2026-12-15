import { revalidatePath } from "next/cache";
import defaults from "@/data";
import { getContent, saveKeys } from "@/lib/content-store";
import { errorResponse, HttpError, requireAdmin } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export async function GET(request) {
  try {
    await requireAdmin(request);
    const wantDefaults = new URL(request.url).searchParams.get("defaults") === "1";
    return Response.json(wantDefaults ? defaults : await getContent(), { headers: { "Cache-Control": "no-store" } });
  } catch (e) {
    return errorResponse(e);
  }
}

// body: { updates: { hero: {...}, about: {...} } }
export async function PUT(request) {
  try {
    await requireAdmin(request);
    const { updates } = await request.json();
    if (!updates || typeof updates !== "object") throw new HttpError(400, "Bad request");
    if (JSON.stringify(updates).length > 900_000) throw new HttpError(413, "Content too large");
    await saveKeys(updates);
    // الموقع بيتحدّث فوراً
    revalidatePath("/");
    return Response.json({ ok: true });
  } catch (e) {
    return errorResponse(e);
  }
}
