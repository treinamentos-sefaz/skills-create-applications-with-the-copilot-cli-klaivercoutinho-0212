const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const {
  add, subtract, multiply, divide, modulo, power, squareRoot,
  addition, subtraction, multiplication, division,
} = require('../calculator');

describe('nomes das operações', () => {
  it('exporta os nomes esperados com o mesmo comportamento', () => {
    assert.equal(addition(2, 3), 5);
    assert.equal(subtraction(10, 4), 6);
    assert.equal(multiplication(45, 2), 90);
    assert.equal(division(20, 5), 4);
    assert.throws(() => division(1, 0), /Divisão por zero/);
  });
});

describe('add', () => {
  it('2 + 3 = 5', () => assert.equal(add(2, 3), 5));
  it('números negativos', () => {
    assert.equal(add(-2, -3), -5);
    assert.equal(add(-2, 3), 1);
  });
  it('zero é elemento neutro', () => assert.equal(add(7, 0), 7));
  it('decimais', () => assert.ok(Math.abs(add(0.1, 0.2) - 0.3) < Number.EPSILON * 2));
  it('números grandes', () => assert.equal(add(1e15, 1e15), 2e15));
});

describe('subtract', () => {
  it('10 - 4 = 6', () => assert.equal(subtract(10, 4), 6));
  it('resultado negativo', () => assert.equal(subtract(4, 10), -6));
  it('subtrair negativo', () => assert.equal(subtract(5, -3), 8));
  it('subtrair zero e de si mesmo', () => {
    assert.equal(subtract(9, 0), 9);
    assert.equal(subtract(9, 9), 0);
  });
  it('decimais', () => assert.equal(subtract(5.5, 2.25), 3.25));
});

describe('multiply', () => {
  it('45 * 2 = 90', () => assert.equal(multiply(45, 2), 90));
  it('multiplicar por zero', () => assert.equal(multiply(123, 0), 0));
  it('multiplicar por um', () => assert.equal(multiply(8, 1), 8));
  it('sinais', () => {
    assert.equal(multiply(-4, 3), -12);
    assert.equal(multiply(-4, -3), 12);
  });
  it('decimais', () => assert.equal(multiply(2.5, 4), 10));
});

describe('divide', () => {
  it('20 / 5 = 4', () => assert.equal(divide(20, 5), 4));
  it('resultado decimal', () => assert.equal(divide(7, 2), 3.5));
  it('sinais', () => {
    assert.equal(divide(-20, 5), -4);
    assert.equal(divide(-20, -5), 4);
  });
  it('zero dividido por número', () => assert.equal(divide(0, 5), 0));
  it('divisão por 1', () => assert.equal(divide(9, 1), 9));
  it('divisão por zero lança erro', () => {
    assert.throws(() => divide(10, 0), { message: 'Divisão por zero não é permitida.' });
  });
  it('0 / 0 lança erro', () => assert.throws(() => divide(0, 0), Error));
  it('negativo / 0 lança erro', () => assert.throws(() => divide(-1, 0), Error));
});

describe('modulo', () => {
  it('10 % 3 = 1', () => assert.equal(modulo(10, 3), 1));
  it('divisão exata', () => assert.equal(modulo(10, 5), 0));
  it('dividendo negativo mantém o sinal', () => assert.equal(modulo(-7, 3), -1));
  it('decimais', () => assert.equal(modulo(5.5, 2), 1.5));
  it('5 % 2 = 1', () => assert.equal(modulo(5, 2), 1));
  it('divisor negativo', () => assert.equal(modulo(7, -3), 1));
  it('zero como dividendo', () => assert.equal(modulo(0, 5), 0));
  it('módulo por zero lança erro', () => {
    assert.throws(() => modulo(5, 0), { message: 'Módulo por zero não é permitido.' });
  });
});

describe('power', () => {
  it('2 ^ 3 = 8', () => assert.equal(power(2, 3), 8));
  it('0 ^ 0 = 1', () => assert.equal(power(0, 0), 1));
  it('base zero', () => assert.equal(power(0, 5), 0));
  it('base negativa com expoente par', () => assert.equal(power(-2, 2), 4));
  it('expoente 1', () => assert.equal(power(7, 1), 7));
  it('expoente zero', () => assert.equal(power(5, 0), 1));
  it('expoente negativo', () => assert.equal(power(2, -2), 0.25));
  it('expoente fracionário', () => assert.equal(power(9, 0.5), 3));
  it('base negativa', () => assert.equal(power(-2, 3), -8));
});

describe('squareRoot', () => {
  it('raiz de 16 = 4', () => assert.equal(squareRoot(16), 4));
  it('raiz de 1 = 1', () => assert.equal(squareRoot(1), 1));
  it('raiz de decimal', () => assert.equal(squareRoot(0.25), 0.5));
  it('raiz de número grande', () => assert.equal(squareRoot(1e16), 1e8));
  it('raiz de -1 lança erro', () => assert.throws(() => squareRoot(-1), Error));
  it('raiz de 0 = 0', () => assert.equal(squareRoot(0), 0));
  it('raiz não exata', () => assert.equal(squareRoot(2), Math.SQRT2));
  it('número negativo lança erro', () => {
    assert.throws(() => squareRoot(-4), { message: 'Raiz quadrada de número negativo não é permitida.' });
  });
});

describe('CLI', () => {
  const { spawnSync } = require('node:child_process');
  const path = require('node:path');
  const cli = (...args) =>
    spawnSync(process.execPath, [path.join(__dirname, '..', 'calculator.js'), ...args], { encoding: 'utf8' });

  const cases = [
    [['+', '2', '3'], '5'],
    [['-', '10', '4'], '6'],
    [['*', '45', '2'], '90'],
    [['/', '20', '5'], '4'],
    [['add', '2', '3'], '5'],
    [['subtract', '10', '4'], '6'],
    [['multiply', '45', '2'], '90'],
    [['divide', '20', '5'], '4'],
    [['×', '45', '2'], '90'],
    [['÷', '20', '5'], '4'],
    [['−', '10', '4'], '6'],
    [['%', '5', '2'], '1'],
    [['√', '16'], '4'],
    [['%', '10', '3'], '1'],
    [['modulo', '10', '3'], '1'],
    [['^', '2', '10'], '1024'],
    [['power', '2', '3'], '8'],
    [['sqrt', '16'], '4'],
  ];
  for (const [args, expected] of cases) {
    it(`${args.join(' ')} => ${expected}`, () => {
      const r = cli(...args);
      assert.equal(r.status, 0);
      assert.equal(r.stdout.trim(), expected);
    });
  }

  const failures = [
    ['divisão por zero', ['divide', '1', '0'], /Divisão por zero/],
    ['operação inválida', ['pow', '2', '3'], /Operação inválida/],
    ['número inválido', ['add', 'a', '3'], /Entrada inválida/],
    ['argumentos faltando', ['add', '2'], /Uso:/],
    ['argumentos demais', ['add', '1', '2', '3'], /Uso:/],
    ['módulo por zero', ['modulo', '5', '0'], /Módulo por zero/],
    ['raiz de negativo', ['sqrt', '-4'], /negativo/],
    ['sqrt com dois argumentos', ['sqrt', '4', '2'], /Uso:/],
    ['√ de negativo', ['√', '-1'], /negativo/],
    ['string vazia', ['add', '', '3'], /Entrada inválida/],
  ];
  for (const [name, args, re] of failures) {
    it(`erro: ${name}`, () => {
      const r = cli(...args);
      assert.equal(r.status, 1);
      assert.match(r.stderr, re);
    });
  }
});
