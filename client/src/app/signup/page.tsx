"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { authService } from "@/services/auth.service";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const signupSchema = z
  .object({
    fullName: z.string().min(2, "Name is required"),
    email: z.string().email("Valid email is required"),
    password: z
      .string()
      .min(8, "At least 8 characters")
      .regex(/[A-Z]/, "Must contain uppercase")
      .regex(/[a-z]/, "Must contain lowercase")
      .regex(/[0-9]/, "Must contain number"),
    confirmPassword: z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

type SignupFormValues = z.infer<typeof signupSchema>;

export default function SignupPage() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
  });

  const signupMutation = useMutation({
    mutationFn: async (values: SignupFormValues) => authService.signup(values),
    onSuccess: () => {
      toast.success("Account created");
      router.replace("/dashboard");
      router.refresh();
    },
    onError: (error: Error) => toast.error(error.message || "Signup failed"),
  });

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-md items-center px-4">
      <Card className="w-full p-6">
        <h1 className="text-2xl font-semibold">Create your account</h1>
        <p className="mt-2 text-sm text-slate-300">Start improving your developer career with AI guidance.</p>

        <form className="mt-6 space-y-4" onSubmit={handleSubmit((v) => signupMutation.mutate(v))}>
          <div>
            <Input placeholder="Full Name" {...register("fullName")} />
            {errors.fullName && <p className="mt-1 text-xs text-rose-300">{errors.fullName.message}</p>}
          </div>
          <div>
            <Input type="email" placeholder="name@email.com" {...register("email")} />
            {errors.email && <p className="mt-1 text-xs text-rose-300">{errors.email.message}</p>}
          </div>
          <div>
            <Input type="password" placeholder="Password" {...register("password")} />
            {errors.password && <p className="mt-1 text-xs text-rose-300">{errors.password.message}</p>}
          </div>
          <div>
            <Input type="password" placeholder="Confirm Password" {...register("confirmPassword")} />
            {errors.confirmPassword && <p className="mt-1 text-xs text-rose-300">{errors.confirmPassword.message}</p>}
          </div>

          <Button className="w-full" type="submit" disabled={signupMutation.isPending}>
            {signupMutation.isPending ? "Creating..." : "Create Account"}
          </Button>
        </form>

        <p className="mt-4 text-sm text-slate-300">
          Already have an account? <Link href="/login" className="text-cyan-300">Sign in</Link>
        </p>
      </Card>
    </div>
  );
}
