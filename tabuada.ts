function montarTabuada() {
    const indice = Number(prompt(`Você deseja visualizar a tabuada de qual número? `));

    console.log(`.::TABUADA DO NÚMERO ${indice}::.`);
    for (let i = 1; i<=10; i++) {
        console.log(`${i} x ${indice} = ${i * indice} `);
    }
}

montarTabuada();