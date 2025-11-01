const inquirer = require('inquirer');

// Opciones del juego
const opciones = ['Piedra', 'Papel', 'Tijera'];

// Función para obtener la opción de la computadora
function obtenerOpcionComputadora() {
    const indice = Math.floor(Math.random() * 3);
    return opciones[indice];
}

// Función para determinar el ganador
function determinarGanador(opcionJugador, opcionComputadora) {
    if (opcionJugador === opcionComputadora) {
        return 'Es un empate!';
    }

    if (
        (opcionJugador === 'Piedra' && opcionComputadora === 'Tijera') ||
        (opcionJugador === 'Papel' && opcionComputadora === 'Piedra') ||
        (opcionJugador === 'Tijera' && opcionComputadora === 'Papel')
    ) {
        return '¡Ganaste!';
    } else {
        return 'Perdiste!';
    }
}

// Pregunta inicial para iniciar el juego
function jugar() {
    const prompt = inquirer.createPromptModule();

    prompt([
        {
            type: 'list',
            name: 'jugador',
            message: '¡Bienvenido!¿Estás listo? Elige: ¿Piedra, Papel o Tijera?',
            choices: opciones,
        },
    ])
    .then((respuestaJugador) => {
        const opcionComputadora = obtenerOpcionComputadora();
        const resultado = determinarGanador(respuestaJugador.jugador, opcionComputadora);
        console.log(`Tú elegiste: ${respuestaJugador.jugador}`);
        console.log(`La computadora eligió: ${opcionComputadora}`);
        console.log(resultado);

        // Preguntar si quiere jugar otra vez
        prompt([
            {
                type: 'confirm',
                name: 'jugarDeNuevo',
                message: '¿Quieres jugar otra vez?',
                default: false,
            },
        ])
        .then((respuesta) => {
            if (respuesta.jugarDeNuevo) {
                jugar(); // Si el jugador quiere jugar otra vez, llamamos a la función jugar
            } else {
                console.log('¡Gracias por jugar!');
                process.exit(); // Termina el juego
            }
        });
    });
}

// Iniciar el juego
jugar();