
import { Compressor, GasInfo } from './types';

export const WHATSAPP_NUMBER = '923352625997';

export const GAS_CONFIGS: Record<string, GasInfo> = {
  'R600A': { color: '#ff4d4d', glow: 'rgba(255, 77, 77, 0.4)', dim: 'rgba(255, 77, 77, 0.1)', icon: 'M12,2L4.5,20.29L5.21,21L12,18L18.79,21L19.5,20.29L12,2Z' },
  'R134A': { color: '#00e5ff', glow: 'rgba(0, 229, 255, 0.4)', dim: 'rgba(0, 229, 255, 0.1)', icon: 'M12,2L10,4H4V6H20V4H14L12,2M4,8V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8H4M12,11A3,3 0 0,1 15,14A3,3 0 0,1 12,17A3,3 0 0,1 9,14A3,3 0 0,1 12,11Z' },
  'R290': { color: '#4ade80', glow: 'rgba(74, 222, 128, 0.4)', dim: 'rgba(74, 222, 128, 0.1)', icon: 'M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L6.66,19.7C7.14,19.87 7.64,20 8.12,20C11,20 14,17.27 14,14.12C14,12.22 12.5,10.61 11.24,9.39C10.62,8.79 10,8.21 10,7.82C10,7.7 10.06,7.58 10.15,7.47C11.5,6 14.22,6 17,8Z' },
  'R404A': { color: '#818cf8', glow: 'rgba(129, 140, 248, 0.4)', dim: 'rgba(129, 140, 248, 0.1)', icon: 'M12,2V4M12,20V22M22,12H20M4,12H2M19.07,4.93L17.66,6.34M6.34,17.66L4.93,19.07M19.07,19.07L17.66,17.66M6.34,6.34L4.93,4.93' },
  'R507': { color: '#818cf8', glow: 'rgba(129, 140, 248, 0.4)', dim: 'rgba(129, 140, 248, 0.1)', icon: 'M12,2V4M12,20V22M22,12H20M4,12H2' },
  'R448A': { color: '#d8b4fe', glow: 'rgba(216, 180, 254, 0.4)', dim: 'rgba(216, 180, 254, 0.1)', icon: 'M12,2L10,4H4V6H20V4H14L12,2' },
  'R449A': { color: '#d8b4fe', glow: 'rgba(216, 180, 254, 0.4)', dim: 'rgba(216, 180, 254, 0.1)', icon: 'M12,2L10,4H4V6H20V4H14L12,2' },
  'R452A': { color: '#a78bfa', glow: 'rgba(167, 139, 250, 0.4)', dim: 'rgba(167, 139, 250, 0.1)', icon: 'M12,2L10,4H4V6H20V4H14L12,2' },
  'R407C': { color: '#2dd4bf', glow: 'rgba(45, 212, 191, 0.4)', dim: 'rgba(45, 212, 191, 0.1)', icon: 'M7,2V13H10V22L17,10H13L17,2H7Z' },
  'R410A': { color: '#f472b6', glow: 'rgba(244, 114, 182, 0.4)', dim: 'rgba(244, 114, 182, 0.1)', icon: 'M12.72,2.03C10.53,1.75 8.18,2.83' },
  'R32': { color: '#fbbf24', glow: 'rgba(251, 191, 36, 0.4)', dim: 'rgba(251, 191, 36, 0.1)', icon: 'M7,2V13H10V22L17,10H13L17,2H7Z' },
  'default': { color: '#f6c11a', glow: 'rgba(246, 193, 26, 0.2)', dim: 'rgba(246, 193, 26, 0.1)', icon: 'M13,9V3.5L18.5,9' }
};

