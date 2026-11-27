"use client";

import { useState, type SubmitEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { LoaderCircle } from "lucide-react";
import { getCurrentUser, loginUser } from "@/lib/api/auth";
import { getEncryptedKeyMaterial, persistSessionKeys } from "@/lib/crypto/session";
import { getPublicKeyFromPrivateKey, unlockPrivateKey } from "@/lib/crypto/user-keys";
import { Header } from "@/components/ui/header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { PasswordInput } from "@/components/ui/password-input";
import { toast } from "@/components/ui/toast";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (password.length < 8) {
      setError("Password must be at least 8 characters.");
      toast.add({ title: "Login failed", description: "Password must be at least 8 characters.", type: "error" });
      return;
    }

    setIsSubmitting(true);

    try {
      await loginUser({
        email: email.trim(),
        password,
      });
      const user = await getCurrentUser();
      const storedKeyMaterial = getEncryptedKeyMaterial(email.trim());
      const encryptedPrivateKey = user.encrypted_private_key ?? storedKeyMaterial?.encryptedPrivateKey;
      const keyDerivationSalt = user.key_derivation_salt ?? storedKeyMaterial?.keyDerivationSalt;
      if (encryptedPrivateKey && keyDerivationSalt) {
        const privateKey = await unlockPrivateKey(
          password,
          encryptedPrivateKey,
          keyDerivationSalt,
        );
        await persistSessionKeys(privateKey, await getPublicKeyFromPrivateKey(privateKey));
      } else {
        throw new Error("Encrypted private key is unavailable. Please register this device again or update the /auth/me response.");
      }

      setPassword("");
      toast.add({ title: "Login successful", description: "Welcome back.", type: "success" });
      router.replace("/chat");
    } catch (submissionError) {
      const description = submissionError instanceof Error
        ? submissionError.message
        : "Login failed. Please try again.";
      setError(description);
      toast.add({ title: "Login failed", description, type: "error" });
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
            <CardTitle className="text-2xl tracking-tight">Welcome back</CardTitle>
            <CardDescription>
              Your private key is encrypted locally before it leaves this device.
            </CardDescription>
          </CardHeader>

          <CardContent>
            <form className="space-y-5" onSubmit={handleSubmit}>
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
                  placeholder="************"
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="current-password"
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
                {isSubmitting ? "Signing in..." : "Login"}
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-muted-foreground">
              Don&apos;t have an account?{" "}
              <Link href="/register" className="font-medium text-foreground underline-offset-4 hover:underline">
                Register
              </Link>
            </p>
          </CardContent>
        </Card>
      </div>
    </main>
  );
}
