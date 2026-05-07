class Parquimetro {

    constructor(valor) {
        this.valor = valor;
    }

    calcularTempo() {

        let tempo = 0;
        let troco = 0;

        if (this.valor < 1.00) {
            return "Valor insuficiente.";
        }

        else if (this.valor >= 1.00 && this.valor < 1.75) {
            tempo = 30;
            troco = this.valor - 1.00;
        }

        else if (this.valor >= 1.75 && this.valor < 3.00) {
            tempo = 60;
            troco = this.valor - 1.75;
        }

        else {
            tempo = 120;
            troco = this.valor - 3.00;
        }

        return `Tempo: ${tempo} minutos <br> Troco: R$ ${troco.toFixed(2)}`;
    }
}

function calcular() {

    const valor = parseFloat(document.getElementById("valor").value);

    const parquimetro = new Parquimetro(valor);

    document.getElementById("resultado").innerHTML =
        parquimetro.calcularTempo();
}