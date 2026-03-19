export type Prefecture = {
  readonly code: string;
  readonly name: string;
  readonly municipalities: readonly Municipality[];
};

export type Municipality = {
  readonly code: string;
  readonly name: string;
  readonly subsidyPerChild: number; // 月額補助金単価（円）
  readonly maxChildren: number;
  readonly steps: readonly ApplicationStep[];
};

export type ApplicationStep = {
  readonly id: number;
  readonly title: string;
  readonly description: string;
  readonly estimatedDays: string;
  readonly documents: readonly string[];
  readonly tips: string;
};

export type CheckItem = {
  readonly id: string;
  readonly category: string;
  readonly question: string;
  readonly helpText: string;
  readonly required: boolean;
};

export type SimulationInput = {
  readonly municipalityCode: string;
  readonly childCount: number;
  readonly daysPerWeek: number;
};

export type SimulationResult = {
  readonly monthlySubsidy: number;
  readonly monthlyExpenses: number;
  readonly monthlyIncome: number;
  readonly annualIncome: number;
  readonly comparisonFacilitySalary: number;
};
