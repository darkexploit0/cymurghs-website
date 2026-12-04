import { NextResponse, type NextRequest } from "next/server";

import {
  getBlogPosts,
  getPublicWordPressError,
} from "@/lib/wordpress";
import type { BlogApiErrorResponse } from "@/lib/wordpress-types";

export const dynamic = "force-dynamic";

class QueryValidationError extends Error {
  constructor(
    readonly field: string,
    message: string,
  ) {
    super(message);
    this.name = "QueryValidationError";
  }
}

function parseInteger(
  rawValue: string | null,
  options: {
    field: string;
    defaultValue: number;
    min: number;
    max: number;
  },
): number {
  if (rawValue === null || rawValue === "") {
    return options.defaultValue;
  }

  if (!/^\d+$/.test(rawValue)) {
    throw new QueryValidationError(
      options.field,
      `${options.field} must be a whole number.`,
    );
  }

  const value = Number(rawValue);
  if (
    !Number.isSafeInteger(value) ||
    value < options.min ||
    value > options.max
  ) {
    throw new QueryValidationError(
      options.field,
      `${options.field} must be between ${options.min} and ${options.max}.`,
    );
  }

  return value;
}

function parseCategory(rawValue: string | null): number | undefined {
  if (rawValue === null || rawValue === "" || rawValue === "all") {
    return undefined;
  }

  return parseInteger(rawValue, {
    field: "category",
    defaultValue: 0,
    min: 1,
    max: 2_147_483_647,
  });
}

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const search = (searchParams.get("search") ?? "").trim();

    if (search.length > 200) {
      throw new QueryValidationError(
        "search",
        "search must be 200 characters or fewer.",
      );
    }

    const page = parseInteger(searchParams.get("page"), {
      field: "page",
      defaultValue: 1,
      min: 1,
      max: 100_000,
    });
    const perPage = parseInteger(searchParams.get("per_page"), {
      field: "per_page",
      defaultValue: 9,
      min: 1,
      max: 24,
    });
    const category = parseCategory(searchParams.get("category"));
    const payload = await getBlogPosts({
      page,
      perPage,
      search: search || undefined,
      category,
    });

    return NextResponse.json(payload, {
      headers: {
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    if (error instanceof QueryValidationError) {
      const body: BlogApiErrorResponse = {
        error: {
          code: "invalid_query",
          message: error.message,
          field: error.field,
        },
      };

      return NextResponse.json(body, {
        status: 400,
        headers: { "Cache-Control": "no-store" },
      });
    }

    const publicError = getPublicWordPressError(error);
    return NextResponse.json(publicError.body, {
      status: publicError.status,
      headers: { "Cache-Control": "no-store" },
    });
  }
}
