import { AbrigoAnimais } from "./abrigo-animais";

describe('Abrigo de Animais', () => {

  test('Deve rejeitar animal inválido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('CAIXA,RATO', 'RATO,BOLA', 'Lulu');
    expect(resultado.erro).toBe('Animal inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA', 'RATO,NOVELO', 'Rex,Fofo');
      expect(resultado.lista[0]).toBe('Fofo - abrigo');
      expect(resultado.lista[1]).toBe('Rex - pessoa 1');
      expect(resultado.lista.length).toBe(2);
      expect(resultado.erro).toBeFalsy();
  });

  test('Deve encontrar pessoa para um animal intercalando brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA,LASER',
      'BOLA,NOVELO,RATO,LASER', 'Mimi,Fofo,Rex,Bola');

      expect(resultado.lista[0]).toBe('Bola - abrigo');
      expect(resultado.lista[1]).toBe('Fofo - pessoa 2');
      expect(resultado.lista[2]).toBe('Mimi - abrigo');
      expect(resultado.lista[3]).toBe('Rex - abrigo');
      expect(resultado.lista.length).toBe(4);
      expect(resultado.erro).toBeFalsy();
  });

  test('Deve impedir a adoção de um gato se a pessoa já adotou outro animal com um brinquedo em comum', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA,LASER', 
      'CAIXA', 
      'Rex,Mimi'
    );

    expect(resultado.lista).toContain('Rex - pessoa 1');
    expect(resultado.lista).toContain('Mimi - abrigo');
    expect(resultado.lista.length).toBe(2);
  });

  test('Se ambas pessoas forem aptas, ningúem fica com o animal', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA',
      'RATO,CAIXA,BOLA',
      'Rex'
    );

    expect(resultado.lista).toContain('Rex - abrigo');
    expect(resultado.lista).not.toContain('Rex - pessoa 1');
    expect(resultado.lista).not.toContain('Rex - pessoa 2');
    expect(resultado.erro).toBeFalsy();
  });

  test('Pessoa 1 não pode adotar mais de 3 animais', () => {
  const resultado = new AbrigoAnimais().encontraPessoas(
    'RATO,BOLA,CAIXA,NOVELO,LASER', 
    'RATO,NOVELO,BOLA,LASER', 
    'Rex,Bola,Bebe,Fofo,Zero'
  );

  const listaPessoa1 = resultado.lista.filter(item => item.includes('pessoa 1'));
  expect(listaPessoa1.length).toBeLessThanOrEqual(3); 
  });

  test('Pessoa 2 não pode adotar mais de 3 animais', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA,LASER', 
      'RATO,NOVELO,BOLA,LASER,CAIXA', 
      'Rex,Bola,Bebe,Fofo,Zero'
    );

    const listaPessoa2 = resultado.lista.filter(item => item.includes('pessoa 2'));
    expect(listaPessoa2.length).toBeLessThanOrEqual(3);
  });

  test('Loco é adotado se a pessoa tiver todos os brinquedos, sem se importar com a ordem, e tiver outro animal', () => {
  const resultado = new AbrigoAnimais().encontraPessoas(
    'RATO,BOLA,SKATE', // Corrigido: sem duplicatas e na ordem para Rex
    'RATO,NOVELO', 
    'Rex,Loco'
  );

  expect(resultado.lista).toContain('Rex - pessoa 1');
  expect(resultado.lista).toContain('Loco - pessoa 1');
  });



});