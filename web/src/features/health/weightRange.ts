export const WEIGHT_RANGES = ["30", "90", "all"] as const;
export type WeightRange = (typeof WEIGHT_RANGES)[number];
export const DEFAULT_WEIGHT_RANGE: WeightRange = "90";

/** The weight chart's range from `?range=`, so reload, back and a shared link keep it. */
export function parseWeightRange(value: string | null): WeightRange {
  return (WEIGHT_RANGES as readonly string[]).includes(value ?? "")
    ? (value as WeightRange)
    : DEFAULT_WEIGHT_RANGE;
}
