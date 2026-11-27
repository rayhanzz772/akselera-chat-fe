import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  Database,
  Fingerprint,
  KeyRound,
  Lock,
  MonitorSmartphone,
  SendHorizontal,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ModeToggle } from "@/components/ui/mode-toggle";

export const metadata: Metadata = {
  title: "Akselera Chat — End-to-end encrypted messaging",
  description:
    "Every message is sealed in your browser before it leaves it. Akselera Chat stores ciphertext and nothing else.",
};

const features = [
  {
    icon: ShieldCheck,
    title: "End-to-end encryption",
    description:
      "Every message gets a fresh AES-256-GCM key, wrapped for the recipient with RSA-OAEP. The key is never sent in the clear.",
  },
  {
    icon: KeyRound,
    title: "Keys stay on your device",
    description:
      "A 4096-bit RSA key pair is generated in the browser. The private half is encrypted before it is stored.",
  },
  {
    icon: Database,
    title: "The server holds ciphertext",
    description:
      "The API stores an encrypted payload, an IV and an auth tag. There is no plaintext column to leak.",
  },
  {
    icon: Fingerprint,
    title: "Password-derived unlocking",
    description:
      "PBKDF2-SHA-256 with 600,000 iterations derives the key that unlocks your private key on this device.",
  },
  {
    icon: Zap,
    title: "Real-time, still sealed",
    description:
      "Messages arrive over a live connection. Encryption happens before the request, so transport is already protected.",
  },
  {
    icon: MonitorSmartphone,
    title: "Nothing to install",
    description:
      "Runs in any modern browser. No extensions, no key servers, no key management for you to remember.",
  },
] as const;

