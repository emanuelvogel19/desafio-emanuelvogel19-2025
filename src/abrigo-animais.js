import { Animal } from "./animal.js";

class AbrigoAnimais {
  constructor() {
    this.animais = [
      new Animal("Rex", "cão", ["RATO", "BOLA"]),
      new Animal("Mimi", "gato", ["BOLA", "LASER"]),
      new Animal("Fofo", "gato", ["BOLA", "RATO", "LASER"]),
      new Animal("Zero", "gato", ["RATO", "BOLA"]),
      new Animal("Bola", "cão", ["CAIXA", "NOVELO"]),
      new Animal("Bebe", "cão", ["LASER", "RATO", "BOLA"]),
      new Animal("Loco", "jabuti", ["SKATE", "RATO"]),
    ];
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    let qAnimaisP1 = 0; // quantidade de animais de p1
    let qAnimaisP2 = 0; // quantidade de animais de p2
    const nomesAnimais = []; // nomes validos de animais
    const brinquedosValidos = []; // nomes validos de brinquedos

    for (let i = 0; i < this.animais.length; i++) {
      // for que alimenta os nomes validos e brinquedos validos
      brinquedosValidos.push(...this.animais[i].brinquedos);
      nomesAnimais.push(this.animais[i].nome);
    }

    const brinquedosP1 = brinquedosPessoa1
      .split(",")
      .map((b) => b.toUpperCase()); // transforma o nome informado em uper case pra testar
    const brinquedosP2 = brinquedosPessoa2
      .split(",")
      .map((b) => b.toUpperCase());
    const brinquedosUnicosP1 = new Set(brinquedosP1); //tira brinquedos duplicados
    const brinquedosUnicosP2 = new Set(brinquedosP2); //tira brinquedos duplicados
    const inputNomeAnimais = ordemAnimais.split(","); // separa os nomes por virgula
    const nomesAnimaisPadronizados = inputNomeAnimais.map(
      (nome) => nome.charAt(0).toUpperCase() + nome.slice(1).toLowerCase()
    ); // padroniza os nomes pra eles ficarem so com a primeira maiuscula
    const nomesAnimaisUnicos = new Set(nomesAnimaisPadronizados); // tira nomes de animais duplicados

    if (
      !this.validaEntrada(brinquedosValidos, brinquedosP1) ||
      !this.validaEntrada(brinquedosValidos, brinquedosP2)
    ) {
      return { erro: "Brinquedo inválido" };
    } //valida se os brinquedos sao validos usando a funcao validaEntrada tanto para p1 como para p2

    if (!this.validaEntrada(nomesAnimais, nomesAnimaisPadronizados)) {
      return { erro: "Animal inválido" };
    } // valida se os nomes sao validos usando a funcao validaEntrada

    if (
      brinquedosUnicosP1.size !== brinquedosP1.length ||
      brinquedosUnicosP2.size !== brinquedosP2.length
    ) {
      return { erro: "Brinquedo inválido" };
    } // valida o tamanho dos arrays pra ver se os brinquedos informados tem o mesmo tamanho dos arrays de brinquedos unicos. Se nao for é pq tem brinquedo duplicado

    if (nomesAnimaisUnicos.size !== nomesAnimaisPadronizados.length) {
      return { erro: "Animal inválido" };
    } // mesmo caso anterior, valida o tamanho

    const resultados = []; // guarda os resultados
    const brinquedosPessoa1Adotados = []; // guarda os brinquedos dos animais que a pessoa 1 ja adotou para a regra que gatos nao aceitam dividir brinquedos
    const brinquedosPessoa2Adotados = []; // mesmo caso acima

    for (const nomeAnimal of nomesAnimaisPadronizados) {
      // for principal que roda para cada animal passado na entrada
      const animal = this.animais.find((a) => a.nome === nomeAnimal); // procura animal no array com base no animal de entrada
      let destino = `${animal.nome} - abrigo`; // por padrão abrigo
      let p1Apto = false; // por padrão false
      let p2Apto = false; // por padrão false

      if (animal.nome === "Loco" && animal.especie === "jabuti") {
        // logica para o loco que nao se importa com a ordem dos brinquedos e sim se tem um animal junto ou nao
        let temBrinquedosP1 = true; // se tem os brinquedos por padrao true
        let temBrinquedosP2 = true; // mesma coisa
        for (let i = 0; i < animal.brinquedos.length; i++) {
          if (!brinquedosP1.includes(animal.brinquedos[i])) {
            temBrinquedosP1 = false;
          } // se os brinquedos da pessoa 1 nao contem os brinquedos do animal retorna false
          if (!brinquedosP2.includes(animal.brinquedos[i])) {
            temBrinquedosP2 = false;
          } // se os brinquedos da pessoa 1 nao contem os brinquedos do animal retorna false
        }
        if (temBrinquedosP1 && qAnimaisP1 > 0) {
          // se tem os brinquedos e tem mais de um animal retorna true
          p1Apto = true;
        }
        if (temBrinquedosP2 && qAnimaisP2 > 0) {
          // se tem os brinquedos e tem mais de um animal retorna true
          p2Apto = true;
        }
      } else {
        // se nao for o jabuti Loco

        if (this.pessoaTemBrinquedosNaOrdem(animal.brinquedos, brinquedosP1)) {
          // se ele tem os brinquedos na ordem
          if (animal.especie === "gato") {
            // verifica se é gato
            const brinquedosDivididosP1 = brinquedosPessoa1Adotados.some((b) =>
              animal.brinquedos.includes(b)
            );
            if (!brinquedosDivididosP1) {
              // se os brinquedos nao tao divididos com outro animal retorna true
              p1Apto = true;
            }
          } else {
            // como nao eh gato e ele tem na ordem entao é true
            p1Apto = true;
          }
        }

        if (this.pessoaTemBrinquedosNaOrdem(animal.brinquedos, brinquedosP2)) {
          //mesmo caso de cima mas pra pessoa 2
          if (animal.especie === "gato") {
            const brinquedosDividosP2 = brinquedosPessoa2Adotados.some((b) =>
              animal.brinquedos.includes(b)
            );
            if (!brinquedosDividosP2) {
              p2Apto = true;
            }
          } else {
            p2Apto = true;
          }
        }
      }
      if (p1Apto && p2Apto) {
        // se dois aptos ngm eh apto
        p1Apto = false;
        p2Apto = false;
      }
      if (p1Apto && !p2Apto) {
        // se 1 é apto e 2 nao ele passa o 1 como destino, adiciona 1 no qP1 e copia os brinquedos pro array pros gatos
        if (qAnimaisP1 < 3) {
          destino = `${animal.nome} - pessoa 1`;
          qAnimaisP1++;
          brinquedosPessoa1Adotados.push(...animal.brinquedos);
        }
      } else if (!p1Apto && p2Apto) {
        // mesma coisa do acima
        if (qAnimaisP2 < 3) {
          destino = `${animal.nome} - pessoa 2`;
          qAnimaisP2++;
          brinquedosPessoa2Adotados.push(...animal.brinquedos);
        }
      }

      resultados.push(destino); // passa o destino pra resultados
    }

    return { lista: resultados.sort() }; // retorna a lista de resultados por sort
  }

  validaEntrada(listaGeral, listaInput) {
    // verifica se os itens da lista de inputs estao na lista geral
    for (let i = 0; i < listaInput.length; i++) {
      if (!listaGeral.includes(listaInput[i])) return false;
    }
    return true;
  }

  pessoaTemBrinquedosNaOrdem(animalBrinquedos, brinquedosPessoa) {
    // verifica se os brinquedos estão na ordem
    let index = 0;
    for (let i = 0; i < brinquedosPessoa.length; i++) {
      if (brinquedosPessoa[i] === animalBrinquedos[index]) {
        index++;
      }
      if (index === animalBrinquedos.length) {
        break;
      }
    }
    return index === animalBrinquedos.length;
  }
}

export { AbrigoAnimais as AbrigoAnimais };
