class ContaBancaria {
    #saldo;
    constructor(saldoInicial = 0){
        this.#saldo = saldoInicial;
    }
    depositar(valor){
        this.#saldo += valor;
    }
    sacar(valor){
        this.#saldo -= valor;
    }
    temSaldoParasacar(valor){
        return valor <= this.#saldo;
    }
    get saldo(){
        return this.#saldo;
    }
}

class CaixaEletronico {
    constructor(conta) {
        this.conta = conta;
        this.saldoElemento = document.getElementById('saldo');
        this.mensagemElemento = document.getElementById('mensagem'); 
        this.atualizarSaldo();
    }

    atualizarSaldo() {
        this.saldoElemento.textContent = `Saldo: R$ ${this.conta.saldo.toFixed(2)}`;
        if (this.mensagemElemento) this.mensagemElemento.textContent = ""; 
    }

    depositar() {
        const inputDeposito = document.getElementById('valorDeposito');
        const valor = parseFloat(inputDeposito.value);
        if (!isNaN(valor) && valor > 0) {
            this.conta.depositar(valor);
            this.atualizarSaldo();
            inputDeposito.value = "";
        }
    }

    sacar() {
        const inputSaque = document.getElementById('valorsaque');
        const valor = parseFloat(inputSaque.value);
        if (!isNaN(valor) && valor > 0 && this.conta.temSaldoParasacar(valor)) {
            this.conta.sacar(valor);
            this.atualizarSaldo();
            inputSaque.value = "";
        } else {
            alert("Saldo insuficiente para saque.");
            if (this.mensagemElemento) {
                this.mensagemElemento.textContent = "Saldo insuficiente para saque.";
            }
        }
    }
}

const conta = new ContaBancaria();
const caixaEletronico = new CaixaEletronico(conta);

document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('btnDepositar').addEventListener('click', function() {
        caixaEletronico.depositar();
    });

    document.getElementById('btnSacar').addEventListener('click', function() {
        caixaEletronico.sacar();
    });
});