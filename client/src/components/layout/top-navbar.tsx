"use client";

import { authService } from "@/services/auth.service";
import { useMutation } from "@tanstack/react-query";
import { Bell, LogOut, Menu } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/providers/auth-provider";

export const TopNavbar = () => {
  const router = useRouter();
  const { user } = useAuth();

  const logoutMutation = useMutation({
    mutationFn: async () => authService.logout(),
    onSuccess: () => {
      router.replace("/login");
      router.refresh();
    },
  });

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-white/10 bg-slate-950/65 px-4 backdrop-blur-xl lg:px-8">
      <div className="flex items-center gap-3">
        <button className="rounded-lg border border-white/10 p-2 text-slate-300 lg:hidden">
          <Menu size={18} />
        </button>
        <div>
          <p className="text-xs text-slate-400">Welcome back</p>
          <p className="text-sm font-semibold text-white">{user?.fullName || "Developer"}</p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button className="rounded-lg border border-white/10 p-2 text-slate-300">
          <Bell size={18} />
        </button>
        <Button variant="secondary" size="sm" onClick={() => logoutMutation.mutate()}>
          <LogOut size={16} className="mr-1" /> Logout
        </Button>
      </div>
    </header>
  );
};
