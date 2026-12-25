'use client';

import { useMemo, useState, useSyncExternalStore } from 'react';
import { Calendar, MapPin, Trash2, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { deleteMatchRecord, parseMatchRecords, readMatchRecordsRaw, subscribeMatchRecords } from '@/lib/match-records';

const COURT_LABELS: Record<string, string> = { hard: '하드', clay: '클레이', grass: '잔디', carpet: '카펫' };
const WEATHER_LABELS: Record<string, string> = { sunny: '맑음', cloudy: '흐림', rainy: '비', windy: '바람' };
const RESULT_LABELS: Record<string, string> = { win: '승', loss: '패', draw: '승패 미정' };
const RESULT_STYLES: Record<string, string> = {
  win: 'bg-emerald-100 text-emerald-700',
  loss: 'bg-rose-100 text-rose-700',
  draw: 'bg-slate-100 text-slate-700',
};

export default function SavedMatchRecords({ emptyText = '아직 이 브라우저에 저장된 경기 기록이 없습니다.' }: { emptyText?: string }) {
  // undefined on the server and during hydration, so the list only renders in the browser.
  const raw = useSyncExternalStore(subscribeMatchRecords, readMatchRecordsRaw, () => undefined);
  const records = useMemo(() => (raw === undefined ? null : parseMatchRecords(raw)), [raw]);
  const [deleteFailed, setDeleteFailed] = useState(false);

  const handleDelete = (id: string) => {
    setDeleteFailed(deleteMatchRecord(id) === null);
  };

  if (records === null) return null;

  return (
    <div className="space-y-4">
      <p className="text-sm leading-6 text-slate-600 dark:text-gray-300">
        기록은 이 기기의 이 브라우저에만 저장되고 서버로 보내지 않습니다. 브라우저 데이터를 지우거나 다른 기기·브라우저에서 열면 보이지 않습니다.
      </p>
      {deleteFailed && (
        <p role="alert" className="text-sm text-rose-600">이 브라우저가 저장소 쓰기를 막아 기록을 지우지 못했습니다.</p>
      )}
      {records.length === 0 ? (
        <p className="text-sm text-slate-500 dark:text-gray-400">{emptyText}</p>
      ) : (
        <ul className="space-y-3">
          {records.map((record) => {
            const score = record.sets.map((set) => `${set.myScore}-${set.opponentScore}`).join(', ');
            return (
              <li key={record.id}>
                <Card className="border-slate-200 bg-white shadow-sm dark:border-gray-700 dark:bg-gray-800">
                  <CardContent className="p-5">
                    <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
                      <div className="flex flex-wrap items-center gap-3 text-sm text-slate-500 dark:text-gray-400">
                        <span className="flex items-center gap-1"><Calendar className="h-4 w-4" />{record.date}</span>
                        <span className="flex items-center gap-1"><Users className="h-4 w-4" />vs {record.opponent || '상대 미입력'}</span>
                        {record.courtType && (
                          <span className="flex items-center gap-1"><MapPin className="h-4 w-4" />{COURT_LABELS[record.courtType] ?? record.courtType}</span>
                        )}
                        {record.weather && <span>{WEATHER_LABELS[record.weather] ?? record.weather}</span>}
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`rounded-full px-3 py-1 text-sm font-medium ${RESULT_STYLES[record.result]}`}>
                          {score} {RESULT_LABELS[record.result]}
                        </span>
                        <Button variant="outline" size="sm" onClick={() => handleDelete(record.id)} aria-label={`${record.date} ${record.opponent} 기록 삭제`}>
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                    {record.notes && (
                      <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-gray-300"><span className="font-semibold text-slate-900 dark:text-white">메모</span> {record.notes}</p>
                    )}
                    {record.improvementPoints.length > 0 && (
                      <p className="mt-2 text-sm text-slate-600 dark:text-gray-300"><span className="font-semibold text-slate-900 dark:text-white">개선 포인트</span> {record.improvementPoints.join(', ')}</p>
                    )}
                  </CardContent>
                </Card>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
