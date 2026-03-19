"use client";

import { useState } from "react";

type TemplateType = "application" | "business-plan" | "floor-plan";

const templateInfo: Record<TemplateType, { title: string; description: string; icon: string }> = {
  application: {
    title: "認定申請書",
    description: "家庭的保育事業の認定を申請するための基本書類です。",
    icon: "📄",
  },
  "business-plan": {
    title: "事業計画書",
    description: "保育方針・運営計画・収支計画をまとめた書類です。",
    icon: "📊",
  },
  "floor-plan": {
    title: "施設平面図テンプレート",
    description: "自宅の保育スペースの配置を示す図面の雛形です。",
    icon: "🏗️",
  },
};

export default function TemplatesPage() {
  const [selectedTemplate, setSelectedTemplate] = useState<TemplateType | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    address: "",
    phone: "",
    email: "",
    qualification: "",
    qualificationYear: "",
    experience: "",
    municipality: "",
    childCapacity: "3",
    startDate: "",
    philosophy: "",
  });

  function updateField(field: string, value: string) {
    setFormData((prev) => ({ ...prev, [field]: value }));
  }

  function generatePreview(): string {
    if (selectedTemplate === "application") {
      return `
家庭的保育事業 認定申請書
━━━━━━━━━━━━━━━━━━━━━━━

申請日: ${new Date().toLocaleDateString("ja-JP")}

■ 申請者情報
氏名: ${formData.name || "（未入力）"}
住所: ${formData.address || "（未入力）"}
電話番号: ${formData.phone || "（未入力）"}
メールアドレス: ${formData.email || "（未入力）"}

■ 資格情報
保育士登録番号: ${formData.qualification || "（未入力）"}
資格取得年: ${formData.qualificationYear || "（未入力）"}
保育経験年数: ${formData.experience || "（未入力）"}年

■ 事業概要
実施場所: ${formData.address || "（未入力）"}
定員: ${formData.childCapacity}名
事業開始予定日: ${formData.startDate || "（未入力）"}

■ 保育方針
${formData.philosophy || "（未入力）"}

━━━━━━━━━━━━━━━━━━━━━━━
※ これは参考用テンプレートです。
  提出前に必ず自治体の保育課に確認してください。
      `.trim();
    }

    if (selectedTemplate === "business-plan") {
      return `
家庭的保育事業 事業計画書
━━━━━━━━━━━━━━━━━━━━━━━

■ 事業者情報
事業者名: ${formData.name || "（未入力）"}
所在地: ${formData.address || "（未入力）"}

■ 事業の目的
地域の保育ニーズに応え、少人数制の家庭的な環境で
質の高い保育を提供する。

■ 保育方針
${formData.philosophy || "（未入力）"}

■ 運営計画
・定員: ${formData.childCapacity}名（0〜3歳児）
・保育時間: 8:00〜18:00（月〜金）
・開始予定日: ${formData.startDate || "（未入力）"}

■ 収支計画（月額概算）
【収入】
  自治体補助金: 約${(Number(formData.childCapacity) * 190000).toLocaleString()}円
  （${formData.childCapacity}名 × 約190,000円）

【支出】
  食材費: 約${(Number(formData.childCapacity) * 8000).toLocaleString()}円
  消耗品費: 約${(Number(formData.childCapacity) * 5000).toLocaleString()}円
  光熱費増分: 約10,000円
  保険料: 約3,000円
  その他: 約10,000円

【手取り月収見込み】
  約${(Number(formData.childCapacity) * 190000 - Number(formData.childCapacity) * 13000 - 23000).toLocaleString()}円

━━━━━━━━━━━━━━━━━━━━━━━
※ これは参考用テンプレートです。
  提出前に必ず自治体の保育課に確認してください。
      `.trim();
    }

    return `
施設平面図テンプレート
━━━━━━━━━━━━━━━━━━━━━━━

所在地: ${formData.address || "（未入力）"}

以下のスペースを図面に記載してください:

□ 保育室（${(Number(formData.childCapacity) * 3.3).toFixed(1)}㎡以上）
  - 子ども1人あたり3.3㎡が必要

□ 調理場
  - 給食提供の場合

□ トイレ
  - 補助便座の設置位置

□ 手洗い場
  - 子どもが使える高さ

□ 午睡スペース
  - 布団を敷くスペース

□ 避難経路
  - 2方向以上の避難経路

□ 玄関・送迎スペース
  - 保護者の出入り動線

━━━━━━━━━━━━━━━━━━━━━━━
※ これは参考用テンプレートです。
  自治体指定の書式がある場合はそちらをご使用ください。
    `.trim();
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-2">📝 書類テンプレート</h1>
      <p className="text-gray-500 mb-6">
        プロフィール情報を入力するだけで、申請書類の下書きを自動生成します。
      </p>

      {/* Template selector */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6">
        {(Object.entries(templateInfo) as [TemplateType, typeof templateInfo[TemplateType]][]).map(
          ([key, info]) => (
            <button
              key={key}
              onClick={() => setSelectedTemplate(key)}
              className={`p-4 rounded-xl border text-left transition-all ${
                selectedTemplate === key
                  ? "border-primary bg-primary/5 shadow-sm"
                  : "border-gray-100 bg-white hover:border-gray-300"
              }`}
            >
              <div className="text-2xl mb-2">{info.icon}</div>
              <p className="font-medium text-sm">{info.title}</p>
              <p className="text-xs text-gray-400 mt-1">{info.description}</p>
            </button>
          )
        )}
      </div>

      {selectedTemplate && (
        <>
          {/* Input form */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 mb-6">
            <h3 className="font-bold mb-4">情報を入力してください</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">氏名</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => updateField("name", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  placeholder="山田 花子"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">電話番号</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => updateField("phone", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  placeholder="090-1234-5678"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-gray-500 mb-1">住所</label>
                <input
                  type="text"
                  value={formData.address}
                  onChange={(e) => updateField("address", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  placeholder="東京都世田谷区..."
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">メールアドレス</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => updateField("email", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  placeholder="hanako@example.com"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">保育士登録番号</label>
                <input
                  type="text"
                  value={formData.qualification}
                  onChange={(e) => updateField("qualification", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  placeholder="第12345号"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">資格取得年</label>
                <input
                  type="text"
                  value={formData.qualificationYear}
                  onChange={(e) => updateField("qualificationYear", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  placeholder="2005年"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">保育経験年数</label>
                <input
                  type="text"
                  value={formData.experience}
                  onChange={(e) => updateField("experience", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  placeholder="15"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">定員</label>
                <select
                  value={formData.childCapacity}
                  onChange={(e) => updateField("childCapacity", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                >
                  {[1, 2, 3, 4, 5].map((n) => (
                    <option key={n} value={n}>{n}名</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">事業開始予定日</label>
                <input
                  type="date"
                  value={formData.startDate}
                  onChange={(e) => updateField("startDate", e.target.value)}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-xs font-medium text-gray-500 mb-1">保育方針</label>
                <textarea
                  value={formData.philosophy}
                  onChange={(e) => updateField("philosophy", e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary/30"
                  placeholder="子ども一人ひとりの個性を大切に、家庭的な雰囲気の中で..."
                />
              </div>
            </div>
          </div>

          {/* Preview */}
          <div className="bg-white rounded-2xl p-6 border border-gray-100 mb-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold">
                {templateInfo[selectedTemplate].icon} {templateInfo[selectedTemplate].title} プレビュー
              </h3>
            </div>
            <pre className="bg-gray-50 rounded-xl p-4 text-sm text-gray-700 whitespace-pre-wrap font-mono overflow-x-auto">
              {generatePreview()}
            </pre>
          </div>

          {/* Disclaimer */}
          <div className="bg-amber-50 rounded-xl p-4">
            <p className="text-xs text-amber-800">
              ⚠️ これは参考用テンプレートです。法的書類の作成は行政書士等の専門家にご相談ください。
              提出前に必ず自治体の保育課に書式を確認してください。
            </p>
          </div>
        </>
      )}
    </div>
  );
}
