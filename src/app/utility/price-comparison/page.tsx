'use client';

import { useMemo, useState } from 'react';
import { Plus, Search, Trash2, TrendingDown } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

interface Offer {
  id: string;
  name: string;
  category: string;
  store: string;
  price: number;
  shipping: number;
  discount: number;
  quantity: number;
  note: string;
}

const MAX_WON = 100000000;
const MAX_QUANTITY = 100000;

function parseWon(value: string) {
  if (value.trim() === '') return 0;
  const number = Number(value);
  return Number.isFinite(number) ? number : NaN;
}

function isValidWon(value: number) {
  return Number.isFinite(value) && value >= 0 && value <= MAX_WON;
}

function parseQuantity(value: string) {
  if (value.trim() === '') return 1;
  const number = Number(value);
  return Number.isFinite(number) ? number : NaN;
}

function isValidQuantity(value: number) {
  return Number.isFinite(value) && value > 0 && value <= MAX_QUANTITY;
}

function finalPrice(offer: Offer) {
  return Math.max(0, offer.price + offer.shipping - offer.discount);
}

function unitPrice(offer: Offer) {
  return finalPrice(offer) / offer.quantity;
}

export default function PriceComparisonPage() {
  const [offers, setOffers] = useState<Offer[]>([]);
  const [name, setName] = useState('');
  const [category, setCategory] = useState('라켓');
  const [store, setStore] = useState('');
  const [price, setPrice] = useState('');
  const [shipping, setShipping] = useState('');
  const [discount, setDiscount] = useState('');
  const [quantity, setQuantity] = useState('');
  const [note, setNote] = useState('');
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [sort, setSort] = useState('final-asc');

  const priceValue = parseWon(price);
  const shippingValue = parseWon(shipping);
  const discountValue = parseWon(discount);
  const quantityValue = parseQuantity(quantity);
  const formValid =
    name.trim() !== '' &&
    store.trim() !== '' &&
    price.trim() !== '' &&
    priceValue > 0 &&
    isValidWon(priceValue) &&
    isValidWon(shippingValue) &&
    isValidWon(discountValue) &&
    isValidQuantity(quantityValue);

  const addOffer = () => {
    if (!formValid) return;
    setOffers((prev) => [
      ...prev,
      {
        id: `${Date.now()}-${prev.length}`,
        name: name.trim(),
        category,
        store: store.trim(),
        price: priceValue,
        shipping: shippingValue,
        discount: discountValue,
        quantity: quantityValue,
        note: note.trim(),
      },
    ]);
    setStore('');
    setPrice('');
    setShipping('');
    setDiscount('');
    setQuantity('');
    setNote('');
  };

  const removeOffer = (id: string) => {
    setOffers((prev) => prev.filter((offer) => offer.id !== id));
  };

  const visibleOffers = useMemo(() => {
    const filtered = offers.filter((offer) => {
      if (filter !== 'all' && offer.category !== filter) return false;
      if (query.trim()) {
        const lowerQuery = query.toLowerCase();
        return offer.name.toLowerCase().includes(lowerQuery) || offer.store.toLowerCase().includes(lowerQuery);
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      switch (sort) {
        case 'final-desc':
          return finalPrice(b) - finalPrice(a);
        case 'price-asc':
          return a.price - b.price;
        case 'unit-asc':
          return unitPrice(a) - unitPrice(b);
        default:
          return finalPrice(a) - finalPrice(b);
      }
    });
  }, [filter, offers, query, sort]);

  const finals = visibleOffers.map(finalPrice);
  const hasOffers = finals.length > 0;
  const minFinal = hasOffers ? Math.min(...finals) : 0;
  const maxFinal = hasOffers ? Math.max(...finals) : 0;
  const quantitiesDiffer = new Set(visibleOffers.map((offer) => offer.quantity)).size > 1;

  const formatPrice = (value: number) =>
    new Intl.NumberFormat('ko-KR', { style: 'currency', currency: 'KRW', maximumFractionDigits: 0 }).format(value);

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,_#f0fdf4_0%,_#ffffff_32%,_#f8fafc_100%)]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <section className="rounded-[32px] bg-gradient-to-r from-emerald-600 to-teal-500 px-8 py-10 text-white shadow-xl">
          <Badge className="bg-white/15 text-white hover:bg-white/15">가격 비교 계산기</Badge>
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">테니스 장비, 내가 찾은 가격을 최종가로 비교하기</h1>
          <p className="mt-4 max-w-3xl text-lg leading-8 text-emerald-50">
            판매처에서 직접 확인한 상품가, 배송비, 쿠폰·할인액을 입력하면 최종 결제 예상액을 계산해 낮은 순으로 줄 세웁니다.
            수량을 함께 넣으면 단위당 최종가도 계산해, 세트와 릴처럼 양이 다른 상품을 비교할 수 있습니다.
            이 도구는 쇼핑몰 가격을 불러오지 않으며, 화면에 보이는 숫자는 모두 직접 입력한 값입니다. 입력한 내용은 이 브라우저 화면에만 있고, 새로고침하면 사라집니다.
          </p>
        </section>

        <Card className="mt-8 border-slate-200 bg-white shadow-sm">
          <CardHeader><CardTitle>1. 확인한 가격 입력</CardTitle></CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <Label htmlFor="offer-name" className="mb-2 block">제품명</Label>
              <Input id="offer-name" value={name} onChange={(event) => setName(event.target.value)} placeholder="모델명과 사양까지 적기" />
            </div>
            <div>
              <Label className="mb-2 block">카테고리</Label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger aria-label="카테고리"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="라켓">라켓</SelectItem>
                  <SelectItem value="신발">신발</SelectItem>
                  <SelectItem value="스트링">스트링</SelectItem>
                  <SelectItem value="공">공</SelectItem>
                  <SelectItem value="기타">기타</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="offer-store" className="mb-2 block">판매처</Label>
              <Input id="offer-store" value={store} onChange={(event) => setStore(event.target.value)} placeholder="매장 또는 쇼핑몰 이름" />
            </div>
            <div>
              <Label htmlFor="offer-price" className="mb-2 block">상품가 (원)</Label>
              <Input id="offer-price" type="number" min="0" max={MAX_WON} value={price} onChange={(event) => setPrice(event.target.value)} placeholder="원 단위" />
            </div>
            <div>
              <Label htmlFor="offer-shipping" className="mb-2 block">배송비 (원)</Label>
              <Input id="offer-shipping" type="number" min="0" max={MAX_WON} value={shipping} onChange={(event) => setShipping(event.target.value)} placeholder="없으면 비워 두기" />
            </div>
            <div>
              <Label htmlFor="offer-discount" className="mb-2 block">쿠폰·추가 할인액 (원)</Label>
              <Input id="offer-discount" type="number" min="0" max={MAX_WON} value={discount} onChange={(event) => setDiscount(event.target.value)} placeholder="결제 시 실제로 빠지는 금액" />
            </div>
            <div>
              <Label htmlFor="offer-quantity" className="mb-2 block">수량 (같은 단위로)</Label>
              <Input id="offer-quantity" type="number" min="0" max={MAX_QUANTITY} step="any" value={quantity} onChange={(event) => setQuantity(event.target.value)} placeholder="비워 두면 1" />
            </div>
            <div>
              <Label htmlFor="offer-note" className="mb-2 block">메모</Label>
              <Input id="offer-note" value={note} onChange={(event) => setNote(event.target.value)} placeholder="스트링 작업비 포함 여부, 반품 조건, 확인한 날짜 등" />
            </div>
          </CardContent>
          <div className="flex flex-wrap items-center gap-3 px-6 pb-6">
            <Button type="button" onClick={addOffer} disabled={!formValid} className="bg-emerald-600 text-white hover:bg-emerald-700">
              <Plus className="mr-1 h-4 w-4" />
              비교 목록에 추가
            </Button>
            {!formValid && (
              <p className="text-sm text-slate-600">제품명, 판매처, 상품가(1원 이상)를 입력하세요. 금액은 0원~1억 원, 수량은 0보다 크고 10만 이하인 값만 계산합니다.</p>
            )}
          </div>
        </Card>

        <Card className="mt-6 border-slate-200 bg-white shadow-sm">
          <CardHeader><CardTitle>2. 목록 거르기와 정렬</CardTitle></CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-3">
            <div>
              <Label className="mb-2 block">카테고리</Label>
              <Select value={filter} onValueChange={setFilter}>
                <SelectTrigger aria-label="카테고리 거르기"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">전체</SelectItem>
                  <SelectItem value="라켓">라켓</SelectItem>
                  <SelectItem value="신발">신발</SelectItem>
                  <SelectItem value="스트링">스트링</SelectItem>
                  <SelectItem value="공">공</SelectItem>
                  <SelectItem value="기타">기타</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="offer-search" className="mb-2 block">검색</Label>
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input id="offer-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="제품명 또는 판매처" className="pl-10" />
              </div>
            </div>
            <div>
              <Label className="mb-2 block">정렬</Label>
              <Select value={sort} onValueChange={setSort}>
                <SelectTrigger aria-label="정렬"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="final-asc">최종가 낮은 순</SelectItem>
                  <SelectItem value="final-desc">최종가 높은 순</SelectItem>
                  <SelectItem value="price-asc">상품가 낮은 순</SelectItem>
                  <SelectItem value="unit-asc">단위당 최종가 낮은 순</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          <Card className="border-slate-200 bg-white shadow-sm"><CardContent className="p-5"><p className="text-sm text-slate-500">가장 낮은 최종가</p><p className="mt-2 text-2xl font-bold text-emerald-600">{hasOffers ? formatPrice(minFinal) : '-'}</p></CardContent></Card>
          <Card className="border-slate-200 bg-white shadow-sm"><CardContent className="p-5"><p className="text-sm text-slate-500">가장 높은 최종가와의 차이</p><p className="mt-2 text-2xl font-bold text-slate-900">{hasOffers ? formatPrice(maxFinal - minFinal) : '-'}</p></CardContent></Card>
          <Card className="border-slate-200 bg-white shadow-sm"><CardContent className="p-5"><p className="text-sm text-slate-500">비교 중인 항목</p><p className="mt-2 text-2xl font-bold text-slate-900">{visibleOffers.length}개</p></CardContent></Card>
        </div>

        <Card className="mt-6 border-slate-200 bg-white shadow-sm">
          <CardHeader><CardTitle>3. 비교 결과</CardTitle></CardHeader>
          <CardContent>
            {visibleOffers.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 p-10 text-center text-slate-600">
                아직 비교할 항목이 없습니다. 같은 제품을 두 곳 이상에서 확인했다면 위에서 하나씩 추가해 보세요.
              </div>
            ) : (
              <Table>
                <caption className="sr-only">직접 입력한 판매처별 최종 결제 예상액 비교</caption>
                <TableHeader>
                  <TableRow>
                    <TableHead scope="col">제품</TableHead>
                    <TableHead scope="col">판매처</TableHead>
                    <TableHead scope="col">상품가 + 배송비 − 할인액</TableHead>
                    <TableHead scope="col">최종 예상액</TableHead>
                    <TableHead scope="col">수량</TableHead>
                    <TableHead scope="col">단위당 최종가</TableHead>
                    <TableHead scope="col">메모</TableHead>
                    <TableHead scope="col">삭제</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {visibleOffers.map((offer) => {
                    const total = finalPrice(offer);
                    const isLowest = visibleOffers.length > 1 && total === minFinal;

                    return (
                      <TableRow key={offer.id}>
                        <TableCell>
                          <p className="font-medium text-slate-900">{offer.name}</p>
                          <p className="text-sm text-slate-500">{offer.category}</p>
                        </TableCell>
                        <TableCell>{offer.store}</TableCell>
                        <TableCell className="text-sm text-slate-600">
                          {formatPrice(offer.price)} + {formatPrice(offer.shipping)} − {formatPrice(offer.discount)}
                        </TableCell>
                        <TableCell>
                          <p className="font-semibold text-slate-900">{formatPrice(total)}</p>
                          {isLowest && (
                            <Badge className="mt-1 bg-emerald-100 text-emerald-700 hover:bg-emerald-100">
                              <TrendingDown className="mr-1 h-3 w-3" />
                              입력값 중 최저
                            </Badge>
                          )}
                        </TableCell>
                        <TableCell className="text-sm text-slate-600">{offer.quantity.toLocaleString('ko-KR')}</TableCell>
                        <TableCell className="text-sm text-slate-900">{formatPrice(unitPrice(offer))}</TableCell>
                        <TableCell className="max-w-xs text-sm text-slate-600">{offer.note || '-'}</TableCell>
                        <TableCell>
                          <Button type="button" variant="outline" size="sm" onClick={() => removeOffer(offer.id)} aria-label={`${offer.store}의 ${offer.name} 삭제`}>
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    );
                  })}
                </TableBody>
              </Table>
            )}
            <p className="mt-4 text-sm leading-6 text-slate-600">
              계산식: 최종 예상액 = 상품가 + 배송비 − 쿠폰·추가 할인액 (0원 아래로는 내려가지 않음). 단위당 최종가 = 최종 예상액 ÷ 수량 (원 단위로 반올림해 표시).
              &lsquo;입력값 중 최저&rsquo; 표시는 최종 예상액 기준이므로, 수량이 다른 항목끼리는 단위당 최종가로 비교하세요.
              {quantitiesDiffer && ' 지금 목록에는 수량이 다른 항목이 섞여 있습니다.'} 카드사 혜택, 적립금, 묶음 할인처럼 조건이 붙는 금액은 실제로 결제 금액에서 빠지는 경우에만 할인액에 넣는 편이 정확합니다.
            </p>
          </CardContent>
        </Card>

        <Card className="mt-6 border-slate-200 bg-slate-50">
          <CardHeader><CardTitle>최종가만큼 확인할 것</CardTitle></CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-3">
            <div><p className="font-semibold text-slate-900">같은 제품인지</p><p className="mt-2 text-sm leading-6 text-slate-600">라켓은 무게·그립 사이즈, 신발은 코트 종류와 사이즈, 스트링은 굵기와 길이까지 같아야 가격을 비교할 수 있습니다. 세트와 릴처럼 양이 다르면 판매처에 적힌 길이(m)나 개수를 같은 단위로 수량 칸에 넣고 단위당 최종가로 비교하세요. 사양이 다르면 메모에 적어 두세요.</p></div>
            <div><p className="font-semibold text-slate-900">포함 항목</p><p className="mt-2 text-sm leading-6 text-slate-600">라켓 가격에 스트링 작업비나 그립이 포함되는지는 판매처마다 다를 수 있습니다. 포함되지 않았다면 그 비용을 상품가나 메모에 반영하세요.</p></div>
            <div><p className="font-semibold text-slate-900">반품·교환 조건</p><p className="mt-2 text-sm leading-6 text-slate-600">신발처럼 사이즈가 중요한 장비는 몇천 원 차이보다 교환 가능 여부와 반송 비용이 더 클 수 있습니다. 결제 전에 판매처의 안내를 직접 확인하세요.</p></div>
          </CardContent>
        </Card>

        <Card className="mt-6 border-slate-200 bg-white shadow-sm">
          <CardHeader><CardTitle>결제 뒤 판매처와 해결되지 않을 때</CardTitle></CardHeader>
          <CardContent className="space-y-3 text-sm leading-6 text-slate-600">
            <p>
              법제처 찾기쉬운 생활법령정보의 인터넷 쇼핑몰 소비자분쟁 해결 안내는 먼저 판매자와 직접 협의해 보고, 상담이 필요하면 1372 소비자상담센터를 이용할 수 있다고 설명합니다.
              전화는 전국 어디서나 국번 없이 1372, 인터넷 상담은 공정거래위원회 소비자상담센터 홈페이지(www.ccn.go.kr)로 안내되어 있습니다.
            </p>
            <p>
              이 계산기의 목록은 새로고침하면 사라지니, 결제한 판매처의 가격·배송비·반품 안내는 캡처나 메모로 따로 남겨 두면 나중에 판매처와 이야기할 때 확인하기 쉽습니다.
            </p>
            <p className="text-xs text-slate-500">
              참고 자료:{' '}
              <a href="https://www.easylaw.go.kr/CSA/template/hwp/csm/835/4-2-1-14/parsed/content.view.html" target="_blank" rel="noopener noreferrer" className="underline">
                법제처 찾기쉬운 생활법령정보, 인터넷 쇼핑몰 소비자분쟁 해결
              </a>{' '}
              (2026-12-25 확인)
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
