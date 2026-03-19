"use client";

import { prefectures } from "@/data/municipalities";

type Props = {
  readonly selectedPrefecture: string;
  readonly selectedMunicipality: string;
  readonly onPrefectureChange: (code: string) => void;
  readonly onMunicipalityChange: (code: string) => void;
};

export default function MunicipalitySelector({
  selectedPrefecture,
  selectedMunicipality,
  onPrefectureChange,
  onMunicipalityChange,
}: Props) {
  const prefecture = prefectures.find((p) => p.code === selectedPrefecture);

  return (
    <div className="space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">
          都道府県
        </label>
        <select
          value={selectedPrefecture}
          onChange={(e) => {
            onPrefectureChange(e.target.value);
            onMunicipalityChange("");
          }}
          className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-base focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
        >
          <option value="">選択してください</option>
          {prefectures.map((pref) => (
            <option key={pref.code} value={pref.code}>
              {pref.name}
            </option>
          ))}
        </select>
      </div>

      {prefecture && (
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            市区町村
          </label>
          <select
            value={selectedMunicipality}
            onChange={(e) => onMunicipalityChange(e.target.value)}
            className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-base focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
          >
            <option value="">選択してください</option>
            {prefecture.municipalities.map((muni) => (
              <option key={muni.code} value={muni.code}>
                {muni.name}
              </option>
            ))}
          </select>
        </div>
      )}
    </div>
  );
}
