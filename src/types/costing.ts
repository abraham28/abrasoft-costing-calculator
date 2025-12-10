export interface IngredientInput {
  id: string;
  name: string;
  quantity: number;
  unitCost: number;
  unit: UnitType;
  totalCost: number;
  costMode: 'unit' | 'total';
}

export interface AdditionalCostItem {
  id: string;
  name: string;
  amount: number;
}

export interface YieldInfo {
  batchYield: number;
  yieldUnit: string;
}

export interface MethodOfSale {
  id: string;
  quantity: number;
  unit: UnitType;
  label?: string;
}

export interface AdditionalCosts {
  items: AdditionalCostItem[];
  yield: YieldInfo;
  methodsOfSale: MethodOfSale[];
}

export type UnitType = 'kg' | 'g' | 'lb' | 'l' | 'ml' | 'pcs';
