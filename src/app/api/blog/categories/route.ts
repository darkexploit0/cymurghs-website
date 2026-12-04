import { NextResponse } from "next/server";

import {
  getBlogCategories,
  getPublicWordPressError,
} from "@/lib/wordpress";
import type { BlogCategoriesResponse } from "@/lib/wordpress-types";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const body: BlogCategoriesResponse = {
      categories: await getBlogCategories(),
    };

    return NextResponse.json(body, {
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    const publicError = getPublicWordPressError(error);
    return NextResponse.json(publicError.body, {
      status: publicError.status,
      headers: { "Cache-Control": "no-store" },
    });
  }
}
