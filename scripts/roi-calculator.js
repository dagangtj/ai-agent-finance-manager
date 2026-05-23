#!/usr/bin/env node
/**
 * ROI Calculator for AI Agent Investments
 */

const args = process.argv.slice(2);

function getArg(name) {
  const idx = args.indexOf(name);
  return idx !== -1 ? parseFloat(args[idx + 1]) : null;
}

const investment = getArg('--investment') || 1000;
const returns = getArg('--returns') || 1200;
const days = getArg('--days') || 30;

const profit = returns - investment;
const roi = (profit / investment) * 100;
const annualized = roi * (365 / days);

console.log('╔══════════════════════════════════════╗');
console.log('║        ROI Calculator                ║');
console.log('╚══════════════════════════════════════╝');
console.log(`Investment:      $${investment.toFixed(2)}`);
console.log(`Returns:         $${returns.toFixed(2)}`);
console.log(`Profit:          $${profit.toFixed(2)}`);
console.log(`ROI (${days}d):      ${roi.toFixed(2)}%`);
console.log(`Annualized ROI:  ${annualized.toFixed(2)}%`);
