"use client";

import { useState, useMemo } from "react";
import { checkItems } from "@/data/check-items";

type Answer = "yes" | "no" | null;

export default function SelfCheckPage() {
  const [answers, setAnswers] = useState<Record<string, Answer>>({});

  const categories = useMemo(() => {
    const map = new Map<string, typeof checkItems>();
    for (const item of checkItems) {
      const existing = map.get(item.category) ?? [];
      map.set(item.category, [...existing, item]);
    }
    return Array.from(map.entries());
  }, []);

  const totalAnswered = Object.values(answers).filter((a) => a !== null).length;
  const totalItems = checkItems.length;
  const requiredItems = checkItems.filter((item) => item.required);
  const requiredPassed = requiredItems.filter((item) => answers[item.id] === "yes").length;
  const requiredFailed = requiredItems.filter((item) => answers[item.id] === "no");
  const allRequiredAnswered = requiredItems.every((item) => answers[item.id] !== null && answers[item.id] !== undefined);
  const allPassed = allRequiredAnswered && requiredFailed.length === 0;

  function setAnswer(id: string, answer: Answer) {
    setAnswers((prev) => ({ ...prev, [id]: answer }));
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-2">🏠 自宅基準セルフチェック</h1>
      <p className="text-gray-500 mb-6">
        あなたの自宅が保育ママの認定基準を満たしているか確認できます。
      </p>

      {/* Progress */}
      <div className="bg-white rounded-2xl p-4 border border-gray-100 mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-600">
            回答済み: {totalAnswered} / {totalItems}
          </span>
          <span className="text-sm font-medium text-primary">
            必須項目: {requiredPassed} / {requiredItems.length} クリア
          </span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-2">
          <div
            className="bg-primary rounded-full h-2 transition-all"
            style={{ width: `${(totalAnswered / totalItems) * 100}%` }}
          />
        </div>
      </div>

      {/* Questions by category */}
      <div className="space-y-6">
        {categories.map(([category, items]) => (
          <div key={category}>
            <h2 className="font-bold text-lg mb-3 flex items-center gap-2">
              {category}
            </h2>
            <div className="space-y-3">
              {items.map((item) => {
                const answer = answers[item.id] ?? null;

                return (
                  <div
                    key={item.id}
                    className={`bg-white rounded-xl border p-4 transition-all ${
                      answer === "yes"
                        ? "border-green-200 bg-green-50/50"
                        : answer === "no" && item.required
                          ? "border-red-200 bg-red-50/50"
                          : "border-gray-100"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="flex-1">
                        <p className="text-sm font-medium mb-1">
                          {item.question}
                          {item.required && (
                            <span className="text-red-500 ml-1">*</span>
                          )}
                        </p>
                        <p className="text-xs text-gray-400">{item.helpText}</p>
                      </div>
                      <div className="flex gap-2 flex-shrink-0">
                        <button
                          onClick={() => setAnswer(item.id, answer === "yes" ? null : "yes")}
                          className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                            answer === "yes"
                              ? "bg-green-500 text-white"
                              : "bg-gray-100 text-gray-500 hover:bg-green-100"
                          }`}
                        >
                          はい
                        </button>
                        <button
                          onClick={() => setAnswer(item.id, answer === "no" ? null : "no")}
                          className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                            answer === "no"
                              ? "bg-red-500 text-white"
                              : "bg-gray-100 text-gray-500 hover:bg-red-100"
                          }`}
                        >
                          いいえ
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {/* Result */}
      {allRequiredAnswered && (
        <div className={`mt-8 rounded-2xl p-6 text-center ${
          allPassed ? "bg-green-50 border border-green-200" : "bg-amber-50 border border-amber-200"
        }`}>
          {allPassed ? (
            <>
              <div className="text-4xl mb-3">✅</div>
              <h3 className="text-xl font-bold text-green-700 mb-2">
                基準を満たしています！
              </h3>
              <p className="text-sm text-green-600">
                必須項目すべてクリアです。自治体への申請を進めましょう。
              </p>
            </>
          ) : (
            <>
              <div className="text-4xl mb-3">⚠️</div>
              <h3 className="text-xl font-bold text-amber-700 mb-2">
                以下の点を確認してください
              </h3>
              <div className="text-left mt-4 space-y-2">
                {requiredFailed.map((item) => (
                  <div key={item.id} className="bg-white rounded-lg p-3">
                    <p className="text-sm font-medium text-red-600">{item.question}</p>
                    <p className="text-xs text-gray-500 mt-1">{item.helpText}</p>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
