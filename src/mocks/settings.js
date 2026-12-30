import { CATEGORIES, CATEGORY_COLORS, DEPARTMENTS, SLA_HOURS } from "../utils/constants";

const HEADS = ["Rajesh Kumar", "Priya Sharma", "Michael Chen", "Ananya Iyer", "David Okafor", "Sneha Patil", "Lucas Martins", "Fatima Khan"];
const SLA_BY_CATEGORY = { Electrical: SLA_HOURS.High, Plumbing: SLA_HOURS.High, HVAC: SLA_HOURS.Medium, Furniture: SLA_HOURS.Low, "Network/IT": SLA_HOURS.High, Cleaning: SLA_HOURS.Medium, Civil: SLA_HOURS.Low, Safety: SLA_HOURS.Critical };

export const departments = DEPARTMENTS.map((name, i) => ({
  id: `DEP-${i + 1}`,
  name,
  head: HEADS[i],
  description: `${name} maintenance across all campus buildings`,
}));

export const categories = CATEGORIES.map((name, i) => ({
  id: `CAT-${i + 1}`,
  name,
  color: CATEGORY_COLORS[name],
  slaHours: SLA_BY_CATEGORY[name],
}));
