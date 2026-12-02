#!/usr/bin/env node
/**
 * Calculadora CLI em Node.js.
 *
 * Operações suportadas:
 *   add | +                 adição
 *   subtract | - | −        subtração
 *   multiply | x | * | ×   multiplicação
 *   divide | / | ÷          divisão (divisão por zero gera erro)
 *
 * Uso: node src/calculator.js <operação> <número1> <número2>
 * Ex.:  node src/calculator.js add 2 3
 */

// Adição
const add = (a, b) => a + b;
// Subtração
const subtract = (a, b) => a - b;
// Multiplicação
const multiply = (a, b) => a * b;
// Divisão
const divide = (a, b) => {
  if (b === 0) throw new Error('Divisão por zero não é permitida.');
  return a / b;
};

const operations = {
  add, '+': add,
  subtract, '-': subtract, '−': subtract,
  multiply, x: multiply, '*': multiply, '×': multiply,
  divide, '/': divide, '÷': divide,
};

function main(argv) {
  const [op, rawA, rawB] = argv;
  const usage = 'Uso: node src/calculator.js <add|subtract|multiply|divide> <n1> <n2>';

  if (argv.length !== 3) throw new Error(usage);
  if (!Object.hasOwn(operations, op)) throw new Error(`Operação inválida: "${op}".\n${usage}`);

  const a = Number(rawA);
  const b = Number(rawB);
  if (rawA.trim() === '' || rawB.trim() === '' || !Number.isFinite(a) || !Number.isFinite(b)) {
    throw new Error('Entrada inválida: informe dois números válidos.');
  }
  return operations[op](a, b);
}

if (require.main === module) {
  try {
    console.log(main(process.argv.slice(2)));
  } catch (err) {
    console.error(`Erro: ${err.message}`);
    process.exit(1);
  }
}

module.exports = {
  add, subtract, multiply, divide,
  addition: add,
  subtraction: subtract,
  multiplication: multiply,
  division: divide,
};
