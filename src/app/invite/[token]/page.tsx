import type { Metadata } from "next";
import Link from "next/link";
import { InviteCodeCard } from "./InviteCodeCard";

export const metadata: Metadata = {
  title: "You're invited to OurNext",
  description:
    "Accept your invitation to join a shared family care space on OurNext.",
};

export default async function InvitePage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const code = decodeURIComponent(token).trim();
  const appUrl = `ournext://invite?token=${encodeURIComponent(code)}`;

  return (
    <main className="mx-auto flex min-h-[75vh] max-w-xl flex-col justify-center px-6 py-16">
      <div className="rounded-3xl border border-neutral-200 bg-white p-8 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-widest text-neutral-500">
          Care space invitation
        </p>
        <h1 className="mt-2 text-3xl font-bold tracking-tight text-neutral-950">
          Join your family on OurNext
        </h1>
        <p className="mt-3 text-base leading-relaxed text-neutral-600">
          Tap below to open this invitation directly in the OurNext app. If
          you&apos;re on a computer or haven&apos;t installed the app yet, copy
          the invite code and enter it after signing in.
        </p>

        <div className="mt-6">
          <a
            href={appUrl}
            className="inline-flex w-full items-center justify-center rounded-full bg-neutral-950 px-6 py-3.5 text-base font-semibold text-white transition hover:bg-neutral-800"
          >
            Open in OurNext
          </a>
        </div>

        <InviteCodeCard code={code} />

        <p className="mt-6 text-sm text-neutral-500">
          Don&apos;t have the app yet?{" "}
          <Link href="/" className="font-medium text-neutral-900 underline">
            Learn about OurNext
          </Link>{" "}
          or{" "}
          <Link
            href="/support"
            className="font-medium text-neutral-900 underline"
          >
            get help
          </Link>
          .
        </p>
      </div>
    </main>
  );
}
