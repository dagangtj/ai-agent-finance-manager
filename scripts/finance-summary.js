#!/usr/bin/env node
/**
 * AI Agent Finance Summary Generator
 * Reads template markdown files and generates a financial summary report
 */

const fs = require('fs');
const path = require('path');

function parseBudgetTracker(content) {
  const lines = content.split('\n');
  let income = 0, expenses = 0;
  
  for (const line of lines) {
    if (line.includes('| **Total**')) {
      const parts = line.split('|');
      if (parts.length >= 4) {
        const val = parseFloat(parts[3].replace(/[$,]/g, '').trim());
        if (!isNaN(val)) {
          if (income === 0) income = val;
          else expenses = val;
        }
      }
    }
  }
  return { income, expenses, net: income - expenses };
}

function generateSummary(templateDir) {
  const files = {
    budget: path.join(templateDir, 'budget-tracker.md'),
    investment: path.join(templateDir, 'investment-log.md'),
    income: path.join(templateDir, 'income-streams.md'),
  };
  
  console.log('╔══════════════════════════════════════╗');
  console.log('║   AI Agent Finance Summary Report    ║');
  console.log('╚══════════════════════════════════════╝');
  console.log(`Generated: ${new Date().toISOString()}\n`);
  
  if (fs.existsSync(files.budget)) {
    const content = fs.readFileSync(files.budget, 'utf8');
    const result = parseBudgetTracker(content);
    console.log('📊 Budget Overview');
    console.log(`   Income:    $${result.income.toFixed(2)}`);
    console.log(`   Expenses:  $${result.expenses.toFixed(2)}`);
    console.log(`   Net:       $${result.net.toFixed(2)}`);
    console.log();
  }
  
  console.log('💡 Tip: Fill in your templates with actual numbers to get real insights.');
}

// CLI
const args = process.argv.slice(2);
const templateDir = args.includes('--templates') 
  ? args[args.indexOf('--templates') + 1] 
  : './templates';

generateSummary(templateDir);
