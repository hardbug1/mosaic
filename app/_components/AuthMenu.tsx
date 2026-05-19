"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { insforge } from "@/lib/insforge";

type User = {
  id: string;
  email: string;
  profile?: { name?: string; full_name?: string; avatar_url?: string; picture?: string } | null;
};

export default function AuthMenu() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { data } = await insforge.auth.getCurrentUser();
        if (cancelled) return;
        setUser((data?.user as User) ?? null);
      } catch (err) {
        if (cancelled) return;
        console.error("getCurrentUser 실패:", err);
        setUser(null);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    return () => document.removeEventListener("mousedown", onDocClick);
  }, [open]);

  const handleSignOut = async () => {
    setSigningOut(true);
    try {
      await insforge.auth.signOut();
      setUser(null);
      setOpen(false);
      router.refresh();
    } catch (err) {
      console.error("로그아웃 실패:", err);
    } finally {
      setSigningOut(false);
    }
  };

  if (loading) {
    return <div className="h-9 w-24 animate-pulse rounded-full bg-[#DEE0E2]" aria-hidden />;
  }

  if (!user) {
    return (
      <Link
        href="/auth"
        className="rounded-full bg-[#202020] px-5 py-2 text-sm font-medium text-[#ECEEF0] transition hover:opacity-90"
      >
        시작하기
      </Link>
    );
  }

  const profile = user.profile ?? {};
  const name = profile.name ?? profile.full_name ?? user.email.split("@")[0];
  const avatar = profile.avatar_url ?? profile.picture;
  const initial = name.charAt(0).toUpperCase();

  return (
    <div ref={menuRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-2 rounded-full bg-[#DEE0E2] py-1 pr-4 pl-1 text-sm font-medium transition hover:bg-[#202020]/10"
        aria-haspopup="menu"
        aria-expanded={open}
      >
        {avatar ? (
          <Image
            src={avatar}
            alt=""
            width={28}
            height={28}
            unoptimized
            className="h-7 w-7 rounded-full object-cover"
          />
        ) : (
          <div className="grid h-7 w-7 place-items-center rounded-full bg-[#202020] text-[#ECEEF0] text-xs">
            {initial}
          </div>
        )}
        <span className="max-w-[10rem] truncate">{name}</span>
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 z-50 mt-2 w-64 overflow-hidden rounded-2xl bg-[#ECEEF0] shadow-[0_20px_50px_-15px_rgba(32,32,32,0.35)] ring-1 ring-[#202020]/10"
        >
          <div className="border-b border-[#202020]/10 px-4 py-3">
            <p className="text-sm font-medium">{name}</p>
            <p className="mt-0.5 truncate text-xs opacity-60">{user.email}</p>
          </div>
          <button
            type="button"
            onClick={handleSignOut}
            disabled={signingOut}
            className="block w-full px-4 py-3 text-left text-sm transition hover:bg-[#DEE0E2] disabled:opacity-50"
            role="menuitem"
          >
            {signingOut ? "로그아웃 중…" : "로그아웃"}
          </button>
        </div>
      )}
    </div>
  );
}