export const DATABASE: Compressor[] = [
  // --- DANFOSS ---
  { model: 'TL4CL', code: '102U2071', hp: '1/7', application: 'LBP', gas: 'R404A/R507', brand: 'Danfoss' },
  { model: 'TL4.5CLX', code: '102U2111', hp: '1/6', application: 'LBP', gas: 'R404A/R507', brand: 'Danfoss' },
  { model: 'TL4DL', code: '102U2038', hp: '1/6', application: 'LBP', gas: 'R404A/R507', brand: 'Danfoss' },
  { model: 'NL6.1MLX', code: '105F3610', hp: '3/10', application: 'LBP', gas: 'R404A/R507', brand: 'Danfoss' },
  { model: 'NL7CLX', code: '105F3710', hp: '1/3', application: 'LBP', gas: 'R404A/R507', brand: 'Danfoss' },
  { model: 'NF7MLX', code: '105F3720', hp: '1/3', application: 'LBP', gas: 'R404A/R507', brand: 'Danfoss' },
  { model: 'NL8.4CLX', code: '105F3800', hp: '3/8', application: 'LBP', gas: 'R404A/R507', brand: 'Danfoss' },
  { model: 'NL9CLX', code: '105F3802', hp: '2/5', application: 'LBP', gas: 'R404A/R507', brand: 'Danfoss' },
  { model: 'FR6CL', code: '103U2670', hp: '1/4', application: 'LBP', gas: 'R404A/R507', brand: 'Danfoss' },
  { model: 'FR7.5CL', code: '103U2790', hp: '1/4', application: 'LBP', gas: 'R404A/R507', brand: 'Danfoss' },
  { model: 'FR8.5CL', code: '103U2890', hp: '1/3', application: 'LBP', gas: 'R404A/R507', brand: 'Danfoss' },
  { model: 'SC10CL', code: '104L2523', hp: '3/8', application: 'Scroll', gas: 'R404A/R507', brand: 'Danfoss' },
  { model: 'SC12CL', code: '104L2623', hp: '1/2', application: 'Scroll', gas: 'R404A/R507', brand: 'Danfoss' },
  { model: 'SC15CL', code: '104L2853', hp: '3/5', application: 'Scroll', gas: 'R404A/R507', brand: 'Danfoss' },
  { model: 'SC18CL', code: '104L2123', hp: '3/4', application: 'Scroll', gas: 'R404A/R507', brand: 'Danfoss' },
  { model: 'SC21CL', code: '104L2322', hp: '5/6', application: 'Scroll', gas: 'R404A/R507', brand: 'Danfoss' },
  { model: 'SC10DL', code: '104L2525', hp: '1/2', application: 'Scroll', gas: 'R407C', brand: 'Danfoss' },
  { model: 'SC12DL', code: '104L2625', hp: '3/4', application: 'Scroll', gas: 'R407C', brand: 'Danfoss' },
  { model: 'TL3CN', code: '102H4380', hp: '1/10', application: 'LBP', gas: 'R290', brand: 'Danfoss' },
  { model: 'TL4CN', code: '102H4490', hp: '1/8', application: 'LBP', gas: 'R290', brand: 'Danfoss' },
  { model: 'NLE10CN', code: '105H6175', hp: '1/2', application: 'LBP', gas: 'R290', brand: 'Danfoss' },
  { model: 'TLES4KK.3', code: '102H4438', hp: '1/20', application: 'LBP', gas: 'R600A', brand: 'Danfoss' },
  { model: 'TLES8.7KK.3', code: '102H4938', hp: '1/8', application: 'LBP', gas: 'R600A', brand: 'Danfoss' },
  { model: 'DLE10KK', code: '102H4082', hp: '1/6', application: 'LBP', gas: 'R600A', brand: 'Danfoss' },
  { model: 'NLE15KK.4', code: '105H6906', hp: '1/4', application: 'LBP', gas: 'R600A', brand: 'Danfoss' },
  { model: 'TL4F', code: '102G4400', hp: '1/12', application: 'LBP', gas: 'R134A', brand: 'Danfoss' },
  { model: 'SC18G', code: '104G8820', hp: '1/2', application: 'Scroll', gas: 'R134A', brand: 'Danfoss' },
  { model: 'FR10G', code: '103G6880', hp: '1/5', application: 'LBP', gas: 'R134A', brand: 'Danfoss' },

  // --- EMBRACO ---
  { model: 'EM20HHR', code: 'EM20HHR', hp: '1/12', application: 'M/HBP', gas: 'R134A', brand: 'Embraco' },
  { model: 'EM30SC', code: 'EM30SC', hp: '1/10', application: 'LBP', gas: 'R134A', brand: 'Embraco' },
  { model: 'EM40NR', code: 'EM40NR', hp: '1/8', application: 'LBP', gas: 'R134A', brand: 'Embraco' },
  { model: 'FFUS100HAX', code: 'FFUS100HAX', hp: '1/3', application: 'L/MBP', gas: 'R134A', brand: 'Embraco' },
  { model: 'NEU6210Z', code: 'NEU6210Z', hp: '1/2', application: 'HBP', gas: 'R134A', brand: 'Embraco' },
  { model: 'NJ9240GK', code: 'NJ9240GK', hp: '2', application: 'AC / Cold Room', gas: 'R134A', brand: 'Embraco' },
  { model: 'EMI30E', code: 'EMI30E', hp: '1/10', application: 'LBP', gas: 'R600A', brand: 'Embraco' },
  { model: 'EMI80E', code: 'EMI80E', hp: '1/4', application: 'LBP', gas: 'R600A', brand: 'Embraco' },
  { model: 'EGAS100HLC', code: 'EGAS100HLC', hp: '1/3', application: 'LBP', gas: 'R600A', brand: 'Embraco' },

  // --- GMCC ---
  { model: 'QD52', code: 'QD52', hp: '1/6', application: 'Quick Start', gas: 'R134A', brand: 'GMCC' },
  { model: 'PZ40E1C', code: 'PZ40E1C', hp: '1/10', application: 'Minibar', gas: 'R600A', brand: 'GMCC' },
  { model: 'PA120', code: 'PA120', hp: '1', application: 'Air Conditioning', gas: 'R32', brand: 'GMCC' },
  { model: 'VZ150', code: 'VZ150', hp: '1/2', application: 'Inverter Fridge', gas: 'R600A', brand: 'GMCC' },
  { model: 'ZEL036', code: 'ZEL036', hp: '2', application: 'LBP Freezer', gas: 'R404A/R507', brand: 'GMCC' },
  { model: 'ZEM060-9', code: 'ZEM060-9', hp: '3.5', application: 'MBP Refrigerator', gas: 'R448A/R449A', brand: 'GMCC' },

  // --- COPELAND ---
  { model: 'ZEL015', code: 'ZEL015', hp: '1/2 HP', application: 'LBP Scroll', gas: 'R404A/R507', brand: 'Copeland' },
  { model: 'ZF15KQ', code: 'ZF15KQ', hp: '5 HP', application: 'Freezer', gas: 'R404A/R507', brand: 'Copeland' },
  { model: 'ZR144K', code: 'ZR144K', hp: '12 HP', application: 'AC Scroll', gas: 'R410A', brand: 'Copeland' }
];
