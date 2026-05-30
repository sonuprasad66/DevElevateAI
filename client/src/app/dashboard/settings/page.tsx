"use client";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { dashboardService } from "@/services/dashboard.service";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function SettingsPage() {
  const [fullName, setFullName] = useState("Developer");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const profileMutation = useMutation({
    mutationFn: async () => dashboardService.settings.updateProfile({ fullName, avatarUrl }),
    onSuccess: () => toast.success("Profile updated"),
  });

  const passwordMutation = useMutation({
    mutationFn: async () => dashboardService.settings.changePassword({ currentPassword, newPassword }),
    onSuccess: () => {
      setCurrentPassword("");
      setNewPassword("");
      toast.success("Password changed");
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async () => dashboardService.settings.deleteAccount(),
    onSuccess: () => toast.success("Account deleted"),
  });

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card className="p-5">
        <h2 className="text-xl font-semibold">Profile</h2>
        <div className="mt-4 space-y-3">
          <Input value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Full Name" />
          <Input value={avatarUrl} onChange={(e) => setAvatarUrl(e.target.value)} placeholder="Avatar URL" />
          <Button onClick={() => profileMutation.mutate()}>Save Profile</Button>
        </div>
      </Card>

      <Card className="p-5">
        <h2 className="text-xl font-semibold">Security</h2>
        <div className="mt-4 space-y-3">
          <Input type="password" value={currentPassword} onChange={(e) => setCurrentPassword(e.target.value)} placeholder="Current password" />
          <Input type="password" value={newPassword} onChange={(e) => setNewPassword(e.target.value)} placeholder="New password" />
          <Button onClick={() => passwordMutation.mutate()}>Change Password</Button>
          <Button variant="danger" onClick={() => deleteMutation.mutate()}>Delete Account</Button>
        </div>
      </Card>
    </div>
  );
}
