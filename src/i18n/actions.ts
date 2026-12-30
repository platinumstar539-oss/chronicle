"use server";
import { cookies } from "next/headers";
import { toLocale } from ".";
export async function setLocale(form: FormData) {
  (await cookies()).set("locale", toLocale(form.get("locale")), { path: "/", maxAge: 31536000, sameSite: "lax" });
}
