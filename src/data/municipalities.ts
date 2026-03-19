import { Prefecture } from "@/types";

const commonSteps = [
  {
    id: 1,
    title: "保育士資格の確認",
    description: "保育士証のコピーを準備します。紛失した場合は都道府県の保育士登録機関に再発行を依頼してください。",
    estimatedDays: "1〜7日",
    documents: ["保育士証（コピー）"],
    tips: "保育士証の再発行には2〜4週間かかることがあります。早めに確認しましょう。",
  },
  {
    id: 2,
    title: "自治体への事前相談",
    description: "お住まいの市区町村の保育課に「家庭的保育事業を始めたい」と相談します。",
    estimatedDays: "1日",
    documents: [],
    tips: "電話でOK。「保育ママ制度」で通じない場合は「家庭的保育事業」と伝えてください。",
  },
  {
    id: 3,
    title: "研修の受講",
    description: "自治体が実施する家庭的保育者研修（基礎研修）を受講します。",
    estimatedDays: "1〜3ヶ月（開催時期による）",
    documents: ["研修修了証"],
    tips: "研修は年1〜2回の自治体が多いです。次の開催日を早めに確認しましょう。",
  },
  {
    id: 4,
    title: "自宅の環境整備",
    description: "保育スペースの確保、安全対策、衛生設備の整備を行います。",
    estimatedDays: "2〜4週間",
    documents: ["施設平面図"],
    tips: "保育専用スペースは9.9㎡以上（子ども3人の場合）が目安です。",
  },
  {
    id: 5,
    title: "必要書類の準備",
    description: "申請に必要な書類一式を準備します。",
    estimatedDays: "1〜2週間",
    documents: ["認定申請書", "事業計画書", "施設平面図", "資格証明書コピー", "健康診断書", "履歴書"],
    tips: "健康診断書は3ヶ月以内のものが必要です。",
  },
  {
    id: 6,
    title: "認定申請の提出",
    description: "書類一式を自治体の保育課に提出します。",
    estimatedDays: "1日",
    documents: [],
    tips: "不備がないか事前にチェックリストで確認してから提出しましょう。",
  },
  {
    id: 7,
    title: "自宅の実地調査",
    description: "自治体の担当者が自宅を訪問し、保育環境を確認します。",
    estimatedDays: "申請後2〜4週間",
    documents: [],
    tips: "調理場・トイレ・非常口・保育スペースが確認されます。日頃から整えておきましょう。",
  },
  {
    id: 8,
    title: "認定通知の受領",
    description: "審査を通過すると認定通知書が届きます。",
    estimatedDays: "実地調査後1〜2ヶ月",
    documents: ["認定通知書"],
    tips: "認定が下りたら開業届（税務署）の提出も忘れずに。",
  },
  {
    id: 9,
    title: "保険への加入",
    description: "賠償責任保険・傷害保険に加入します。",
    estimatedDays: "1〜2週間",
    documents: ["保険証券"],
    tips: "保育ママ向けの賠償責任保険は年間1〜3万円程度です。",
  },
  {
    id: 10,
    title: "開業届の提出・保育開始",
    description: "税務署に開業届を提出し、保育を開始します。",
    estimatedDays: "1日",
    documents: ["個人事業の開業届出書"],
    tips: "開業届は事業開始から1ヶ月以内に提出。青色申告承認申請も同時に出すと節税に有利です。",
  },
] as const;

export const prefectures: readonly Prefecture[] = [
  {
    code: "13",
    name: "東京都",
    municipalities: [
      {
        code: "13101",
        name: "千代田区",
        subsidyPerChild: 220000,
        maxChildren: 5,
        steps: commonSteps,
      },
      {
        code: "13102",
        name: "中央区",
        subsidyPerChild: 215000,
        maxChildren: 5,
        steps: commonSteps,
      },
      {
        code: "13103",
        name: "港区",
        subsidyPerChild: 230000,
        maxChildren: 5,
        steps: commonSteps,
      },
      {
        code: "13104",
        name: "新宿区",
        subsidyPerChild: 210000,
        maxChildren: 5,
        steps: commonSteps,
      },
      {
        code: "13113",
        name: "渋谷区",
        subsidyPerChild: 225000,
        maxChildren: 5,
        steps: commonSteps,
      },
      {
        code: "13116",
        name: "世田谷区",
        subsidyPerChild: 200000,
        maxChildren: 5,
        steps: commonSteps,
      },
      {
        code: "13120",
        name: "練馬区",
        subsidyPerChild: 195000,
        maxChildren: 5,
        steps: commonSteps,
      },
      {
        code: "13123",
        name: "足立区",
        subsidyPerChild: 190000,
        maxChildren: 5,
        steps: commonSteps,
      },
    ],
  },
  {
    code: "14",
    name: "神奈川県",
    municipalities: [
      {
        code: "14100",
        name: "横浜市",
        subsidyPerChild: 195000,
        maxChildren: 5,
        steps: commonSteps,
      },
      {
        code: "14130",
        name: "川崎市",
        subsidyPerChild: 190000,
        maxChildren: 5,
        steps: commonSteps,
      },
      {
        code: "14150",
        name: "相模原市",
        subsidyPerChild: 180000,
        maxChildren: 5,
        steps: commonSteps,
      },
    ],
  },
  {
    code: "11",
    name: "埼玉県",
    municipalities: [
      {
        code: "11100",
        name: "さいたま市",
        subsidyPerChild: 185000,
        maxChildren: 5,
        steps: commonSteps,
      },
      {
        code: "11203",
        name: "川口市",
        subsidyPerChild: 180000,
        maxChildren: 5,
        steps: commonSteps,
      },
    ],
  },
  {
    code: "12",
    name: "千葉県",
    municipalities: [
      {
        code: "12100",
        name: "千葉市",
        subsidyPerChild: 185000,
        maxChildren: 5,
        steps: commonSteps,
      },
      {
        code: "12204",
        name: "船橋市",
        subsidyPerChild: 180000,
        maxChildren: 5,
        steps: commonSteps,
      },
    ],
  },
  {
    code: "27",
    name: "大阪府",
    municipalities: [
      {
        code: "27100",
        name: "大阪市",
        subsidyPerChild: 190000,
        maxChildren: 5,
        steps: commonSteps,
      },
      {
        code: "27140",
        name: "堺市",
        subsidyPerChild: 180000,
        maxChildren: 5,
        steps: commonSteps,
      },
    ],
  },
  {
    code: "23",
    name: "愛知県",
    municipalities: [
      {
        code: "23100",
        name: "名古屋市",
        subsidyPerChild: 185000,
        maxChildren: 5,
        steps: commonSteps,
      },
    ],
  },
  {
    code: "40",
    name: "福岡県",
    municipalities: [
      {
        code: "40100",
        name: "福岡市",
        subsidyPerChild: 180000,
        maxChildren: 5,
        steps: commonSteps,
      },
      {
        code: "40130",
        name: "北九州市",
        subsidyPerChild: 175000,
        maxChildren: 5,
        steps: commonSteps,
      },
    ],
  },
];

export function findMunicipality(code: string) {
  for (const pref of prefectures) {
    const muni = pref.municipalities.find((m) => m.code === code);
    if (muni) return { prefecture: pref, municipality: muni };
  }
  return null;
}
