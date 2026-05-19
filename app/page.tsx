export default function Page() {
  return (
    <main className="min-h-screen w-full bg-[#ECEEF0] text-[#202020]">
      {/* Nav */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 md:px-10">
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded-sm bg-[#202020]" aria-hidden />
          <span className="text-lg font-semibold tracking-tight">Mosaic</span>
        </div>
        <div className="hidden items-center gap-8 text-sm md:flex">
          <a href="#features" className="opacity-70 transition hover:opacity-100">기능</a>
          <a href="#how" className="opacity-70 transition hover:opacity-100">작동 방식</a>
          <a href="#pricing" className="opacity-70 transition hover:opacity-100">가격</a>
        </div>
        <a
          href="#cta"
          className="rounded-full bg-[#202020] px-5 py-2 text-sm font-medium text-[#ECEEF0] transition hover:opacity-90"
        >
          시작하기
        </a>
      </nav>

      {/* Hero */}
      <section className="mx-auto max-w-7xl px-6 pt-16 pb-24 md:px-10 md:pt-24 md:pb-32">
        <div className="grid items-center gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#202020]/15 bg-[#DEE0E2] px-3 py-1 text-xs font-medium tracking-wide">
              <span className="h-1.5 w-1.5 rounded-full bg-[#202020]" />
              새 시즌, 새 알고리즘에 맞춘 AI
            </div>
            <h1 className="text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">
              한 번의 클릭으로,
              <br />
              <span className="opacity-60">바이럴 영상.</span>
            </h1>
            <p className="mt-8 max-w-xl text-lg leading-relaxed opacity-70 md:text-xl">
              스크립트, 편집, 자막, 썸네일까지. Mosaic이 1분짜리 아이디어를
              100만 뷰짜리 숏폼으로 바꿔드립니다.
            </p>
            <div className="mt-10 flex flex-col items-start gap-3 sm:flex-row sm:items-center">
              <a
                href="#cta"
                className="rounded-full bg-[#202020] px-7 py-3.5 text-base font-medium text-[#ECEEF0] transition hover:opacity-90"
              >
                무료로 영상 만들기
              </a>
              <a
                href="#demo"
                className="rounded-full border border-[#202020]/20 px-7 py-3.5 text-base font-medium transition hover:bg-[#DEE0E2]"
              >
                30초 데모 보기
              </a>
            </div>
            <p className="mt-6 text-sm opacity-60">신용카드 불필요 · 첫 3개 영상 무료</p>
          </div>

          {/* Visual mock */}
          <div className="md:col-span-5">
            <div className="relative mx-auto aspect-[9/16] w-full max-w-sm overflow-hidden rounded-3xl bg-[#202020] shadow-[0_30px_80px_-20px_rgba(32,32,32,0.35)]">
              {/* Phone notch */}
              <div className="absolute top-3 left-1/2 z-10 h-5 w-24 -translate-x-1/2 rounded-full bg-[#202020]" />
              {/* Inner screen */}
              <div className="absolute inset-2 overflow-hidden rounded-[1.4rem] bg-[#DEE0E2]">
                <div className="flex h-full flex-col">
                  <div className="flex items-center justify-between px-5 pt-8 pb-3 text-[10px] opacity-60">
                    <span>FYP</span>
                    <span>● REC</span>
                  </div>
                  <div className="flex-1 px-5">
                    <div className="mt-4 h-2 w-2/3 rounded-full bg-[#202020]/15" />
                    <div className="mt-2 h-2 w-1/2 rounded-full bg-[#202020]/15" />
                    <div className="mt-10 flex items-center justify-center">
                      <div className="grid h-20 w-20 place-items-center rounded-full bg-[#ECEEF0]">
                        <svg viewBox="0 0 24 24" className="h-7 w-7" fill="#202020">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </div>
                    </div>
                    <div className="mt-10 space-y-2">
                      <div className="h-2 w-full rounded-full bg-[#202020]/15" />
                      <div className="h-2 w-5/6 rounded-full bg-[#202020]/15" />
                      <div className="h-2 w-3/4 rounded-full bg-[#202020]/15" />
                    </div>
                  </div>
                  <div className="px-5 pb-6">
                    <div className="rounded-2xl bg-[#202020] px-4 py-3 text-center text-xs font-medium text-[#ECEEF0]">
                      ✨ AI 자동 편집 완료
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-6 flex items-center justify-center gap-6 text-xs opacity-60">
              <span>TikTok</span>
              <span>·</span>
              <span>Reels</span>
              <span>·</span>
              <span>Shorts</span>
            </div>
          </div>
        </div>
      </section>

      {/* Social proof */}
      <section className="border-y border-[#202020]/10 bg-[#DEE0E2]">
        <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 py-12 md:flex-row md:justify-between md:px-10">
          <p className="text-sm opacity-60">이미 5,000명 이상의 크리에이터가 사용 중</p>
          <div className="flex flex-wrap items-center justify-center gap-x-10 gap-y-4 text-sm font-semibold tracking-wider opacity-50">
            <span>STUDIO ONE</span>
            <span>NEXTWAVE</span>
            <span>CREATOR LABS</span>
            <span>PIXEL.CO</span>
            <span>ARC MEDIA</span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
        <div className="mb-16 max-w-3xl">
          <p className="mb-4 text-sm font-medium uppercase tracking-widest opacity-50">기능</p>
          <h2 className="text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
            영상 한 편을 만드는 데
            <br />
            <span className="opacity-60">필요한 모든 것.</span>
          </h2>
        </div>

        <div className="grid gap-px overflow-hidden rounded-3xl bg-[#202020]/10 md:grid-cols-3">
          {[
            {
              title: "스크립트 자동 생성",
              desc: "주제만 입력하면 GPT가 후킹부터 CTA까지 바이럴 공식에 맞춰 작성합니다.",
            },
            {
              title: "AI 편집 & 자막",
              desc: "장면 전환, 컷 편집, 자동 자막, BGM 매칭까지 한 번에 처리됩니다.",
            },
            {
              title: "썸네일 A/B 테스트",
              desc: "AI가 3가지 썸네일을 생성하고, 가장 클릭률이 높은 버전을 자동 선택합니다.",
            },
            {
              title: "트렌드 분석",
              desc: "실시간 인기 사운드, 해시태그, 포맷을 추적해 영상에 자동 반영합니다.",
            },
            {
              title: "멀티 플랫폼 배포",
              desc: "TikTok, Reels, Shorts에 비율과 포맷을 맞춰 한 번에 업로드합니다.",
            },
            {
              title: "성과 인사이트",
              desc: "어떤 영상이 왜 떴는지, AI가 다음 영상 전략까지 제안해 드립니다.",
            },
          ].map((f) => (
            <div key={f.title} className="bg-[#ECEEF0] p-8 md:p-10">
              <h3 className="text-xl font-semibold tracking-tight">{f.title}</h3>
              <p className="mt-3 text-sm leading-relaxed opacity-70">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how" className="bg-[#DEE0E2]">
        <div className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
          <div className="mb-16 max-w-3xl">
            <p className="mb-4 text-sm font-medium uppercase tracking-widest opacity-50">작동 방식</p>
            <h2 className="text-4xl font-semibold leading-tight tracking-tight md:text-5xl">
              60초면 충분합니다.
            </h2>
          </div>

          <ol className="grid gap-12 md:grid-cols-3">
            {[
              {
                step: "01",
                title: "주제 입력",
                desc: "영상으로 만들고 싶은 한 줄을 적으세요. URL, 글, 키워드 모두 가능합니다.",
              },
              {
                step: "02",
                title: "AI가 제작",
                desc: "스크립트, 영상 소스, 편집, 자막, 썸네일까지 자동으로 조립합니다.",
              },
              {
                step: "03",
                title: "원클릭 배포",
                desc: "마음에 드는 버전을 선택하고, 모든 플랫폼에 한 번에 게시합니다.",
              },
            ].map((s) => (
              <li key={s.step} className="relative">
                <div className="mb-6 text-6xl font-semibold tracking-tighter opacity-30">{s.step}</div>
                <h3 className="text-2xl font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-3 text-base leading-relaxed opacity-70">{s.desc}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Stats */}
      <section className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-32">
        <div className="grid gap-12 md:grid-cols-3">
          {[
            { num: "12M+", label: "Mosaic으로 생성된 영상 누적 조회수" },
            { num: "87%", label: "사용자 평균 작업 시간 단축" },
            { num: "60초", label: "아이디어에서 게시까지 평균 소요" },
          ].map((s) => (
            <div key={s.label}>
              <div className="text-6xl font-semibold tracking-tight md:text-7xl">{s.num}</div>
              <p className="mt-4 text-sm opacity-60">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="bg-[#202020] text-[#ECEEF0]">
        <div className="mx-auto max-w-7xl px-6 py-24 text-center md:px-10 md:py-32">
          <h2 className="mx-auto max-w-3xl text-4xl font-semibold leading-tight tracking-tight md:text-6xl">
            다음 바이럴은
            <br />
            <span className="opacity-60">당신 차례입니다.</span>
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base opacity-70 md:text-lg">
            아이디어만 가져오세요. 나머지는 Mosaic이 처리합니다.
          </p>
          <form className="mx-auto mt-10 flex max-w-md flex-col gap-3 sm:flex-row">
            <input
              type="email"
              required
              placeholder="이메일 주소"
              className="flex-1 rounded-full bg-[#ECEEF0] px-5 py-3.5 text-sm text-[#202020] placeholder:text-[#202020]/50 focus:outline-none"
            />
            <button
              type="submit"
              className="rounded-full bg-[#DEE0E2] px-7 py-3.5 text-sm font-medium text-[#202020] transition hover:opacity-90"
            >
              무료로 시작
            </button>
          </form>
          <p className="mt-5 text-xs opacity-50">베타 사용자에게는 평생 50% 할인이 제공됩니다.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#ECEEF0]">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-6 py-12 md:flex-row md:items-center md:px-10">
          <div className="flex items-center gap-2">
            <div className="h-5 w-5 rounded-sm bg-[#202020]" aria-hidden />
            <span className="text-sm font-semibold tracking-tight">Mosaic</span>
            <span className="ml-3 text-xs opacity-50">© 2026 Mosaic. All rights reserved.</span>
          </div>
          <div className="flex flex-wrap gap-x-8 gap-y-3 text-sm opacity-60">
            <a href="#" className="transition hover:opacity-100">서비스 약관</a>
            <a href="#" className="transition hover:opacity-100">개인정보 처리방침</a>
            <a href="#" className="transition hover:opacity-100">문의</a>
          </div>
        </div>
      </footer>
    </main>
  );
}
