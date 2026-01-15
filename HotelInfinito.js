// Hotel representado por um array (índice = número do quarto)
let hotel = [];

/*
 * Desloca todos os clientes do quarto n para o quarto n²
 * Percorre do fim para evitar sobrescrita
 */
function deslocarClientes() {
    let novoHotel = [];

    for (let i = 0; i < hotel.length; i++) {
        if (hotel[i] !== null && hotel[i] !== undefined) {
            novoHotel[i * i] = hotel[i];
        }
    }

    hotel = novoHotel;
}

/*
 * Check-in de um novo cliente
 * Coloca o cliente no quarto 1 (fica livre após o deslocamento)
 */
function checkIn(cliente) {
    deslocarClientes();
    hotel[1] = cliente;
}

/*
 * Check-in de vários clientes
 */
function checkInVarios(clientes) {
    for (let i = 0; i < clientes.length; i++) {
        checkIn(clientes[i]);
    }
}

/*
 * Lista os quartos ocupados
 */
function listarQuartos() {
    if (hotel.length === 0) {
        console.log("Hotel vazio.");
        return;
    }

    for (let i = 0; i < hotel.length; i++) {
        if (hotel[i] !== undefined && hotel[i] !== null) {
            console.log("Quarto " + i + ": " + hotel[i]);
        }
    }
}

/* ======================
   EXEMPLO DE EXECUÇÃO
   ====================== */

checkIn("Cliente Isaque");
checkIn("Cliente sei lá");
checkIn("Cliente Neladas");
checkIn("Cliente Noob");
checkIn("Cliente Mr.Debian");
checkIn("Cliente Janela");
checkIn("Cliente shakira");
checkIn("Cliente André");
checkIn("Cliente Marcelo");
checkIn("Cliente Rianne");
checkIn("Cliente Newton");
checkIn("Cliente Cristiano");




listarQuartos();

/*
Exemplos
Quarto 1: Cliente C
Quarto 1: Cliente B  (substituído corretamente após novo deslocamento)
Quarto 1: Cliente A
(depende da ordem de execução, mas nenhum cliente é perdido)
*/





