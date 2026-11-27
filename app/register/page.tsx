"use client";

import { useState, type SubmitEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LoaderCircle } from "lucide-react";
import { registerUser } from "@/lib/api/auth";
import { createUserKeyMaterial } from "@/lib/crypto/user-keys";
import { saveEncryptedKeyMaterial } from "@/lib/crypto/session";
import { Header } from "@/components/ui/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PasswordInput } from "@/components/ui/password-input";
import { toast } from "@/components/ui/toast";

export default function RegisterPage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      toast.add({ title: "Registration failed", description: "Password must be at least 8 characters.", type: "error" });
      return;
    }

    setIsSubmitting(true);

    try {
      const keyMaterial = await createUserKeyMaterial(password);
      await registerUser({
        name: name.trim(),
        email: email.trim(),
        password,
        ...keyMaterial,
      });
      saveEncryptedKeyMaterial(
        email.trim(),
        keyMaterial.encrypted_private_key,
        keyMaterial.key_derivation_salt,
      );

      setPassword("");
      toast.add({ title: "Account created", description: "Your account is ready. Please log in.", type: "success" });
      router.replace("/login");
    } catch (submissionError) {
      const description = submissionError instanceof Error
        ? submissionError.message
        : "Registration failed. Please try again.";
      setError(description);
      toast.add({ title: "Registration failed", description, type: "error" });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <main className="flex min-h-dvh flex-col bg-background text-foreground">
      <Header />

      <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-6 pb-20">
        <Card className="w-full [--card-spacing:--spacing(8)]">
          <CardHeader>
            <CardTitle className="text-2xl tracking-tight">Create account</CardTitle>
            <CardDescription>
              Your private key is encrypted locally before it leaves this device.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div className="space-y-2">
                <Label htmlFor="name">Name</Label>
                <Input
                  id="name"
                  name="name"
                  required
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  type="text"
                  autoComplete="name"
                  placeholder="Your name"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  required
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  type="email"
                  autoComplete="username"
                  spellCheck={false}
                  placeholder="you@akselera.com"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <PasswordInput
                  id="password"
                  name="password"
                  required
                  minLength={8}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="new-password"
                  placeholder="************"
                  enterKeyHint="done"
                />
              </div>

              {error && (
                <p role="alert" className="rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                  {error}
                </p>
              )}

              <Button className="h-11 w-full" size="lg" disabled={isSubmitting} type="submit">
                {isSubmitting && <LoaderCircle className="size-4 animate-spin" aria-hidden="true" />}
                {isSubmitting ? "Generating secure keys..." : "Create account"}
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link href="/login" className="font-medium text-foreground underline-offset-4 hover:underline">
                Login
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
