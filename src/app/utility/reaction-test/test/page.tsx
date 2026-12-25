'use client';

import React, { useState, useCallback, useEffect, useRef } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import {ArrowLeft, RotateCcw, Trophy, Target, Clock, AlertTriangle, Info} from 'lucide-react';

type GameState = 'waiting' | 'ready' | 'active' | 'clicked' | 'result' | 'finished';
type Difficulty = 'easy' | 'medium' | 'hard';

// 난이도는 빨간 화면이 초록으로 바뀌기까지의 대기 시간 범위(ms)만 바꿉니다.
const getDelayRange = (diff: Difficulty) => ({
  maxDelay: diff === 'easy' ? 3000 : diff === 'medium' ? 2000 : 1500,
  minDelay: diff === 'easy' ? 1000 : diff === 'medium' ? 800 : 600,
});

interface TestResult {
  reactionTime: number;
  timestamp: number;
  accuracy: boolean;
}

export default function ReactionTestGame() {
  const [gameState, setGameState] = useState<GameState>('waiting');
  const [startTime, setStartTime] = useState<number>(0);
  const [reactionTime, setReactionTime] = useState<number>(0);
  const [results, setResults] = useState<TestResult[]>([]);
  const [currentRound, setCurrentRound] = useState(0);
  const [totalRounds] = useState(10);
  const [difficulty, setDifficulty] = useState<Difficulty>('easy');
  const [isEarlyClick, setIsEarlyClick] = useState(false);

  // 타이머 콜백은 예약 당시의 state 값을 기억하므로, 현재 상태는 ref로 확인합니다.
  // (이전 코드는 콜백 안에서 오래된 gameState를 비교해 화면이 초록색으로 바뀌지 않았습니다.)
  const gameStateRef = useRef<GameState>('waiting');
  const signalTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const changeState = useCallback((next: GameState) => {
    gameStateRef.current = next;
    setGameState(next);
  }, []);

  const clearSignalTimer = useCallback(() => {
    if (signalTimerRef.current) {
      clearTimeout(signalTimerRef.current);
      signalTimerRef.current = null;
    }
  }, []);

  useEffect(() => clearSignalTimer, [clearSignalTimer]);

  const startTest = useCallback((diff: Difficulty = difficulty) => {
    const { maxDelay, minDelay } = getDelayRange(diff);
    changeState('ready');
    setIsEarlyClick(false);
    const delay = Math.random() * (maxDelay - minDelay) + minDelay;

    clearSignalTimer();
    signalTimerRef.current = setTimeout(() => {
      signalTimerRef.current = null;
      if (gameStateRef.current === 'ready') {
        setStartTime(Date.now());
        changeState('active');
      }
    }, delay);
  }, [difficulty, changeState, clearSignalTimer]);

  const handleClick = useCallback(() => {
    if (gameState === 'ready') {
      // 너무 일찍 클릭한 경우: 이번 회차 기록을 지우고 난이도 선택으로 돌아갑니다.
      clearSignalTimer();
      setIsEarlyClick(true);
      changeState('waiting');
      return;
    }

    if (gameState === 'active') {
      const endTime = Date.now();
      const time = endTime - startTime;
      setReactionTime(time);
      changeState('clicked');

      const newResult: TestResult = {
        reactionTime: time,
        timestamp: endTime,
        accuracy: time < 1000 // 1초 미만 기록만 평균·최고 기록에 포함
      };

      setResults(prev => [...prev, newResult]);
      setCurrentRound(prev => prev + 1);

      // 다음 라운드 자동 시작 (1초 후)
      setTimeout(() => {
        if (currentRound + 1 < totalRounds) {
          startTest();
        } else {
          changeState('finished');
        }
      }, 1000);
    }
  }, [gameState, startTime, currentRound, totalRounds, startTest, changeState, clearSignalTimer]);

  const resetGame = () => {
    clearSignalTimer();
    changeState('waiting');
    setStartTime(0);
    setReactionTime(0);
    setResults([]);
    setCurrentRound(0);
    setIsEarlyClick(false);
  };

  const startNewGame = (selectedDifficulty: Difficulty) => {
    setDifficulty(selectedDifficulty);
    resetGame();
    setCurrentRound(0);
    setTimeout(() => startTest(selectedDifficulty), 500);
  };

  const getAverageReactionTime = () => {
    if (results.length === 0) return 0;
    const validResults = results.filter(r => r.accuracy);
    if (validResults.length === 0) return 0;
    return validResults.reduce((sum, r) => sum + r.reactionTime, 0) / validResults.length;
  };

  const getBestReactionTime = () => {
    const validResults = results.filter(r => r.accuracy);
    if (validResults.length === 0) return 0;
    return Math.min(...validResults.map(r => r.reactionTime));
  };

  // 표시 구간: 100ms 단위로 나눈 이 도구만의 구간입니다. 실력·건강 기준이 아닙니다.
  const getReactionGrade = (time: number) => {
    if (time < 200) return { grade: 'S', color: 'text-purple-600', bg: 'bg-purple-100' };
    if (time < 300) return { grade: 'A', color: 'text-green-600', bg: 'bg-green-100' };
    if (time < 400) return { grade: 'B', color: 'text-blue-600', bg: 'bg-blue-100' };
    if (time < 500) return { grade: 'C', color: 'text-yellow-600', bg: 'bg-yellow-100' };
    return { grade: 'D', color: 'text-red-600', bg: 'bg-red-100' };
  };

  const getDifficultyName = (diff: string) => {
    switch (diff) {
      case 'easy': return '쉬움';
      case 'medium': return '중간';
      case 'hard': return '어려움';
      default: return '쉬움';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-red-50 to-rose-50 dark:from-orange-950 dark:via-red-950 dark:to-rose-950">
      <div className="max-w-4xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link href="/utility/reaction-test" className="inline-flex items-center gap-2 text-orange-600 hover:text-orange-700 mb-4">
            <ArrowLeft className="w-4 h-4" />
            반응 속도 테스트로 돌아가기
          </Link>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            테니스 반응 속도 테스트
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            화면이 초록색으로 바뀌면 바로 클릭(또는 탭)하세요. 10회 기록과 평균을 보여 주며, 기록은 저장되지 않습니다.
          </p>
        </div>

        {/* Difficulty Selection */}
        {gameState === 'waiting' && (
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 mb-8">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Target className="w-5 h-5" />
                난이도 선택
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isEarlyClick && (
                <div className="mb-4 p-3 bg-red-100 dark:bg-red-900 rounded-lg">
                  <p className="text-red-800 dark:text-red-200 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4" />
                    초록색으로 바뀌기 전에 클릭해서 이번 기록이 지워졌습니다. 난이도를 골라 처음부터 다시 시작하세요.
                  </p>
                </div>
              )}
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                난이도는 빨간 화면에서 초록 화면으로 바뀌기까지 기다리는 시간의 범위만 다릅니다. 처음이라면 쉬움부터 해 보세요.
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <Button
                  onClick={() => startNewGame('easy')}
                  className="h-auto p-6 bg-green-500 hover:bg-green-600 text-white"
                >
                  <div className="text-center">
                    <div className="text-2xl font-bold mb-2">쉬움</div>
                    <div className="text-sm">1-3초 대기</div>
                    <div className="text-xs mt-1">처음 해 볼 때</div>
                  </div>
                </Button>
                <Button
                  onClick={() => startNewGame('medium')}
                  className="h-auto p-6 bg-yellow-500 hover:bg-yellow-600 text-white"
                >
                  <div className="text-center">
                    <div className="text-2xl font-bold mb-2">중간</div>
                    <div className="text-sm">0.8-2초 대기</div>
                    <div className="text-xs mt-1">대기 시간이 더 짧음</div>
                  </div>
                </Button>
                <Button
                  onClick={() => startNewGame('hard')}
                  className="h-auto p-6 bg-red-500 hover:bg-red-600 text-white"
                >
                  <div className="text-center">
                    <div className="text-2xl font-bold mb-2">어려움</div>
                    <div className="text-sm">0.6-1.5초 대기</div>
                    <div className="text-xs mt-1">대기 시간이 가장 짧음</div>
                  </div>
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Game Area */}
        {(gameState === 'ready' || gameState === 'active' || gameState === 'clicked') && (
          <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 mb-8">
            <CardContent className="p-8">
              {/* Progress */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    진행률 ({currentRound}/{totalRounds})
                  </span>
                  <Badge className="bg-orange-100 text-orange-800 dark:bg-orange-900 dark:text-orange-300">
                    {getDifficultyName(difficulty)} 모드
                  </Badge>
                </div>
                <Progress value={(currentRound / totalRounds) * 100} className="w-full" />
              </div>

              {/* Game Display */}
              <div className="text-center mb-8">
                <div
                  className={`w-64 h-64 mx-auto rounded-lg flex items-center justify-center text-2xl font-bold cursor-pointer transition-all duration-200 ${
                    gameState === 'ready'
                      ? 'bg-red-500 text-white animate-pulse'
                      : gameState === 'active'
                      ? 'bg-green-500 text-white hover:bg-green-600'
                      : gameState === 'clicked'
                      ? 'bg-blue-500 text-white'
                      : 'bg-gray-300 text-gray-600'
                  }`}
                  onClick={handleClick}
                >
                  {gameState === 'ready' && '기다리세요...'}
                  {gameState === 'active' && '지금 클릭!'}
                  {gameState === 'clicked' && `${reactionTime}ms`}
                </div>

                {isEarlyClick && (
                  <div className="mt-4 p-3 bg-red-100 dark:bg-red-900 rounded-lg">
                    <p className="text-red-800 dark:text-red-200 flex items-center gap-2">
                      <AlertTriangle className="w-4 h-4" />
                      너무 일찍 클릭했습니다! 화면이 초록색으로 변할 때까지 기다려주세요.
                    </p>
                  </div>
                )}

                {gameState === 'clicked' && !isEarlyClick && (
                  <div className="mt-4">
                    <Badge className={`${getReactionGrade(reactionTime).bg} ${getReactionGrade(reactionTime).color}`}>
                      표시 구간 {getReactionGrade(reactionTime).grade}
                    </Badge>
                    <p className="mt-2 text-xs text-gray-500 dark:text-gray-400">
                      S~D는 200ms 미만부터 100ms 단위로 나눈 이 도구만의 표시 구간이며, 실력이나 건강을 판정하는 기준이 아닙니다.
                    </p>
                  </div>
                )}
              </div>

              {/* Instructions */}
              <div className="bg-orange-50 dark:bg-orange-950 p-4 rounded-lg">
                <h3 className="font-bold text-orange-800 dark:text-orange-200 mb-2">게임 방법</h3>
                <ul className="text-sm text-orange-700 dark:text-orange-300 space-y-1">
                  <li>• 화면이 <strong>빨간색</strong>으로 바뀌면 준비하세요</li>
                  <li>• 화면이 <strong>초록색</strong>으로 변할 때 최대한 빠르게 클릭하세요</li>
                  <li>• 초록색이 되기 전에 클릭하면 이번 기록이 지워지고 난이도 선택 화면으로 돌아갑니다</li>
                  <li>• 총 {totalRounds}라운드를 진행합니다</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Results */}
        {gameState === 'finished' && (
          <div className="space-y-6">
            {/* Summary */}
            <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="w-5 h-5" />
                  테스트 결과
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-orange-600 mb-2">
                      {getAverageReactionTime().toFixed(0)}ms
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">평균 반응 시간 (1초 미만 기록만)</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600 mb-2">
                      {getBestReactionTime()}ms
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">가장 빠른 기록</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-600 mb-2">
                      {results.filter(r => r.accuracy).length}/{totalRounds}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-300">1초 미만 반응 횟수</div>
                  </div>
                </div>

                <div className="bg-gray-50 dark:bg-gray-700 p-4 rounded-lg">
                  <h4 className="font-bold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                    <Info className="w-4 h-4" />
                    기록 읽는 법
                  </h4>
                  <ul className="space-y-2 text-sm text-gray-700 dark:text-gray-300">
                    <li>• 이 숫자는 화면 색이 바뀐 뒤 클릭이 들어오기까지의 시간이며, 기기·브라우저·화면의 지연이 함께 들어갑니다.</li>
                    <li>• 다른 기기나 다른 사람의 기록과 비교하기보다, 같은 기기와 같은 난이도에서 내 기록끼리 비교하세요.</li>
                    <li>• 공을 보고 몸을 움직이는 코트 위 반응을 재는 테스트가 아니며, 실력이나 건강 상태를 판정하지 않습니다.</li>
                    <li>• 기록은 저장되지 않으니 필요하면 날짜, 기기, 난이도와 함께 적어 두세요.</li>
                    <li>
                      • 코트에서는 ITF 테니스 규칙 21조에 따라 서버가 리시버가 준비될 때까지 기다려야 하므로, 서브가 나오기 전에 준비 자세를 갖춰 두는 것이 먼저입니다.{' '}
                      <a
                        href="https://www.world.tennis/media/7221/2026-rules-of-tennis-english.pdf"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline"
                      >
                        ITF 2026 Rules of Tennis
                      </a>
                    </li>
                  </ul>
                </div>
              </CardContent>
            </Card>

            {/* Detailed Results */}
            <Card className="bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  상세 결과
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
                  {results.map((result, index) => (
                    <div key={index} className={`p-3 rounded-lg text-center ${
                      result.accuracy ? 'bg-green-50 dark:bg-green-950' : 'bg-red-50 dark:bg-red-950'
                    }`}>
                      <div className={`font-bold ${
                        result.accuracy ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'
                      }`}>
                        {result.reactionTime}ms
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">
                        {index + 1}번째
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Actions */}
            <div className="flex gap-4 justify-center">
              <Button onClick={resetGame} variant="outline">
                <RotateCcw className="w-4 h-4 mr-2" />
                다시 테스트하기
              </Button>
              <Button asChild className="bg-orange-500 hover:bg-orange-600"><Link href="/utility/reaction-test">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  안내 페이지로 돌아가기
                </Link></Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
