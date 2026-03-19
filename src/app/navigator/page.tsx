"use client";

import { useState } from "react";
import MunicipalitySelector from "@/components/MunicipalitySelector";
import { findMunicipality } from "@/data/municipalities";

export default function NavigatorPage() {
  const [prefCode, setPrefCode] = useState("");
  const [muniCode, setMuniCode] = useState("");
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());
  const [expandedStep, setExpandedStep] = useState<number | null>(null);

  const result = muniCode ? findMunicipality(muniCode) : null;
  const steps = result?.municipality.steps ?? [];
  const progress = steps.length > 0 ? (completedSteps.size / steps.length) * 100 : 0;

  function toggleStep(stepId: number) {
    setCompletedSteps((prev) => {
      const next = new Set(prev);
      if (next.has(stepId)) {
        next.delete(stepId);
      } else {
        next.add(stepId);
      }
      return next;
    });
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-2">📋 開業ナビゲーター</h1>
      <p className="text-gray-500 mb-6">
        自治体を選ぶだけで、保育ママ開業に必要な全ステップが表示されます。
      </p>

      <div className="bg-white rounded-2xl p-6 border border-gray-100 mb-6">
        <MunicipalitySelector
          selectedPrefecture={prefCode}
          selectedMunicipality={muniCode}
          onPrefectureChange={setPrefCode}
          onMunicipalityChange={setMuniCode}
        />
      </div>

      {result && (
        <>
          {/* Progress bar */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-700">
                進捗: {completedSteps.size} / {steps.length} ステップ完了
              </span>
              <span className="text-sm font-bold text-primary">
                {Math.round(progress)}%
              </span>
            </div>
            <div className="w-full bg-gray-100 rounded-full h-3">
              <div
                className="bg-primary rounded-full h-3 transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </div>
            {progress === 100 && (
              <div className="mt-4 text-center">
                <div className="text-4xl mb-2">🎉</div>
                <p className="font-bold text-primary">
                  全ステップ完了！おめでとうございます！
                </p>
              </div>
            )}
          </div>

          {/* Steps */}
          <div className="space-y-3">
            {steps.map((step) => {
              const isCompleted = completedSteps.has(step.id);
              const isExpanded = expandedStep === step.id;

              return (
                <div
                  key={step.id}
                  className={`bg-white rounded-xl border transition-all ${
                    isCompleted
                      ? "border-primary/30 bg-primary/5"
                      : "border-gray-100"
                  }`}
                >
                  <div className="flex items-start gap-3 p-4">
                    <button
                      onClick={() => toggleStep(step.id)}
                      className={`mt-0.5 w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                        isCompleted
                          ? "bg-primary border-primary text-white"
                          : "border-gray-300 hover:border-primary"
                      }`}
                      aria-label={isCompleted ? "完了を取り消す" : "完了にする"}
                    >
                      {isCompleted && (
                        <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                        </svg>
                      )}
                    </button>

                    <div className="flex-1 min-w-0">
                      <button
                        onClick={() => setExpandedStep(isExpanded ? null : step.id)}
                        className="w-full text-left"
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className={`font-medium ${
                              isCompleted ? "line-through text-gray-400" : ""
                            }`}
                          >
                            Step {step.id}: {step.title}
                          </span>
                          <svg
                            className={`w-5 h-5 text-gray-400 transition-transform ${
                              isExpanded ? "rotate-180" : ""
                            }`}
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                        <span className="text-xs text-gray-400">
                          目安: {step.estimatedDays}
                        </span>
                      </button>

                      {isExpanded && (
                        <div className="mt-3 space-y-3">
                          <p className="text-sm text-gray-600">{step.description}</p>

                          {step.documents.length > 0 && (
                            <div>
                              <p className="text-xs font-medium text-gray-500 mb-1">
                                必要書類:
                              </p>
                              <div className="flex flex-wrap gap-2">
                                {step.documents.map((doc) => (
                                  <span
                                    key={doc}
                                    className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-lg"
                                  >
                                    {doc}
                                  </span>
                                ))}
                              </div>
                            </div>
                          )}

                          <div className="bg-amber-50 rounded-lg p-3">
                            <p className="text-xs text-amber-800">
                              💡 {step.tips}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
