#!/usr/bin/env node
/**
 * Calculadora CLI em Node.js.
 *
 * Operações suportadas:
 *   add | +                 adição
 *   subtract | - | −        subtração
 *   multiply | x | * | ×   multiplicação
 *   divide | / | ÷          divisão (divisão por zero gera erro)
 *   modulo | %              resto da divisão (módulo por zero gera erro)
 *   power | ^               potenciação (base elevada ao expoente)
 *   sqrt | √                raiz quadrada (um único número; negativo gera erro)
 *
 * Uso: node src/calculator.js <operação> <número1> [número2]
 * Ex.:  node src/calculator.js add 2 3
 *       node src/calculator.js sqrt 16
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

// Módulo (resto da divisão)
const modulo = (a, b) => {
  if (b === 0) throw new Error('Módulo por zero não é permitido.');
  return a % b;
};
// Potenciação
const power = (base, exponent) => base ** exponent;
// Raiz quadrada
const squareRoot = (n) => {
  if (n < 0) throw new Error('Raiz quadrada de número negativo não é permitida.');
  return Math.sqrt(n);
};

const operations = {
  add, '+': add,
  subtract, '-': subtract, '−': subtract,
  multiply, x: multiply, '*': multiply, '×': multiply,
  divide, '/': divide, '÷': divide,
  modulo, '%': modulo,
  power, '^': power,
  sqrt: squareRoot, '√': squareRoot,
};

// Operações que recebem apenas um número
const unary = new Set(['sqrt', '√']);

function main(argv) {
  const [op, rawA, rawB] = argv;
  const usage = 'Uso: node src/calculator.js <add|subtract|multiply|divide|modulo|power> <n1> <n2>\n' +
    '     node src/calculator.js sqrt <n>';

  if (!Object.hasOwn(operations, op)) {
    throw new Error(argv.length === 0 ? usage : `Operação inválida: "${op}".\n${usage}`);
  }

  const isUnary = unary.has(op);
  if (argv.length !== (isUnary ? 2 : 3)) throw new Error(usage);

  const raw = isUnary ? [rawA] : [rawA, rawB];
  const nums = raw.map(Number);
  if (raw.some((r) => r.trim() === '') || !nums.every(Number.isFinite)) {
    throw new Error(`Entrada inválida: informe ${isUnary ? 'um número válido' : 'dois números válidos'}.`);
  }
  return operations[op](...nums);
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
  add, subtract, multiply, divide, modulo, power, squareRoot,
  addition: add,
  subtraction: subtract,
  multiplication: multiply,
  division: divide,
};
