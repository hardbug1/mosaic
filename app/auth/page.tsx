"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { insforge } from "@/lib/insforge";

export default function AuthPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [signingIn, setSigningIn] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { data } = await insforge.auth.getCurrentUser();
        if (cancelled) return;
        if (data?.user) {
          router.replace("/");
          return;
        }
      } catch (err) {
        if (cancelled) return;
        console.error("getCurrentUser 실패:", err);
      }
      if (!cancelled) setLoading(false);
    })();
    return () => {
      cancelled = true;
    };
  }, [router]);

  const handleGoogle = async () => {
    setSigningIn(true);
    setError(null);
    try {
      const { error } = await insforge.auth.signInWithOAuth({
        provider: "google",
        redirectTo: `${window.location.origin}/auth/callback`,
      });
      if (error) {
        setError(error.message ?? "Google 로그인에 실패했습니다.");
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : null;
      setError(message ?? "Google 로그인에 실패했습니다.");
    } finally {
      setSigningIn(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#ECEEF0] px-6 text-[#202020]">
      <div className="w-full max-w-md">
        <Link
          href="/"
          className="mb-12 inline-flex items-center gap-2 text-sm opacity-60 transition hover:opacity-100"
        >
          <span aria-hidden>←</span> Mosaic으로 돌아가기
        </Link>

        <div className="rounded-3xl bg-[#DEE0E2] p-10 md:p-12">
          <Image
            src="/logo.png"
            alt="Mosaic"
            width={1408}
            height={768}
            priority
            className="mb-10 h-auto w-40"
          />

          <h1 className="text-3xl font-semibold leading-tight tracking-tight md:text-4xl">
            시작하기
          </h1>
          <p className="mt-3 text-sm leading-relaxed opacity-70">
            Google 계정으로 로그인하거나 회원가입하세요.
            <br />
            첫 영상 3개는 무료입니다.
          </p>

          {loading ? (
            <div className="mt-10 h-14 w-full animate-pulse rounded-full bg-[#ECEEF0]" />
          ) : (
            <button
              type="button"
              onClick={handleGoogle}
              disabled={signingIn}
              className="mt-10 flex h-14 w-full items-center justify-center gap-3 rounded-full bg-[#202020] px-6 text-base font-medium text-[#ECEEF0] transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {signingIn ? (
                <span className="opacity-80">Google로 이동 중…</span>
              ) : (
                <>
                  <GoogleIcon />
                  <span>Google 계정으로 계속하기</span>
                </>
              )}
            </button>
          )}

          {error && (
            <p className="mt-4 text-sm text-[#202020]/80" role="alert">
              {error}
            </p>
          )}

          <p className="mt-10 text-xs leading-relaxed opacity-50">
            계속 진행하면 <a href="#" className="underline">서비스 약관</a> 및{" "}
            <a href="#" className="underline">개인정보 처리방침</a>에 동의하는 것으로 간주됩니다.
          </p>
        </div>
      </div>
    </main>
  );
}

function GoogleIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      aria-hidden
      className="shrink-0"
    >
      <path
        fill="#ECEEF0"
        d="M21.35 11.1h-9.17v2.92h5.27c-.23 1.4-1.62 4.1-5.27 4.1-3.17 0-5.76-2.62-5.76-5.86 0-3.23 2.59-5.86 5.76-5.86 1.81 0 3.02.77 3.71 1.43l2.53-2.43C16.93 3.96 14.78 3 12.18 3 7.13 3 3.05 7.08 3.05 12.13c0 5.05 4.08 9.13 9.13 9.13 5.27 0 8.77-3.71 8.77-8.93 0-.6-.07-1.06-.16-1.52z"
      />
    </svg>
  );
}
