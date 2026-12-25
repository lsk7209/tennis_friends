"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Mail, Send, CheckCircle, Copy } from "lucide-react";

const CONTACT_EMAIL = "contact@tennisfrens.com";

const CATEGORY_OPTIONS = [
  { value: "general", label: "일반 문의" },
  { value: "content-error", label: "글·정보 오류 신고" },
  { value: "technical", label: "기술적 문제" },
  { value: "feature", label: "기능 제안" },
  { value: "partnership", label: "제휴 문의" },
  { value: "other", label: "기타" },
] as const;

function getCategoryLabel(value: string): string {
  return CATEGORY_OPTIONS.find((option) => option.value === value)?.label ?? "";
}

// 라이트 모드 카드 배경에서 text-primary는 약 2.8:1이라 더 짙은 녹색을 쓰고, 다크 모드에서만 밝은 녹색을 씁니다.
const LINK_CLASS =
  "text-emerald-800 dark:text-emerald-300 underline underline-offset-2";
const HEADING_CLASS =
  "text-lg leading-snug font-semibold text-foreground flex items-center gap-2";

type CopyStatus = "idle" | "copied" | "failed";

// Note: Metadata cannot be exported from client components
// This will be handled by a layout or parent component
export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    category: "",
    message: "",
  });
  const [isMailAppOpened, setIsMailAppOpened] = useState(false);
  const [copyStatus, setCopyStatus] = useState<CopyStatus>("idle");
  const statusHeadingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (isMailAppOpened) statusHeadingRef.current?.focus();
  }, [isMailAppOpened]);

  const categoryLabel = getCategoryLabel(formData.category);
  const mailSubject = `${categoryLabel ? `[${categoryLabel}] ` : ""}${formData.subject}`;
  const mailBody = `이름: ${formData.name}\n이메일: ${formData.email}\n문의 유형: ${categoryLabel || "미선택"}\n\n${formData.message}`;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    window.open(
      `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(mailSubject)}&body=${encodeURIComponent(mailBody)}`,
      "_self",
    );
    setIsMailAppOpened(true);
  };

  // 작성한 내용을 클립보드에만 복사합니다. 브라우저 저장소나 서버에는 남기지 않습니다.
  const handleCopy = async () => {
    const text = `받는 사람: ${CONTACT_EMAIL}\n제목: ${mailSubject}\n\n${mailBody}`;
    try {
      if (!navigator.clipboard?.writeText) throw new Error("clipboard unavailable");
      await navigator.clipboard.writeText(text);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
  };

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setCopyStatus("idle");
  };

  const copyControls = (
    <div className="space-y-2">
      <Button
        type="button"
        variant="outline"
        className="w-full text-foreground"
        onClick={handleCopy}
        disabled={!formData.message}
      >
        <Copy className="w-4 h-4 mr-2" aria-hidden="true" />
        내용 복사
      </Button>
      <p
        role="status"
        aria-live="polite"
        className={
          copyStatus === "failed"
            ? "text-sm text-red-700 dark:text-red-300"
            : "text-sm text-emerald-800 dark:text-emerald-300"
        }
      >
        {copyStatus === "copied"
          ? "받는 주소, 제목, 본문을 복사했습니다. 메일 앱이나 웹메일의 새 메일에 붙여 넣어 보내 주세요."
          : copyStatus === "failed"
            ? "복사하지 못했습니다. 메시지 칸의 내용을 직접 선택해 복사해 주세요."
            : ""}
      </p>
    </div>
  );

  return (
    <div className="container mx-auto max-w-6xl px-4 py-12">
      {/* Header */}
      <div className="text-center mb-16">
        <h1 className="text-4xl font-bold text-foreground mb-4">문의하기</h1>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          TennisFriends(테니스프렌즈)에 대한 문의, 글·정보 오류 신고, 기능 제안은 이메일로
          보내 주세요. 아래 양식은 작성한 내용을 메일 앱의 새 메일로 옮겨 주는
          도구입니다.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Form */}
        <Card className="bg-card border-white/10">
          <CardHeader>
            <h2 className={HEADING_CLASS}>
              <Send className="w-5 h-5" aria-hidden="true" />
              문의 양식
            </h2>
          </CardHeader>
          <CardContent>
            {isMailAppOpened ? (
              <div className="text-center py-8">
                <div role="status">
                  <CheckCircle
                    className="w-16 h-16 text-primary mx-auto mb-4"
                    aria-hidden="true"
                  />
                  <h3
                    ref={statusHeadingRef}
                    tabIndex={-1}
                    className="text-xl font-semibold text-foreground mb-2 focus:outline-none"
                  >
                    메일 앱을 여는 중입니다
                  </h3>
                  <p className="text-muted-foreground mb-3">
                    작성 내용을 확인하고 메일 앱에서 직접 전송해 주세요. 이
                    화면만으로는 문의 접수가 완료되지 않습니다.
                  </p>
                  <p className="text-muted-foreground text-sm mb-6">
                    메일 앱이 열리지 않았거나 내용이 잘렸다면 아래 &lsquo;내용
                    복사&rsquo;로 복사해 {CONTACT_EMAIL}로 직접 메일을 보내 주세요.
                    작성한 내용은 양식으로 돌아가면 그대로 남아 있습니다.
                  </p>
                </div>
                <div className="max-w-sm mx-auto space-y-4 text-left">
                  {copyControls}
                  <Button
                    type="button"
                    variant="outline"
                    className="w-full text-foreground"
                    onClick={() => setIsMailAppOpened(false)}
                  >
                    양식으로 돌아가기
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-foreground">
                      이름 *
                    </Label>
                    <Input
                      id="name"
                      value={formData.name}
                      onChange={(e) => handleChange("name", e.target.value)}
                      className="bg-background border-white/10"
                      autoComplete="name"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-foreground">
                      이메일 *
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={formData.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      className="bg-background border-white/10"
                      autoComplete="email"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="category" className="text-foreground">
                    문의 유형
                  </Label>
                  <Select
                    value={formData.category}
                    onValueChange={(value) => handleChange("category", value)}
                  >
                    <SelectTrigger
                      id="category"
                      className="bg-background border-white/10"
                    >
                      <SelectValue placeholder="문의 유형을 선택하세요" />
                    </SelectTrigger>
                    <SelectContent>
                      {CATEGORY_OPTIONS.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                          {option.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="subject" className="text-foreground">
                    제목 *
                  </Label>
                  <Input
                    id="subject"
                    value={formData.subject}
                    onChange={(e) => handleChange("subject", e.target.value)}
                    className="bg-background border-white/10"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-foreground">
                    메시지 *
                  </Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => handleChange("message", e.target.value)}
                    className="bg-background border-white/10 min-h-[120px]"
                    placeholder="오류 신고라면 페이지 주소와 틀린 부분, 근거 자료 링크를 함께 적어 주세요."
                    aria-describedby="contact-form-note"
                    required
                  />
                </div>

                <p
                  id="contact-form-note"
                  className="text-muted-foreground text-sm"
                >
                  &lsquo;메일 앱에서 보내기&rsquo;를 누르면 입력한 이름, 이메일,
                  문의 유형, 제목, 메시지가 사용자의 메일 앱으로 옮겨집니다. 이
                  사이트의 서버에는 저장되지 않으며, 메일 앱에서 직접 전송해야
                  문의가 보내집니다. 이 방식은 짧은 메시지에 맞춰져 있어, 내용이
                  길면 메일 앱이나 브라우저에 따라 본문 일부가 잘리거나 메일 앱이
                  열리지 않을 수 있습니다. 보내기 전에 메일 앱에 옮겨진 내용을
                  확인하고, 잘렸다면 &lsquo;내용 복사&rsquo;로 복사해 붙여 넣어
                  주세요. 자세한 내용은{" "}
                  <Link href="/privacy" className={LINK_CLASS}>
                    개인정보처리방침
                  </Link>
                  에 있습니다.
                </p>

                {copyControls}

                <Button
                  type="submit"
                  className="w-full bg-primary text-court-ink"
                  disabled={
                    !formData.name ||
                    !formData.email ||
                    !formData.subject ||
                    !formData.message
                  }
                >
                  <Send className="w-4 h-4 mr-2" aria-hidden="true" />
                  메일 앱에서 보내기
                </Button>
              </form>
            )}
          </CardContent>
        </Card>

        {/* Contact Information */}
        <div className="space-y-6">
          <Card className="bg-card border-white/10">
            <CardHeader>
              <h2 className={HEADING_CLASS}>연락처 정보</h2>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-primary" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">이메일 문의</h3>
                  <p className="text-foreground">{CONTACT_EMAIL}</p>
                  <p className="text-muted-foreground text-sm">
                    이메일이 유일한 문의 창구입니다. 답변까지 시간이 걸릴 수
                    있습니다.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-card border-white/10">
            <CardHeader>
              <h2 className={HEADING_CLASS}>자주 묻는 질문</h2>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h3 className="font-semibold text-foreground mb-2">
                  NTRP 테스트는 공식 등급인가요?
                </h3>
                <p className="text-muted-foreground text-sm">
                  아니요. 15개 질문으로 현재 경기 수준을 돌아보는 비공식 자가
                  진단이며, 공식 NTRP 등급이나 코치의 현장 평가를 대체하지
                  않습니다. 공식 등급은 USTA가 리그·대회 결과로 산출하거나
                  USTA의 자가평가 절차를 거쳐 부여합니다(
                  <a
                    href="https://www.usta.com/en/home/play/adult-tennis/programs/national/usta-ntrp-ratings-faqs.html"
                    className={LINK_CLASS}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    USTA NTRP 등급 안내, 영문
                  </a>
                  ).
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">
                  도구를 쓰려면 가입하거나 결제해야 하나요?
                </h3>
                <p className="text-muted-foreground text-sm">
                  아니요. 사이트에는 회원가입과 결제 기능이 없고, 도구는 무료로
                  쓸 수 있습니다. 기록을 저장하는 도구(NTRP 테스트 결과, 테니스
                  경기 기록장, 테니스 목표 설정, 테니스 용어 사전 즐겨찾기)는 그
                  기록을 서버가 아니라 이용자의 브라우저에만 저장하므로, 브라우저
                  데이터를 지우거나 다른 기기로 바꾸면 보이지 않습니다. 나머지
                  도구는 입력값을 저장하지 않거나, 결과 화면으로 넘길 값만 탭을
                  닫으면 지워지는 임시 저장소에 잠시 둡니다.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">
                  부상 위험도 평가 결과를 신뢰할 수 있나요?
                </h3>
                <p className="text-muted-foreground text-sm">
                  평가 결과는 참고용 자가 점검이며 진단이 아닙니다. 실제 부상이
                  의심되면 반드시 의료진과 상담하시기 바랍니다.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-foreground mb-2">
                  동호인과 이야기를 나눌 곳이 있나요?
                </h3>
                <p className="text-muted-foreground text-sm">
                  사이트에는 게시판이나 댓글이 없습니다. 사이트에 있는 네이버 카페
                  링크는 네이버에서 운영되는 별도 서비스인 네이버 카페로 이어지며,
                  카페 이용은 네이버와 카페의 규칙을 따릅니다.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-primary/10 border-primary/20">
            <CardContent className="p-6 text-center">
              <h2 className="text-lg font-semibold text-foreground mb-2">
                운영 안내
              </h2>
              <p className="text-muted-foreground text-sm mb-4">
                TennisFriends는 온라인 테니스 콘텐츠·도구 사이트로, 별도의
                오프라인 상담 창구는 운영하지 않습니다. 모든 문의는 이메일로
                접수해 주세요.
              </p>
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-card border border-white/10 px-4 py-2 text-sm text-foreground hover:bg-card/80 transition-colors"
              >
                <Mail className="w-4 h-4" aria-hidden="true" />
                {CONTACT_EMAIL}
              </a>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