const steps = [
  {
    title: "Create your account",
    description: "A key pair is generated locally the moment you sign up. Only the public half is shared.",
  },
  {
    title: "Lock your key",
    description: "Your private key is encrypted with a key derived from your password, then stored.",
  },
  {
    title: "Chat as usual",
    description: "Messages are decrypted only inside the browsers of the people in the conversation.",
  },
] as const;

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur">
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link href="/" aria-label="Akselera Chat home" className="flex items-center">
            <Image
              src="/assets/logo/new-dark.png"
              alt="Akselera Tech"
              width={240}
              height={90}
              priority
              className="h-6 w-auto object-contain dark:hidden"
            />
            <Image
              src="/assets/logo/new-white.png"
              alt="Akselera Tech"
              width={240}
              height={90}
              priority
              className="hidden h-6 w-auto object-contain dark:block"
            />
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
            <a href="#features" className="transition-colors hover:text-foreground">Features</a>
            <a href="#how-it-works" className="transition-colors hover:text-foreground">How it works</a>
            <a href="#security" className="transition-colors hover:text-foreground">Security</a>
          </nav>

          <div className="flex items-center gap-2">
            <ModeToggle />
            <Link
              href="/login"
              className={buttonVariants({ variant: "ghost", size: "sm", className: "hidden sm:inline-flex" })}
            >
              Sign in
            </Link>
            <Link href="/register" className={buttonVariants({ size: "sm" })}>
              Get started
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <section className="relative isolate overflow-hidden border-b">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(var(--border)_1px,transparent_1px)] [background-size:20px_20px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_72%)]"
          />

          <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2 lg:gap-16">
            <div className="flex flex-col items-start">
              <Badge variant="outline" className="h-auto gap-1.5 rounded-full px-3 py-1">
                <Lock className="size-3" aria-hidden="true" />
                End-to-end encrypted
              </Badge>

              <h1 className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight text-balance sm:text-5xl lg:text-5xl">
                Private conversations, encrypted end to end.
              </h1>

              <p className="mt-5 max-w-lg text-base leading-7 text-muted-foreground sm:text-lg">
                Every message is sealed in your browser before it leaves it. Akselera Chat stores
                ciphertext and nothing else — no message text, no private keys.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/register" className={buttonVariants({ size: "lg", className: "h-11 px-5" })}>
                  Create an account
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Link>
                <Link
                  href="/login"
                  className={buttonVariants({ variant: "outline", size: "lg", className: "h-11 px-5" })}
                >
                  Sign in
                </Link>
              </div>

              <p className="mt-6 text-xs text-muted-foreground">
                Keys generated on your device · Nothing to install · Works in any modern browser
              </p>
            </div>

            <div className="relative mx-auto w-full max-w-md">
              <div
                aria-hidden="true"
                className="absolute -inset-3 -z-10 rounded-3xl bg-muted/60 blur-xl"
              />
              <Card className="gap-0 overflow-hidden py-0 shadow-xl">
                <div className="flex items-center gap-3 border-b p-3">
                  <span className="relative flex size-9 items-center justify-center rounded-full bg-muted text-xs font-semibold ring-1 ring-border">
                    AR
                    <span className="absolute right-0 bottom-0 size-2.5 rounded-full border-2 border-card bg-success" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-semibold">John Doe</p>
                    <p className="text-xs text-muted-foreground">Online</p>
                  </div>
                  <Lock className="size-4 text-muted-foreground" aria-hidden="true" />
                </div>

                <div className="flex flex-col gap-2 bg-message-background p-3">
                  <div className="mx-auto rounded-full border bg-card px-3 py-1 text-[11px] font-medium text-muted-foreground">
                    Today
                  </div>
                  <div className="max-w-[80%] self-start rounded-2xl rounded-bl-md bg-bubble px-3.5 py-2 text-sm ring-1 ring-border">
                    Can the server read this?
                  </div>
                  <div className="max-w-[80%] self-end rounded-2xl rounded-br-md bg-primary px-3.5 py-2 text-sm text-primary-foreground">
                    No. Only our devices hold the keys.
                  </div>
                  <div className="max-w-[80%] self-start rounded-2xl rounded-bl-md bg-bubble px-3.5 py-2 text-sm ring-1 ring-border">
                    Then I&apos;m in.
                  </div>
                </div>

                <div className="flex items-center gap-2 border-t p-3">
                  <div className="flex h-9 flex-1 items-center rounded-full border px-3 text-sm text-muted-foreground">
                    Type your message...
                  </div>
                  <span className="flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <SendHorizontal className="size-4" aria-hidden="true" />
                  </span>
                </div>
              </Card>

            </div>
          </div>
        </section>

        <section id="features" className="border-b">
          <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
                Built so we cannot read your messages.
              </h2>
              <p className="mt-3 text-muted-foreground">
                Encryption is not a setting you turn on. It runs on every message, in every
                conversation, from the first one.
              </p>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {features.map((feature) => (
                <Card key={feature.title} className="[--card-spacing:--spacing(5)]">
                  <CardHeader>
                    <div className="flex size-9 items-center justify-center rounded-lg bg-muted ring-1 ring-border">
                      <feature.icon className="size-4" aria-hidden="true" />
                    </div>
                    <div className="mt-2 space-y-1">
                      <CardTitle className="text-sm font-semibold">{feature.title}</CardTitle>
                      <CardDescription className="text-sm leading-relaxed">{feature.description}</CardDescription>
                    </div>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section id="how-it-works" className="border-b bg-muted/30">
          <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">How it works</h2>
              <p className="mt-3 text-muted-foreground">
                Three steps, all of them ordinary. The cryptography stays out of your way.
              </p>
            </div>

            <ol className="mt-10 grid gap-4 md:grid-cols-3">
              {steps.map((step, index) => (
                <li key={step.title} className="rounded-xl border bg-card p-6">
                  <span className="font-mono text-xs text-muted-foreground">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-3 text-sm font-semibold">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{step.description}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="security" className="border-b">
          <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2 lg:gap-16">
            <div>
              <Badge variant="outline" className="h-auto rounded-full px-3 py-1">Security model</Badge>
              <h2 className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl">
                What the server can see — and what it cannot.
              </h2>
              <p className="mt-3 text-muted-foreground">
                The database keeps the envelope, never the letter. Everything below is verifiable
                from the client code that runs in your browser.
              </p>

              <ul className="mt-6 space-y-3">
                {[
                  "Message text stays on the devices in the conversation",
                  "Private keys are never stored in plaintext",
                  "Every message uses a fresh encryption key",
                  "Decryption happens in the browser, not on the server",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm">
                    <Check className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Card className="[--card-spacing:--spacing(5)]">
              <CardHeader className="border-b pb-5">
                <div className="flex items-center gap-2">
                  <Database className="size-4 text-muted-foreground" aria-hidden="true" />
                  <CardTitle className="text-sm font-semibold">Stored per message</CardTitle>
                </div>
                <CardDescription className="text-xs">
                  A row from the messages table, simplified.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <pre className="overflow-x-auto rounded-lg border bg-muted/40 p-4 font-mono text-xs leading-6 text-muted-foreground">
{`{
  conversation_id: "c_8f21",
  ciphertext:      "k3Jd…9QzA",  // AES-256-GCM
  iv:              "8pQ…1xL",    // 12 random bytes
  auth_tag:        "Wm4…7Tb",    // 16 bytes
  created_at:      "2026-11-27"
}`}
                </pre>
                <p className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
                  <Lock className="size-3.5" aria-hidden="true" />
                  No plaintext column exists.
                </p>
              </CardContent>
            </Card>
          </div>
        </section>

        <section className="border-b bg-muted/30">
          <div className="mx-auto flex w-full max-w-6xl flex-col items-center px-4 py-16 text-center sm:px-6 sm:py-24">
            <h2 className="max-w-2xl text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
              Start a private conversation.
            </h2>
            <p className="mt-3 max-w-xl text-muted-foreground">
              Create an account and your keys are generated on this device in seconds.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/register" className={buttonVariants({ size: "lg", className: "h-11 px-5" })}>
                Create an account
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link
                href="/login"
                className={buttonVariants({ variant: "outline", size: "lg", className: "h-11 px-5" })}
              >
                Sign in
              </Link>
            </div>
          </div>
        </section>
      </main>

      <footer className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3">
          <Image
            src="/assets/logo/new-dark.png"
            alt="Akselera Tech"
            width={240}
            height={90}
            className="h-7 w-auto object-contain dark:hidden"
          />
          <Image
            src="/assets/logo/new-white.png"
            alt="Akselera Tech"
            width={240}
            height={90}
            className="hidden h-7 w-auto object-contain dark:block"
          />
          <span className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Akselera Tech
          </span>
        </div>

        <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-muted-foreground">
          <a href="#features" className="transition-colors hover:text-foreground">Features</a>
          <a href="#security" className="transition-colors hover:text-foreground">Security</a>
          <Link href="/login" className="transition-colors hover:text-foreground">Sign in</Link>
          <Link href="/register" className="transition-colors hover:text-foreground">Register</Link>
        </nav>
      </footer>
    </div>
  );
}
