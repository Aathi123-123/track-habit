"use client";

import { useHabits } from "@/providers/habit-provider";
import { useAuth } from "@/providers/auth-provider";
import { AuthModal } from "@/components/auth-modal";
import { useState } from "react";
import { useTheme } from "next-themes";
import { LogIn, LogOut, Cloud, CloudOff, Loader2, CheckCircle, Sun, Moon, Monitor } from "lucide-react";

export default function SettingsPage() {
  const { resetData, syncStatus, syncWithCloud } = useHabits();
  const { user, signOut, loading } = useAuth();
  const { theme, setTheme } = useTheme();
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  const handleSignOut = async () => {
    if (window.confirm("Are you sure you want to sign out?")) {
      await signOut();
    }
  };

  return (
    <div className="flex flex-col items-center">
      <header className="w-full max-w-2xl px-6 py-8 sticky top-0 bg-background/80 backdrop-blur z-10">
        <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
      </header>

      <main className="w-full max-w-2xl px-6 space-y-6">
        {/* Account Section */}
        <section className="bg-card border border-border rounded-3xl overflow-hidden shadow-sm">
          <div className="p-4 border-b border-border bg-secondary/30">
             <h2 className="font-semibold">Account</h2>
          </div>
          <div className="p-4 space-y-4">
            {loading ? (
              <div className="flex items-center justify-center py-4">
                <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
              </div>
            ) : user ? (
              <>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-medium">Signed in as</div>
                    <div className="text-sm text-muted-foreground">{user.email}</div>
                  </div>
                  <button 
                    onClick={handleSignOut}
                    className="flex items-center gap-2 text-muted-foreground hover:text-foreground hover:bg-secondary px-4 py-2 rounded-xl text-sm font-medium transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                    Sign Out
                  </button>
                </div>
                
                {/* Sync Section */}
                <div className="border-t border-border pt-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      {syncStatus === "synced" ? (
                        <Cloud className="w-5 h-5 text-green-500" />
                      ) : syncStatus === "syncing" ? (
                        <Loader2 className="w-5 h-5 animate-spin text-primary" />
                      ) : syncStatus === "error" ? (
                        <CloudOff className="w-5 h-5 text-destructive" />
                      ) : (
                        <Cloud className="w-5 h-5 text-muted-foreground" />
                      )}
                      <div>
                        <div className="font-medium">Cloud Sync</div>
                        <div className="text-sm text-muted-foreground">
                          {syncStatus === "synced" && "Your data is synced"}
                          {syncStatus === "syncing" && "Syncing..."}
                          {syncStatus === "error" && "Sync failed"}
                          {syncStatus === "idle" && "Not synced"}
                        </div>
                      </div>
                    </div>
                    <button 
                      onClick={syncWithCloud}
                      disabled={syncStatus === "syncing"}
                      className="flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-xl text-sm font-medium transition-colors disabled:opacity-50"
                    >
                      {syncStatus === "syncing" ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : syncStatus === "synced" ? (
                        <CheckCircle className="w-4 h-4" />
                      ) : (
                        <Cloud className="w-4 h-4" />
                      )}
                      {syncStatus === "synced" ? "Synced" : "Sync Now"}
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">Sign in to sync</div>
                  <div className="text-sm text-muted-foreground">Access your habits from any device</div>
                </div>
                <button 
                  onClick={() => setIsAuthModalOpen(true)}
                  className="flex items-center gap-2 bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-xl text-sm font-medium transition-colors"
                >
                  <LogIn className="w-4 h-4" />
                  Sign In
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Appearance Section */}
        <section className="bg-card border border-border rounded-3xl overflow-hidden shadow-sm">
          <div className="p-4 border-b border-border bg-secondary/30">
             <h2 className="font-semibold">Appearance</h2>
          </div>
          <div className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="font-medium">Theme</div>
                <div className="text-sm text-muted-foreground">Choose your preferred theme</div>
              </div>
              <div className="flex gap-1 bg-secondary/50 p-1 rounded-xl">
                <button
                  onClick={() => setTheme("light")}
                  className={`p-2 rounded-lg transition-all ${theme === "light" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"}`}
                  aria-label="Light theme"
                >
                  <Sun className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setTheme("dark")}
                  className={`p-2 rounded-lg transition-all ${theme === "dark" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"}`}
                  aria-label="Dark theme"
                >
                  <Moon className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setTheme("system")}
                  className={`p-2 rounded-lg transition-all ${theme === "system" ? "bg-background shadow-sm text-foreground" : "text-muted-foreground hover:text-foreground"}`}
                  aria-label="System theme"
                >
                  <Monitor className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Data Management Section */}
        <section className="bg-card border border-border rounded-3xl overflow-hidden shadow-sm">
          <div className="p-4 border-b border-border bg-secondary/30">
             <h2 className="font-semibold">Data Management</h2>
          </div>
          <div className="p-4 space-y-4">
            <div className="flex items-center justify-between">
                <div>
                    <div className="font-medium">Reset Data</div>
                    <div className="text-sm text-muted-foreground">Clear all habits and progress (Testing)</div>
                </div>
                <button 
                    onClick={() => {
                        if (window.confirm("This will delete all your habits. Are you sure?")) {
                            resetData();
                        }
                    }}
                    className="text-destructive hover:bg-destructive/10 border border-destructive/20 px-4 py-2 rounded-xl text-sm font-medium transition-colors"
                >
                    Reset
                </button>
            </div>
          </div>
        </section>
        
        <div className="text-center text-xs text-muted-foreground mt-8">
            Habit Tracker v0.1.0-alpha
        </div>
      </main>

      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
    </div>
  );
}
