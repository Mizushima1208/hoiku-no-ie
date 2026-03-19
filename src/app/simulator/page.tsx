"use client";

import { useState, useMemo } from "react";
import MunicipalitySelector from "@/components/MunicipalitySelector";
import { findMunicipality } from "@/data/municipalities";

const AVERAGE_FACILITY_SALARY = 270000; // 施設保育士の平均月給
const MONTHLY_EXPENSES_BASE = 30000; // 固定経費（保険・光熱費増分等）
const MONTHLY_EXPENSES_PER_CHILD = 15000; // 子ども1人あたり変動費（食材費・消耗品等）

export default function SimulatorPage() {
  const [prefCode, setPrefCode] = useState("");
  const [muniCode, setMuniCode] = useState("");
  const [childCount, setChildCount] = useState(3);
  const [daysPerWeek, setDaysPerWeek] = useState(5);

  const result = muniCode ? findMunicipality(muniCode) : null;

  const simulation = useMemo(() => {
    if (!result) return null;

    const subsidy = result.municipality.subsidyPerChild;
    const weekRatio = daysPerWeek / 5;
    const monthlySubsidy = Math.round(subsidy * childCount * weekRatio);
    const monthlyExpenses = MONTHLY_EXPENSES_BASE + MONTHLY_EXPENSES_PER_CHILD * childCount;
    const monthlyIncome = monthlySubsidy - monthlyExpenses;
    const annualIncome = monthlyIncome * 12;

    return {
      monthlySubsidy,
      monthlyExpenses,
      monthlyIncome,
      annualIncome,
      comparisonFacilitySalary: AVERAGE_FACILITY_SALARY,
    };
  }, [result, childCount, daysPerWeek]);

  function formatYen(amount: number) {
    return amount.toLocaleString("ja-JP") + "円";
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-2">💰 収入シミュレーター</h1>
      <p className="text-gray-500 mb-6">
        預かる子どもの人数と自治体を選ぶだけで、月収の見込みを計算できます。
      </p>

      <div className="bg-white rounded-2xl p-6 border border-gray-100 mb-6">
        <MunicipalitySelector
          selectedPrefecture={prefCode}
          selectedMunicipality={muniCode}
          onPrefectureChange={setPrefCode}
          onMunicipalityChange={setMuniCode}
        />

        {result && (
          <div className="mt-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                預かる子どもの人数: <span className="text-primary font-bold">{childCount}人</span>
              </label>
              <input
                type="range"
                min={1}
                max={result.municipality.maxChildren}
                value={childCount}
                onChange={(e) => setChildCount(Number(e.target.value))}
                className="w-full accent-primary"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>1人</span>
                <span>{result.municipality.maxChildren}人</span>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                週あたり保育日数: <span className="text-primary font-bold">{daysPerWeek}日</span>
              </label>
              <input
                type="range"
                min={3}
                max={6}
                value={daysPerWeek}
                onChange={(e) => setDaysPerWeek(Number(e.target.value))}
                className="w-full accent-primary"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>3日</span>
                <span>6日</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {simulation && (
        <>
          {/* Result cards */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-primary text-white rounded-2xl p-6 text-center">
              <p className="text-sm opacity-80 mb-1">月収（手取り目安）</p>
              <p className="text-3xl font-bold">{formatYen(simulation.monthlyIncome)}</p>
            </div>
            <div className="bg-white rounded-2xl p-6 text-center border border-gray-100">
              <p className="text-sm text-gray-500 mb-1">年収（手取り目安）</p>
              <p className="text-3xl font-bold text-primary">{formatYen(simulation.annualIncome)}</p>
            </div>
          </div>

          {/* Breakdown */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 mb-6">
            <h3 className="font-bold mb-4">内訳</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">補助金収入（月額）</span>
                <span className="font-medium text-primary">+ {formatYen(simulation.monthlySubsidy)}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600">経費（保険・食材費等）</span>
                <span className="font-medium text-red-500">- {formatYen(simulation.monthlyExpenses)}</span>
              </div>
              <hr className="border-gray-100" />
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium">手取り月収</span>
                <span className="font-bold text-lg">{formatYen(simulation.monthlyIncome)}</span>
              </div>
            </div>
          </div>

          {/* Comparison */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 mb-6">
            <h3 className="font-bold mb-4">施設保育士との比較</h3>
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">保育ママ（あなた）</span>
                  <span className="font-medium">{formatYen(simulation.monthlyIncome)}</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-4">
                  <div
                    className="bg-primary rounded-full h-4 transition-all"
                    style={{
                      width: `${Math.min(100, (simulation.monthlyIncome / Math.max(simulation.monthlyIncome, simulation.comparisonFacilitySalary)) * 100)}%`,
                    }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-600">施設保育士（平均）</span>
                  <span className="font-medium">{formatYen(simulation.comparisonFacilitySalary)}</span>
                </div>
                <div className="w-full bg-gray-100 rounded-full h-4">
                  <div
                    className="bg-gray-300 rounded-full h-4"
                    style={{
                      width: `${Math.min(100, (simulation.comparisonFacilitySalary / Math.max(simulation.monthlyIncome, simulation.comparisonFacilitySalary)) * 100)}%`,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="bg-amber-50 rounded-xl p-4">
            <p className="text-xs text-amber-800">
              ⚠️ この試算は概算であり、実際の収入を保証するものではありません。
              補助金額は自治体・子どもの年齢・保育時間によって異なります。
              正確な金額は自治体の保育課にご確認ください。
            </p>
          </div>
        </>
      )}
    </div>
  );
}
