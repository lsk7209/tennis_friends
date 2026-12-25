"use client";

import { useState, useCallback, useMemo } from "react";
import Link from "next/link";
import {
  COURT_TYPES,
  ITF_RULES_URL,
  LTA_STATS_URL,
  buildReviewText,
  countChecked,
  createCategories,
  serveSummaryLines,
  summarizeServeCounts,
  type CourtType,
  type MatchInfo,
  type ReviewCategory,
  type ServeCounts,
} from "@/lib/match-video-review";

type CopyState = "idle" | "copied" | "failed";

const inputClass =
  "mt-1.5 w-full rounded-xl border border-gray-300 px-4 py-2.5 text-sm text-gray-900 outline-none transition-colors focus:border-fuchsia-500 focus:ring-2 focus:ring-fuchsia-100";

function CourtButton({
  value,
  selected,
  onSelect,
}: {
  value: CourtType;
  selected: CourtType | null;
  onSelect: (v: CourtType) => void;
}) {
  const isActive = selected === value;
  return (
    <button
      type="button"
      aria-pressed={isActive}
      onClick={() => onSelect(value)}
      className={`rounded-xl border px-4 py-2.5 text-sm font-semibold transition-all ${
        isActive
          ? "border-fuchsia-700 bg-fuchsia-700 text-white shadow-md"
          : "border-gray-300 bg-white text-gray-800 hover:border-fuchsia-400 hover:bg-fuchsia-50"
      }`}
    >
      {value}
    </button>
  );
}

function copyWithTextarea(text: string): boolean {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  let ok = false;
  try {
    ok = document.execCommand("copy");
  } catch {
    ok = false;
  }
  document.body.removeChild(textarea);
  return ok;
}

