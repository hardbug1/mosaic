"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { insforge } from "@/lib/insforge";

function readProfileString(profile: Record<string, unknown>, key: string) {
  const value = profile[key];
  return typeof value === "string" ? value : null;
}

export default function AuthCallbackPage() {
  const router = useRouter();
  const [status, setStatus] = useState<"working" | "error">("working");
  const [message, setMessage] = useState("로그인 처리 중…");

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        // SDK auto-detects insforge_code in the URL and exchanges it for a session.
        // Poll getCurrentUser briefly until the session lands.
        let user = null;
        for (let i = 0; i < 20 && !cancelled; i++) {
          const { data } = await insforge.auth.getCurrentUser();
          if (data?.user) {
            user = data.user;
            break;
          }
          await new Promise((r) => setTimeout(r, 150));
        }

        if (cancelled) return;

        if (!user) {
          setStatus("error");
          setMessage("로그인 세션을 확인할 수 없습니다. 다시 시도해 주세요.");
          return;
        }

        // email과 provider는 DB 트리거가 auth 스키마에서 채운다.
        const profile = (user.profile ?? {}) as Record<string, unknown>;
        const { error: upsertError } = await insforge.database
          .from("users")
          .upsert([
            {
              id: user.id,
              name:
                readProfileString(profile, "name") ??
                readProfileString(profile, "full_name"),
              avatar_url:
                readProfileString(profile, "avatar_url") ??
                readProfileString(profile, "picture"),
            },
          ]);

        if (upsertError) {
          // Non-fatal — the user is signed in; profile sync can be retried later.
          console.error("프로필 동기화 실패:", upsertError);
        }

        router.replace("/");
      } catch (err) {
        if (cancelled) return;
        console.error("로그인 콜백 처리 실패:", err);
        setStatus("error");
        setMessage("로그인 처리 중 오류가 발생했습니다. 다시 시도해 주세요.");
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [router]);

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#ECEEF0] px-6 text-[#202020]">
      <div className="w-full max-w-sm rounded-3xl bg-[#DEE0E2] p-10 text-center">
        <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center">
          {status === "working" ? (
            <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#202020]/30 border-t-[#202020]" />
          ) : (
            <div className="grid h-12 w-12 place-items-center rounded-full bg-[#ECEEF0] text-2xl">
              ⚠
            </div>
          )}
        </div>
        <p className="text-sm opacity-80">{message}</p>
        {status === "error" && (
          <Link
            href="/auth"
            className="mt-6 inline-block rounded-full bg-[#202020] px-5 py-2.5 text-sm font-medium text-[#ECEEF0] transition hover:opacity-90"
          >
            다시 시도
          </Link>
        )}
      </div>
    </main>
  );
}
