"use client";

import { useMemo, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { BookOpen, Search, Star, StarOff } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import RelatedUtilitiesSection from '@/components/RelatedUtilitiesSection';
import { tennisTerms } from '@/data/tennis-terms';
import { safeStorageGet, safeStorageSet } from '@/lib/safe-storage';

// 즐겨찾기는 이 브라우저의 localStorage에만 저장합니다(safe-storage 경유).
const FAVORITES_KEY = 'tennisfriends:dictionary-favorites:v1';
const favoriteListeners = new Set<() => void>();

function subscribeFavorites(listener: () => void) {
  favoriteListeners.add(listener);
  const onStorage = (event: StorageEvent) => {
    if (event.key === FAVORITES_KEY) listener();
  };
  window.addEventListener('storage', onStorage);
  return () => {
    favoriteListeners.delete(listener);
    window.removeEventListener('storage', onStorage);
  };
}

function parseFavorites(raw: string | null): string[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

// 용어 퀴즈 결과의 "사전에서 다시 보기" 링크는 ?q=용어 로 들어옵니다. 서버 렌더링 때는 빈 값입니다.
function subscribeNothing() {
  return () => {};
}

function readUrlQuery(): string {
  return (new URLSearchParams(window.location.search).get('q') ?? '').slice(0, 40);
}

const koreanNameOf = (termName: string) => termName.split(' (')[0].trim();
const termByKoreanName = new Map(tennisTerms.map((term) => [koreanNameOf(term.term), term]));
const FAVORITES_FILTER = '즐겨찾기';

export default function TennisDictionaryPage() {
  const urlQuery = useSyncExternalStore(subscribeNothing, readUrlQuery, () => '');
  const [typedQuery, setQuery] = useState<string | null>(null);
  const query = typedQuery ?? urlQuery;
  const [category, setCategory] = useState('전체');
  // 서버 렌더링과 하이드레이션 중에는 null이라 저장 목록은 브라우저에서만 읽습니다.
  const favoritesRaw = useSyncExternalStore(subscribeFavorites, () => safeStorageGet(FAVORITES_KEY), () => null);
  const favorites = useMemo(() => parseFavorites(favoritesRaw), [favoritesRaw]);
  const [saveFailed, setSaveFailed] = useState(false);

  const categories = useMemo(() => ['전체', ...Array.from(new Set(tennisTerms.map((term) => term.category))), FAVORITES_FILTER], []);

  const filteredTerms = useMemo(() => {
    return tennisTerms.filter((term) => {
      const matchQuery =
        query.trim() === '' ||
        term.term.toLowerCase().includes(query.toLowerCase()) ||
        term.definition.toLowerCase().includes(query.toLowerCase());
      const matchCategory =
        category === '전체' || (category === FAVORITES_FILTER ? favorites.includes(term.id) : term.category === category);
      return matchQuery && matchCategory;
    });
  }, [category, favorites, query]);

  const toggleFavorite = (id: string) => {
    const next = favorites.includes(id) ? favorites.filter((item) => item !== id) : [...favorites, id];
    const ok = safeStorageSet(FAVORITES_KEY, JSON.stringify(next));
    setSaveFailed(!ok);
    if (ok) favoriteListeners.forEach((listener) => listener());
  };

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,_#ecfdf5_0%,_#ffffff_34%,_#f8fafc_100%)]">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <section className="rounded-[32px] bg-gradient-to-r from-emerald-600 to-green-500 px-8 py-10 text-white shadow-xl">
          <Badge className="bg-white/15 text-white hover:bg-white/15">테니스 용어 사전</Badge>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">자주 헷갈리는 테니스 용어를 빠르게 찾기</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-emerald-50">
            경기 중 자주 듣는 표현과 기술 용어 {tennisTerms.length}개를 검색하거나 분류별로 골라 볼 수 있습니다.
            용어마다 뜻과 예문, 관련 용어를 보여 주며, 별표를 누른 용어는 이 브라우저에 즐겨찾기로 저장됩니다.
          </p>
        </section>

        <Card className="mt-8 border-slate-200 bg-white shadow-sm">
          <CardContent className="p-6">
            <div className="flex flex-col gap-4 md:flex-row md:items-center">
              <div className="relative flex-1">
                <Search aria-hidden="true" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="용어 또는 설명 검색" aria-label="용어 또는 설명 검색" className="pl-10" />
              </div>
              <div className="flex flex-wrap gap-2" role="group" aria-label="분류 고르기">
                {categories.map((item) => (
                  <Button key={item} type="button" variant={category === item ? 'default' : 'outline'} size="sm" aria-pressed={category === item} onClick={() => setCategory(item)}>
                    {item === FAVORITES_FILTER ? `즐겨찾기만 (${favorites.length})` : item}
                  </Button>
                ))}
              </div>
            </div>
            <p className="mt-4 text-sm text-slate-500">총 {tennisTerms.length}개 용어 중 {filteredTerms.length}개 표시</p>
            <p className="mt-2 text-sm text-slate-600">
              점수·서브 규칙은 국제테니스연맹(ITF)의 <a href="https://www.world.tennis/media/7221/2026-rules-of-tennis-english.pdf" target="_blank" rel="noopener noreferrer" className="font-semibold text-emerald-700 underline">2026 테니스 규칙(영문 PDF)</a>이 기준입니다. 예를 들어 6-6 타이브레이크는 7점을 먼저 따고 2점 차가 나야 끝나고(규칙 5), 서브가 네트·스트랩·밴드에 닿고 들어가거나 리시버가 준비되지 않았을 때 넣은 서브는 렛이라 그 서브만 다시 넣으며, 앞의 폴트는 지워지지 않습니다(규칙 22). 클럽 대회 규정이 따로 있으면 그쪽을 따르세요.
            </p>
            <p className="mt-2 text-sm text-slate-600">
              외운 용어를 확인하려면 <Link href="/utility/tennis-terms-quiz" className="font-semibold text-emerald-700 underline">테니스 용어 퀴즈</Link>를 풀어 보세요. 설명만 보고 용어를 맞히는 10문제이며, 새 문제 세트를 누르면 직전 세트에 없던 용어로 다시 뽑습니다.
            </p>
          </CardContent>
        </Card>

        <div className="mt-8 space-y-4">
          {filteredTerms.length === 0 ? (
            <Card className="border-dashed border-slate-300 bg-white">
              <CardContent className="p-10 text-center text-slate-600">
                {category === FAVORITES_FILTER && favorites.length === 0
                  ? '아직 즐겨찾기한 용어가 없습니다. 용어 카드의 별표를 눌러 추가하세요.'
                  : '검색 결과가 없습니다. 다른 키워드나 카테고리를 시도해 보세요.'}
              </CardContent>
            </Card>
          ) : (
            filteredTerms.map((term) => (
              <Card key={term.id} className="border-slate-200 bg-white shadow-sm">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h2 className="text-xl font-semibold text-slate-900">{term.term}</h2>
                        <Badge variant="outline">{term.category}</Badge>
                        <Badge variant="outline">{term.difficulty}</Badge>
                      </div>
                      <p className="mt-3 leading-7 text-slate-600">{term.definition}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => toggleFavorite(term.id)}
                        aria-pressed={favorites.includes(term.id)}
                        aria-label={favorites.includes(term.id) ? `${term.term} 즐겨찾기 해제` : `${term.term} 즐겨찾기 추가`}
                      >
                        {favorites.includes(term.id) ? <Star className="h-4 w-4 fill-amber-400 text-amber-400" /> : <StarOff className="h-4 w-4" />}
                      </Button>
                    </div>
                  </div>

                  {term.examples.length > 0 && (
                    <div className="mt-5">
                      <p className="text-sm font-semibold text-slate-900">예시</p>
                      <div className="mt-2 space-y-2">
                        {term.examples.map((example) => (
                          <div key={example} className="rounded-xl bg-slate-50 p-3 text-sm leading-6 text-slate-600">
                            {example}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {term.relatedTerms.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2">
                      {term.relatedTerms.map((related) =>
                        termByKoreanName.has(related) ? (
                          <button
                            key={related}
                            type="button"
                            onClick={() => {
                              setQuery(related);
                              setCategory('전체');
                              window.scrollTo({ top: 0, behavior: 'smooth' });
                            }}
                            aria-label={`관련 용어 ${related} 검색하기`}
                            className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 underline-offset-2 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
                          >
                            {related}
                          </button>
                        ) : (
                          <Badge key={related} className="bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
                            {related}
                          </Badge>
                        ),
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            ))
          )}
        </div>

        {saveFailed && (
          <p role="alert" className="mt-6 text-sm text-rose-600">이 브라우저가 저장소 사용을 막고 있어 즐겨찾기를 저장하지 못했습니다.</p>
        )}

        {favorites.length > 0 && (
          <Card className="mt-8 border-amber-200 bg-amber-50">
            <CardContent className="p-6">
              <div className="flex items-center gap-2">
                <BookOpen aria-hidden="true" className="h-5 w-5 text-amber-600" />
                <p className="font-semibold text-amber-900">즐겨찾기 용어</p>
              </div>
              <p className="mt-2 text-sm text-amber-900">이 기기의 이 브라우저에만 저장됩니다. 브라우저 데이터를 지우거나 다른 기기에서 열면 보이지 않습니다.</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {favorites.map((id) => {
                  const term = tennisTerms.find((item) => item.id === id);
                  return term ? <Badge key={id} variant="outline">{term.term}</Badge> : null;
                })}
              </div>
            </CardContent>
          </Card>
        )}

        <div className="mt-10">
          <RelatedUtilitiesSection currentUtilityId="tennis-dictionary" />
        </div>
      </div>
    </div>
  );
}
