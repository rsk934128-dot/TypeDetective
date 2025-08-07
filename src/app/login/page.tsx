
"use client";

import { login } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";

export default function LoginPage() {
    const router = useRouter();
    const { toast } = useToast();

    const [state, formAction] = useActionState(async (prevState: any, formData: FormData) => {
        const result = await login(formData);
        if (result.success) {
            toast({ title: "Login Successful" });
            router.push('/');
            return result;
        } else {
            return { error: result.error };
        }
    }, null);

    return (
        <main className="flex items-center justify-center min-h-screen">
            <Card className="w-full max-w-sm">
                <form action={formAction}>
                    <CardHeader>
                        <CardTitle className="text-2xl">Login</CardTitle>
                        <CardDescription>
                            Enter your email below to login to your account.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="grid gap-4">
                        <div className="grid gap-2">
                            <Label htmlFor="email">Email</Label>
                            <Input id="email" name="email" type="email" placeholder="m@example.com" required />
                        </div>
                        <div className="grid gap-2">
                            <Label htmlFor="password">Password</Label>
                            <Input id="password" name="password" type="password" required />
                        </div>
                        {state?.error && <p className="text-sm text-destructive">{state.error}</p>}
                    </CardContent>
                    <CardFooter className="flex flex-col">
                        <SubmitButton />
                        <div className="mt-4 text-center text-sm">
                            Don't have an account?{' '}
                            <Link href="#" className="underline">
                                Sign up
                            </Link>
                        </div>
                    </CardFooter>
                </form>
            </Card>
        </main>
    )
}

function SubmitButton() {
    const { pending } = useFormStatus();
    return (
        <Button className="w-full" type="submit" disabled={pending}>
            {pending ? "Logging in..." : "Login"}
        </Button>
    )
}
