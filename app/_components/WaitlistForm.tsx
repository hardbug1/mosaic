"use client";

import { useState, type FormEvent } from "react";
import { insforge } from "@/lib/insforge";

type Status = "idle" | "submitting" | "success" | "duplicate" | "error";

function getErrorCode(err: unknown) {
  return typeof err === "object" && err !== null && "code" in err
    ? (err as { code?: unknown }).code
    : null;
}

function getErrorMessage(err: unknown) {
  if (err instanceof Error) return err.message;
  if (typeof err === "object" && err !== null && "message" in err) {
    const message = (err as { message?: unknown }).message;
    return typeof message === "string" ? message : "";
  }
  return "";
}

export default function WaitlistForm() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const normalized = email.trim().toLowerCase();
    if (!normalized) return;

    setStatus("submitting");
    setMessage(null);

    const handleFailure = (err: unknown) => {
      const code = getErrorCode(err);
      const msg = getErrorMessage(err);

      if (code === "23505" || /duplicate|unique/i.test(msg)) {
        setStatus("duplicate");
        setMessage("이미 등록된 이메일입니다.");
        return;
      }

      setStatus("error");
      setMessage("등록에 실패했습니다. 잠시 후 다시 시도해 주세요.");
    };

    try {
      const { error } = await insforge.database
        .from("waitlist")
        .insert([{ email: normalized, source: "landing" }]);

      if (error) {
        handleFailure(error);
        return;
      }

      setStatus("success");
      setMessage("등록되었습니다. 곧 베타 초대장을 보내드릴게요.");
      setEmail("");
    } catch (err) {
      handleFailure(err);
    } finally {
      setStatus((current) => (current === "submitting" ? "error" : current));
    }
  };

  const submitting = status === "submitting";

  return (
    <div className="mx-auto mt-10 max-w-md">
      <form
        onSubmit={handleSubmit}
        className="flex flex-col gap-3 sm:flex-row"
        noValidate
      >
        <input
          type="email"
          name="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          disabled={submitting}
          placeholder="이메일 주소"
          className="flex-1 rounded-full bg-[#ECEEF0] px-5 py-3.5 text-sm text-[#202020] placeholder:text-[#202020]/50 focus:outline-none disabled:opacity-60"
          aria-label="이메일 주소"
        />
        <button
          type="submit"
          disabled={submitting}
          className="rounded-full bg-[#DEE0E2] px-7 py-3.5 text-sm font-medium text-[#202020] transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? "등록 중…" : "무료로 시작"}
        </button>
      </form>
      {message && (
        <p
          role={status === "error" ? "alert" : "status"}
          className={`mt-4 text-sm ${
            status === "success" ? "opacity-80" : "opacity-60"
          }`}
        >
          {message}
        </p>
      )}
    </div>
  );
}
