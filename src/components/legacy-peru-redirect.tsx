import { redirect } from "next/navigation";
import { redirectFromLegacyPeruDirectory } from "@/lib/stays-list";

export async function LegacyPeruRedirect({
  locale,
  searchParams,
}: {
  locale: string;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const destination = redirectFromLegacyPeruDirectory(locale, await searchParams);
  if (destination) redirect(destination);
  return null;
}
