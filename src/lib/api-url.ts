const apiUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/+$/, "");

if (!apiUrl) {
  throw new Error("NEXT_PUBLIC_API_URL is required");
}

export const API_URL = apiUrl;