export default function MatchVideoReviewTemplatePage() {
  const [matchInfo, setMatchInfo] = useState<MatchInfo>({ opponent: "", date: "", score: "", court: null });
  const [serveCounts, setServeCounts] = useState<ServeCounts>({ firstServeAttempts: "", firstServesIn: "", doubleFaults: "" });
  const [categories, setCategories] = useState<ReviewCategory[]>(createCategories);
  const [copyState, setCopyState] = useState<CopyState>("idle");
  const [step, setStep] = useState<"info" | "review" | "summary">("info");

  const infoComplete = matchInfo.opponent.trim() !== "" && matchInfo.date !== "" && matchInfo.court !== null;
  const serveSummary = useMemo(() => summarizeServeCounts(serveCounts), [serveCounts]);
  const { checked: totalChecked, total: totalCheckpoints } = countChecked(categories);
  const reviewText = useMemo(
    () => buildReviewText(matchInfo, categories, serveSummary),
    [matchInfo, categories, serveSummary],
  );

  const toggleCheckpoint = useCallback((catIdx: number, cpIdx: number) => {
    setCategories((prev) =>
      prev.map((cat, ci) =>
        ci === catIdx
          ? { ...cat, checkpoints: cat.checkpoints.map((cp, cpi) => (cpi === cpIdx ? { ...cp, checked: !cp.checked } : cp)) }
          : cat,
      ),
    );
  }, []);

  const updateNote = useCallback((catIdx: number, cpIdx: number, note: string) => {
    setCategories((prev) =>
      prev.map((cat, ci) =>
        ci === catIdx
          ? { ...cat, checkpoints: cat.checkpoints.map((cp, cpi) => (cpi === cpIdx ? { ...cp, note } : cp)) }
          : cat,
      ),
    );
  }, []);

  const handleReset = useCallback(() => {
    setMatchInfo({ opponent: "", date: "", score: "", court: null });
    setServeCounts({ firstServeAttempts: "", firstServesIn: "", doubleFaults: "" });
    setCategories(createCategories());
    setCopyState("idle");
    setStep("info");
  }, []);

  const handleCopy = useCallback(async () => {
    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(reviewText);
        ok = true;
      }
    } catch {
      ok = false;
    }
    if (!ok) ok = copyWithTextarea(reviewText);
    setCopyState(ok ? "copied" : "failed");
    if (ok) setTimeout(() => setCopyState("idle"), 2000);
  }, [reviewText]);

  return (
    <div className="mx-auto flex w-full max-w-5xl flex-col gap-8 px-4 py-12">
      <section className="rounded-3xl border border-fuchsia-100 bg-gradient-to-br from-fuchsia-50 via-white to-pink-50 p-8 shadow-sm">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-fuchsia-800">Analysis Utility</p>
        <h1 className="mt-3 text-3xl font-bold text-gray-900">경기 영상 복기 템플릿</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-gray-700">
          찍어 둔 경기 영상을 보면서 서브·리턴, 랠리, 네트 플레이, 멘탈·루틴 4개 영역의 20개 항목을 체크하고 메모를
          남기는 양식입니다. 첫 서브 수와 더블 폴트 수를 직접 세어 넣으면 첫 서브 성공률을 계산해 요약에 넣어 줍니다.
          영상 자체를 분석하지는 않으며, 입력한 내용은 이 화면에만 있고 저장되지 않습니다. 끝나면 요약 텍스트를 복사해
          메모 앱이나 메신저에 붙여 두세요.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link
            href="/utility/unforced-error-audit"
            className="rounded-full bg-fuchsia-700 px-5 py-2.5 text-sm font-semibold text-white"
          >
            범실 분석 가이드와 함께 보기
          </Link>
          <Link
            href="/utility/match-recorder"
            className="rounded-full border border-fuchsia-700 px-5 py-2.5 text-sm font-semibold text-fuchsia-800"
          >
            경기 기록과 함께 쓰기
          </Link>
        </div>
      </section>

      {step === "info" && (
        <section className="rounded-3xl border border-gray-200 bg-white p-8 shadow-sm">
          <h2 className="text-xl font-bold text-gray-900">1. 경기 정보</h2>
          <p className="mt-1 text-sm text-gray-600">* 표시는 꼭 넣어야 다음 단계로 넘어갑니다.</p>

          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="mvr-opponent" className="text-sm font-semibold text-gray-800">상대 이름 *</label>
              <input
                id="mvr-opponent"
                type="text"
                value={matchInfo.opponent}
                onChange={(e) => setMatchInfo((p) => ({ ...p, opponent: e.target.value }))}
                placeholder="예: 토요일 클럽 김OO"
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="mvr-date" className="text-sm font-semibold text-gray-800">날짜 *</label>
              <input
                id="mvr-date"
                type="date"
                value={matchInfo.date}
                onChange={(e) => setMatchInfo((p) => ({ ...p, date: e.target.value }))}
                className={inputClass}
              />
            </div>
            <div>
              <label htmlFor="mvr-score" className="text-sm font-semibold text-gray-800">스코어</label>
              <input
                id="mvr-score"
                type="text"
                value={matchInfo.score}
                onChange={(e) => setMatchInfo((p) => ({ ...p, score: e.target.value }))}
                placeholder="예: 6-4, 3-6, 7-5"
                className={inputClass}
              />
            </div>
            <div>
              <p id="mvr-court" className="text-sm font-semibold text-gray-800">코트 종류 *</p>
              <div className="mt-1.5 flex flex-wrap gap-2" role="group" aria-labelledby="mvr-court">
                {COURT_TYPES.map((v) => (
                  <CourtButton
                    key={v}
                    value={v}
                    selected={matchInfo.court}
                    onSelect={(ct) => setMatchInfo((p) => ({ ...p, court: ct }))}
                  />
                ))}
              </div>
            </div>
          </div>

          <button
            type="button"
            disabled={!infoComplete}
            onClick={() => infoComplete && setStep("review")}
            className={`mt-8 w-full rounded-2xl px-6 py-3.5 text-base font-bold transition-all ${
              infoComplete
                ? "bg-fuchsia-700 text-white shadow-lg hover:bg-fuchsia-800"
                : "cursor-not-allowed bg-gray-100 text-gray-500"
            }`}
          >
            복기 시작
          </button>
        </section>
      )}

      {step === "review" && (
        <>
          <section className="flex flex-wrap items-center gap-4 rounded-3xl border border-fuchsia-200 bg-fuchsia-50 p-5 shadow-sm">
            <span className="text-sm font-bold text-gray-900">vs {matchInfo.opponent}</span>
            <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-fuchsia-800 shadow-sm">{matchInfo.date}</span>
            {matchInfo.score && (
              <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-pink-800 shadow-sm">{matchInfo.score}</span>
            )}
            <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-gray-700 shadow-sm">{matchInfo.court}코트</span>
            <span className="ml-auto text-sm font-bold text-fuchsia-800">
              {totalChecked}/{totalCheckpoints} 체크
            </span>
          </section>

          <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-xl font-bold text-gray-900">2. 서브 수 세기 (선택)</h2>
            <p className="mt-2 text-sm leading-6 text-gray-700">
              영상을 보며 내 첫 서브를 시도한 수와 들어간 수, 더블 폴트 수를 세어 넣습니다. 빈칸으로 두면 요약에서 빠집니다.
              더블 폴트는 첫 서브와 세컨드 서브가 연속으로 폴트가 되어 포인트를 잃는 경우입니다.
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              <div>
                <label htmlFor="mvr-first-attempts" className="text-sm font-semibold text-gray-800">첫 서브 시도</label>
                <input
                  id="mvr-first-attempts"
                  inputMode="numeric"
                  value={serveCounts.firstServeAttempts}
                  onChange={(e) => setServeCounts((p) => ({ ...p, firstServeAttempts: e.target.value }))}
                  placeholder="예: 40"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="mvr-first-in" className="text-sm font-semibold text-gray-800">첫 서브 들어감</label>
                <input
                  id="mvr-first-in"
                  inputMode="numeric"
                  value={serveCounts.firstServesIn}
                  onChange={(e) => setServeCounts((p) => ({ ...p, firstServesIn: e.target.value }))}
                  placeholder="예: 24"
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="mvr-double-faults" className="text-sm font-semibold text-gray-800">더블 폴트</label>
                <input
                  id="mvr-double-faults"
                  inputMode="numeric"
                  value={serveCounts.doubleFaults}
                  onChange={(e) => setServeCounts((p) => ({ ...p, doubleFaults: e.target.value }))}
                  placeholder="예: 3"
                  className={inputClass}
                />
              </div>
            </div>
            <p className="mt-3 text-sm text-gray-800" aria-live="polite">
              {serveSummary.status === "invalid"
                ? serveSummary.message
                : serveSummary.status === "ok"
                  ? serveSummaryLines(serveSummary).join(" · ") || "숫자를 넣으면 여기에 계산 결과가 나옵니다."
                  : "숫자를 넣으면 여기에 계산 결과가 나옵니다."}
            </p>
          </section>

          {categories.map((cat, catIdx) => (
            <section key={cat.title} className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-gray-900">{cat.title}</h2>
                <span className="ml-auto rounded-full bg-fuchsia-50 px-3 py-1 text-xs font-bold text-fuchsia-800">
                  {cat.checkpoints.filter((cp) => cp.checked).length}/{cat.checkpoints.length}
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {cat.checkpoints.map((cp, cpIdx) => (
                  <div
                    key={cp.id}
                    className={`rounded-2xl border p-4 transition-all ${cp.checked ? "border-fuchsia-200 bg-fuchsia-50" : "border-gray-100 bg-gray-50"}`}
                  >
                    <label htmlFor={`mvr-${cp.id}`} className="flex cursor-pointer items-start gap-3">
                      <input
                        id={`mvr-${cp.id}`}
                        type="checkbox"
                        checked={cp.checked}
                        onChange={() => toggleCheckpoint(catIdx, cpIdx)}
                        className="mt-0.5 h-5 w-5 flex-shrink-0 accent-fuchsia-700"
                      />
                      <span className="text-sm font-medium text-gray-900">{cp.label}</span>
                    </label>
                    <input
                      type="text"
                      aria-label={`${cp.label} 메모`}
                      value={cp.note}
                      onChange={(e) => updateNote(catIdx, cpIdx, e.target.value)}
                      placeholder="메모 (선택): 예) 2세트 3게임, 영상 12분쯤"
                      className="mt-2 w-full rounded-lg border border-gray-300 bg-white px-3 py-1.5 text-xs text-gray-800 outline-none transition-colors placeholder:text-gray-500 focus:border-fuchsia-500 focus:ring-1 focus:ring-fuchsia-100"
                    />
                  </div>
                ))}
              </div>
            </section>
          ))}

          <div className="flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => setStep("info")}
              className="rounded-2xl border border-fuchsia-700 px-6 py-3 text-sm font-bold text-fuchsia-800 transition-colors hover:bg-fuchsia-50"
            >
              경기 정보 수정
            </button>
            <button
              type="button"
              onClick={() => setStep("summary")}
              className="rounded-2xl bg-fuchsia-700 px-6 py-3 text-sm font-bold text-white shadow-md transition-all hover:bg-fuchsia-800"
            >
              요약 보기
            </button>
          </div>
        </>
      )}

      {step === "summary" && (
        <>
          <section className="rounded-3xl border border-fuchsia-200 bg-gradient-to-br from-fuchsia-50 via-white to-pink-50 p-8 text-center shadow-sm">
            <h2 className="text-sm font-semibold text-fuchsia-800">체크한 항목</h2>
            <p className="mt-2 text-6xl font-black text-gray-900">
              {totalChecked}
              <span className="text-2xl font-bold text-gray-600"> / {totalCheckpoints}</span>
            </p>
            <p className="mt-2 text-sm text-gray-700">
              vs {matchInfo.opponent} | {matchInfo.date} | {matchInfo.court}코트
            </p>
            {matchInfo.score && <p className="mt-1 text-lg font-bold text-fuchsia-800">{matchInfo.score}</p>}
            {serveSummary.status === "ok" && (
              <p className="mt-3 text-sm font-semibold text-gray-800">{serveSummaryLines(serveSummary).join(" · ")}</p>
            )}
            <p className="mx-auto mt-4 max-w-xl text-xs leading-5 text-gray-600">
              체크 수는 항목을 몇 개 표시했는지 세기만 한 것이며 실력 점수가 아닙니다. 체크하지 않은 항목과 메모가 다음 연습
              주제입니다.
            </p>
          </section>

          <section className="grid gap-4 sm:grid-cols-2">
            {categories.map((cat) => {
              const done = cat.checkpoints.filter((cp) => cp.checked).length;
              const notes = cat.checkpoints.filter((cp) => cp.note.trim() !== "");
              const missed = cat.checkpoints.filter((cp) => !cp.checked);
              return (
                <article key={cat.title} className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
                  <div className="flex items-center gap-2">
                    <h3 className="text-lg font-bold text-gray-900">{cat.title}</h3>
                    <span className="ml-auto text-lg font-black text-fuchsia-800">
                      {done}/{cat.checkpoints.length}
                    </span>
                  </div>
                  {missed.length > 0 && (
                    <div className="mt-3">
                      <p className="text-xs font-semibold text-gray-700">체크하지 않은 항목</p>
                      <ul className="mt-1 list-disc space-y-1 pl-5 text-xs leading-5 text-gray-700">
                        {missed.map((cp) => (
                          <li key={cp.id}>{cp.label}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {notes.length > 0 && (
                    <div className="mt-3 space-y-1 border-t border-gray-100 pt-3">
                      <p className="text-xs font-semibold text-gray-700">메모</p>
                      {notes.map((cp) => (
                        <p key={cp.id} className="text-xs leading-5 text-gray-700">
                          - {cp.label}: {cp.note.trim()}
                        </p>
                      ))}
                    </div>
                  )}
                </article>
              );
            })}
          </section>

          <section className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-gray-900">복사될 요약 텍스트</h2>
            <p className="mt-1 text-xs text-gray-600">복사 버튼이 안 되면 아래 칸을 길게 눌러 직접 복사하세요.</p>
            <textarea
              readOnly
              aria-label="복사될 요약 텍스트"
              value={reviewText}
              rows={10}
              className="mt-3 w-full rounded-xl border border-gray-300 bg-gray-50 p-3 font-mono text-xs leading-5 text-gray-900"
            />
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              <button
                type="button"
                onClick={() => setStep("review")}
                className="rounded-2xl border border-fuchsia-700 px-6 py-3 text-sm font-bold text-fuchsia-800 transition-colors hover:bg-fuchsia-50"
              >
                체크리스트로 돌아가기
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="rounded-2xl bg-fuchsia-700 px-6 py-3 text-sm font-bold text-white shadow-md transition-all hover:bg-fuchsia-800"
              >
                {copyState === "copied" ? "복사 완료" : "요약 텍스트 복사"}
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="rounded-2xl border border-gray-300 px-6 py-3 text-sm font-bold text-gray-700 transition-colors hover:bg-gray-50"
              >
                새 복기 시작
              </button>
            </div>
            <p className="mt-3 text-center text-sm text-gray-800" aria-live="polite">
              {copyState === "failed" ? "이 브라우저에서는 자동 복사가 되지 않았습니다. 위 칸의 텍스트를 직접 복사해 주세요." : ""}
            </p>
          </section>
        </>
      )}

      <section className="rounded-3xl border border-gray-200 bg-gray-50 p-6 shadow-sm">
        <h2 className="text-lg font-bold text-gray-900">이 양식의 기준</h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-6 text-gray-700">
          <li>20개 체크 항목은 동호인 복기를 돕기 위해 이 사이트가 만든 질문이며, 공식 평가 기준이 아닙니다.</li>
          <li>
            서브 폴트, 세컨드 서브, 두 번 연속 폴트면 포인트를 잃는다는 내용은 ITF 규칙 19·20·24(a)를 따릅니다.
          </li>
          <li>첫 서브 성공률은 입력한 ‘들어감 ÷ 시도’를 반올림한 값입니다. 숫자를 넣지 않으면 계산하지 않습니다.</li>
        </ul>
        <p className="mt-3 text-xs leading-5 text-gray-600">
          출처:{" "}
          <a href={ITF_RULES_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-fuchsia-800 underline underline-offset-2">
            ITF 2026 테니스 규칙(Rules of Tennis)
          </a>
          ,{" "}
          <a href={LTA_STATS_URL} target="_blank" rel="noopener noreferrer" className="font-medium text-fuchsia-800 underline underline-offset-2">
            LTA 테니스 통계 용어 설명
          </a>
          (서브 성공률은 서브가 들어간 비율이라는 설명).
        </p>
      </section>
    </div>
  );
}
