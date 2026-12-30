import { subMonths, subDays, format } from "date-fns";
import { createRng, intBetween, weighted } from "../utils/helpers";

const PEOPLE = [
  ["Rajesh Kumar", "Electrical", ["Wiring", "Panel maintenance", "Lighting"]],
  ["Arjun Mehta", "Electrical", ["Generators", "UPS systems", "Lighting"]],
  ["Priya Sharma", "Plumbing", ["Pipe fitting", "Drainage", "Water pumps"]],
  ["Sanjay Verma", "Plumbing", ["Sanitary fixtures", "Leak detection"]],
  ["Michael Chen", "HVAC", ["Split AC", "Chillers", "Ventilation"]],
  ["Emily Watson", "HVAC", ["Duct cleaning", "Thermostats", "Refrigeration"]],
  ["Ananya Iyer", "IT Services", ["Wi-Fi", "Projectors", "LAN cabling"]],
  ["Kavya Reddy", "IT Services", ["Network switches", "AV systems"]],
  ["David Okafor", "Civil Works", ["Masonry", "Waterproofing", "Tiling"]],
  ["Vikram Singh", "Civil Works", ["Painting", "Door & window repair"]],
  ["Sneha Patil", "Housekeeping", ["Deep cleaning", "Waste management"]],
  ["Aisha Bello", "Housekeeping", ["Sanitation", "Pest control"]],
  ["Lucas Martins", "Carpentry", ["Furniture repair", "Locks", "Cabinetry"]],
  ["Ravi Shankar", "Carpentry", ["Whiteboards", "Fixtures"]],
  ["Fatima Khan", "Safety", ["Fire systems", "Emergency lighting"]],
  ["Mei Tanaka", "Safety", ["Audits", "Alarm systems", "Railings"]],
];

export const staff = [];
