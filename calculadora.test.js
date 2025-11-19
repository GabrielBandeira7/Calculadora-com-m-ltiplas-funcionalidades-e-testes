const { somar, subtrair, multiplicar, dividir } = require('./calculadora');

//describe é uma função do Jest usada para organizar testes em grupos
//Ela serve para:
//juntar vários testes relacionados
// deixar o teste mais organizado
// facilitar a leitura do relatório no terminal
describe("Funções da Calculadora", () => {
  
  test("somar dois números", () => {
    expect(somar(2, 3)).toBe(5);
  });

  test("subtrair dois números", () => {
    expect(subtrair(10, 4)).toBe(6);
  });

  test("multiplicar dois números", () => {
    expect(multiplicar(3, 5)).toBe(15);
  });

  test("dividir dois números", () => {
    expect(dividir(20, 4)).toBe(5);
  });

  test("divisão por zero deve lançar erro", () => {
    expect(() => dividir(10, 0)).toThrow("Divisão por zero não é permitida");
  });

});

