"use client";

import { useState, useEffect, FormEvent } from "react";
import { useRouter } from "next/navigation";
import { User, Mail, Shield, Key, Check, Loader2, Eye, EyeOff, Calendar, CreditCard, Trash2, AlertTriangle } from "lucide-react";
import { useAuth } from "@/components/AuthProvider";

interface Subscription {
  plan: "free" | "pro";
  isPaid: boolean;
  expiresAt: string | null;
  daysLeft: number | null;
  cancelAtPeriodEnd: boolean;
  limits: { channels: number; videos: number; scripts: number };
}

export default function SettingsPage() {
  const { user, loading, refresh } = useAuth();
  const router = useRouter();
  const [name, setName] = useState(user?.name || "");
  const [nameSaved, setNameSaved] = useState(false);
  const [nameSaving, setNameSaving] = useState(false);
  const [nameError, setNameError] = useState("");

  const [newPassword, setNewPassword] = useState("");
  const [currentPassword, setCurrentPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [passwordSaved, setPasswordSaved] = useState(false);
  const [passwordSaving, setPasswordSaving] = useState(false);
  const [passwordError, setPasswordError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [subscription, setSubscription] = useState<Subscription | null>(null);
  const [planBusy, setPlanBusy] = useState(false);
  const [planError, setPlanError] = useState("");
  const [planNotice, setPlanNotice] = useState("");

  const [deleteOpen, setDeleteOpen] = useState(false);
  const [deletePassword, setDeletePassword] = useState("");
  const [deleteConfirm, setDeleteConfirm] = useState("");
  const [deleting, setDeleting] = useState(false);
  const [deleteError, setDeleteError] = useState("");

  useEffect(() => {
    if (!user) return;
    fetch("/api/subscription")
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d?.subscription && setSubscription(d.subscription))
      .catch(() => {});
  }, [user]);

  const handlePlanAction = async (action: "cancel" | "resume") => {
    setPlanBusy(true);
    setPlanError("");
    setPlanNotice("");
    try {
      const res = await fetch("/api/subscription/cancel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not update the subscription");
      setSubscription(data.subscription);
      setPlanNotice(
        action === "cancel"
          ? "Renewal stopped. You keep Pro until the period ends."
          : "Renewal resumed. Your plan continues."
      );
    } catch (err: any) {
      setPlanError(err.message);
    } finally {
      setPlanBusy(false);
    }
  };

  const handleDeleteAccount = async (e: FormEvent) => {
    e.preventDefault();
    setDeleting(true);
    setDeleteError("");
    try {
      const res = await fetch("/api/account", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password: deletePassword, confirm: deleteConfirm }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not delete the account");
      router.push("/");
      router.refresh();
    } catch (err: any) {
      setDeleteError(err.message);
      setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="w-4 h-4 animate-spin text-orange" />
          Loading...
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const handleNameSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    setNameSaving(true);
    setNameError("");
    setNameSaved(false);
    try {
      const res = await fetch("/api/auth/profile", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: name.trim() }),
      });
      if (!res.ok) {
        const { error } = await res.json();
        throw new Error(error || "Failed to update");
      }
      await refresh();
      setNameSaved(true);
      setTimeout(() => setNameSaved(false), 2000);
    } catch (err: any) {
      setNameError(err.message);
    } finally {
      setNameSaving(false);
    }
  };

  const handlePasswordSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!currentPassword) {
      setPasswordError("Enter your current password");
      return;
    }
    if (newPassword.length < 8) {
      setPasswordError("Password must be at least 8 characters");
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError("Passwords do not match");
      return;
    }
    setPasswordSaving(true);
    setPasswordError("");
    setPasswordSaved(false);
    try {
      const res = await fetch("/api/auth/password", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      if (!res.ok) {
        const { error } = await res.json();
        throw new Error(error || "Failed to update password");
      }
      setPasswordSaved(true);
      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setTimeout(() => setPasswordSaved(false), 2000);
    } catch (err: any) {
      setPasswordError(err.message);
    } finally {
      setPasswordSaving(false);
    }
  };

  return (
    <div className="max-w-2xl space-y-8 animate-in">
      {/* ──── Header ──── */}
      <div>
        <h1 className="text-xl font-display font-semibold">Settings</h1>
        <p className="text-sm text-muted-foreground mt-1">Manage your profile and account preferences</p>
      </div>

      {/* ──── Profile ──── */}
      <div className="rounded-xl border border-border/50 bg-card/50">
        <div className="p-4 border-b border-border/30">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-orange/10 flex items-center justify-center">
              <User className="w-4 h-4 text-orange" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-sm">Profile</h3>
              <p className="text-xs text-muted-foreground">Your display name and contact information</p>
            </div>
          </div>
        </div>
        <div className="p-5 space-y-5">
          <form onSubmit={handleNameSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-medium text-muted-foreground">Display name</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your name"
                className="input-base"
                required
              />
            </div>

            {nameError && (
              <p className="text-xs text-red-500">{nameError}</p>
            )}

            <div className="flex items-center gap-3">
              <button
                type="submit"
                disabled={nameSaving || !name.trim()}
                className="btn-secondary h-9 text-xs"
              >
                {nameSaving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : null}
                {nameSaving ? "Saving..." : "Save"}
              </button>
              {nameSaved && (
                <span className="flex items-center gap-1 text-xs text-emerald-500">
                  <Check className="w-3 h-3" />
                  Saved
                </span>
              )}
            </div>
          </form>

          <div className="h-px bg-border/20" />

          <div className="space-y-3">
            <div className="flex items-center gap-3 text-sm">
              <Mail className="w-4 h-4 text-muted-foreground/50" />
              <span className="text-muted-foreground">Email</span>
              <span className="flex-1 text-right font-medium">{user.email}</span>
            </div>
            <div className="flex items-center gap-3 text-sm">
              <Shield className="w-4 h-4 text-muted-foreground/50" />
              <span className="text-muted-foreground">Role</span>
              <span className="flex-1 text-right">
                <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full border ${
                  user.isAdmin
                    ? "text-orange border-orange/20 bg-orange/5"
                    : "text-muted-foreground/40 border-border/20"
                }`}>
                  {user.isAdmin ? "admin" : "user"}
                </span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* ──── Password ──── */}
      <div className="rounded-xl border border-border/50 bg-card/50">
        <div className="p-4 border-b border-border/30">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-orange/10 flex items-center justify-center">
              <Key className="w-4 h-4 text-orange" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-sm">Password</h3>
              <p className="text-xs text-muted-foreground">Update your account password</p>
            </div>
          </div>
        </div>
        <div className="p-5">
          <form onSubmit={handlePasswordSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-xs font-medium text-muted-foreground">Current password</label>
              <input
                type={showPassword ? "text" : "password"}
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                placeholder="Enter current password"
                className="input-base"
                required
              />
            </div>

            <div className="space-y-2">
              <label className="text-xs font-medium text-muted-foreground">New password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Min. 8 characters"
                  className="input-base pr-10"
                  minLength={8}
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted-foreground/50 hover:text-muted-foreground transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-medium text-muted-foreground">Confirm password</label>
              <input
                type={showPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Repeat your password"
                className="input-base"
                minLength={8}
                required
              />
            </div>

            {passwordError && (
              <p className="text-xs text-red-500">{passwordError}</p>
            )}

            <div className="flex items-center gap-3">
              <button
                type="submit"
                disabled={passwordSaving || !currentPassword || !newPassword || !confirmPassword}
                className="btn-secondary h-9 text-xs"
              >
                {passwordSaving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : null}
                {passwordSaving ? "Updating..." : "Update password"}
              </button>
              {passwordSaved && (
                <span className="flex items-center gap-1 text-xs text-emerald-500">
                  <Check className="w-3 h-3" />
                  Password updated
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
      {/* ──── Plan ──── */}
      <div className="rounded-xl border border-border/50 bg-card/50">
        <div className="p-4 border-b border-border/30">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-orange/10 flex items-center justify-center">
              <CreditCard className="w-4 h-4 text-orange" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-sm">Plan &amp; billing</h3>
              <p className="text-xs text-muted-foreground">Your subscription and renewal</p>
            </div>
          </div>
        </div>
        <div className="p-5 space-y-4">
          {!subscription ? (
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <Loader2 className="w-3.5 h-3.5 animate-spin" />
              Loading plan...
            </div>
          ) : (
            <>
              <div className="flex items-center gap-3 text-sm">
                <span className="text-muted-foreground">Current plan</span>
                <span className="flex-1 text-right">
                  <span
                    className={`text-[10px] font-mono px-1.5 py-0.5 rounded-full border ${
                      subscription.isPaid
                        ? "text-orange border-orange/20 bg-orange/5"
                        : "text-muted-foreground/40 border-border/20"
                    }`}
                  >
                    {subscription.isPaid ? "pro" : "free"}
                  </span>
                </span>
              </div>

              {subscription.isPaid && subscription.expiresAt && (
                <div className="flex items-center gap-3 text-sm">
                  <Calendar className="w-4 h-4 text-muted-foreground/50" />
                  <span className="text-muted-foreground">
                    {subscription.cancelAtPeriodEnd ? "Access ends" : "Renews on"}
                  </span>
                  <span className="flex-1 text-right font-medium">
                    {new Date(subscription.expiresAt).toLocaleDateString(undefined, {
                      year: "numeric",
                      month: "short",
                      day: "numeric",
                    })}
                    {subscription.daysLeft !== null && (
                      <span className="text-muted-foreground font-normal">
                        {" "}
                        · {subscription.daysLeft} {subscription.daysLeft === 1 ? "day" : "days"} left
                      </span>
                    )}
                  </span>
                </div>
              )}

              {!subscription.isPaid && (
                <p className="text-xs text-muted-foreground">
                  You are on the Starter plan. Upgrade any time from the pricing page.
                </p>
              )}

              {planError && <p className="text-xs text-red-500">{planError}</p>}
              {planNotice && (
                <p className="flex items-center gap-1 text-xs text-emerald-500">
                  <Check className="w-3 h-3" />
                  {planNotice}
                </p>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-1">
                {subscription.isPaid && !subscription.cancelAtPeriodEnd && (
                  <button
                    type="button"
                    onClick={() => handlePlanAction("cancel")}
                    disabled={planBusy}
                    className="btn-secondary h-9 text-xs"
                  >
                    {planBusy && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                    Cancel plan
                  </button>
                )}
                {subscription.isPaid && subscription.cancelAtPeriodEnd && (
                  <button
                    type="button"
                    onClick={() => handlePlanAction("resume")}
                    disabled={planBusy}
                    className="btn-secondary h-9 text-xs"
                  >
                    {planBusy && <Loader2 className="w-3.5 h-3.5 animate-spin" />}
                    Resume renewal
                  </button>
                )}
                {!subscription.isPaid && (
                  <a href="/pricing/pro" className="btn-secondary h-9 text-xs">
                    Upgrade to Pro
                  </a>
                )}
              </div>

              {subscription.isPaid && !subscription.cancelAtPeriodEnd && (
                <p className="text-[11px] text-muted-foreground/70">
                  Cancelling stops the next charge. You keep Pro features until the date above.
                </p>
              )}
            </>
          )}
        </div>
      </div>

      {/* ──── Danger zone ──── */}
      <div className="rounded-xl border border-red-500/25 bg-red-500/[0.03]">
        <div className="p-4 border-b border-red-500/15">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center">
              <AlertTriangle className="w-4 h-4 text-red-500" />
            </div>
            <div>
              <h3 className="font-display font-semibold text-sm">Danger zone</h3>
              <p className="text-xs text-muted-foreground">
                Deleting your account is permanent and cannot be undone
              </p>
            </div>
          </div>
        </div>
        <div className="p-5 space-y-4">
          {!deleteOpen ? (
            <button
              type="button"
              onClick={() => setDeleteOpen(true)}
              className="inline-flex items-center gap-2 h-9 px-3 rounded-lg border border-red-500/30 text-xs font-medium text-red-500 hover:bg-red-500/5 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Delete account
            </button>
          ) : (
            <form onSubmit={handleDeleteAccount} className="space-y-4">
              <p className="text-xs text-muted-foreground">
                This removes your account, channels, blueprints, scripts and ideas. Any active
                Pro period ends immediately.
              </p>

              <div className="space-y-2">
                <label className="text-xs font-medium text-muted-foreground">
                  Password
                </label>
                <input
                  type="password"
                  value={deletePassword}
                  onChange={(e) => setDeletePassword(e.target.value)}
                  placeholder="Confirm with your password"
                  className="input-base"
                  autoComplete="current-password"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-medium text-muted-foreground">
                  Type DELETE to confirm
                </label>
                <input
                  value={deleteConfirm}
                  onChange={(e) => setDeleteConfirm(e.target.value)}
                  placeholder="DELETE"
                  className="input-base"
                />
              </div>

              {deleteError && <p className="text-xs text-red-500">{deleteError}</p>}

              <div className="flex items-center gap-3">
                <button
                  type="submit"
                  disabled={deleting || deleteConfirm !== "DELETE"}
                  className="inline-flex items-center gap-2 h-9 px-3 rounded-lg bg-red-500 text-white text-xs font-medium hover:bg-red-600 disabled:opacity-50 transition-colors"
                >
                  {deleting ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Trash2 className="w-3.5 h-3.5" />}
                  {deleting ? "Deleting..." : "Delete permanently"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setDeleteOpen(false);
                    setDeletePassword("");
                    setDeleteConfirm("");
                    setDeleteError("");
                  }}
                  disabled={deleting}
                  className="btn-secondary h-9 text-xs"
                >
                  Keep my account
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
