const prompt = require('prompt-sync')();
const Database = require('better-sqlite3');
const db = new Database('./ies.db');

const nombre = prompt('Ingresa el nombre del profe del profe:');
const apellido = prompt('Ingresa el aellido del profe del profe:');

//un console.log que muestre los valores ingresados

console.log('Nombre:', nombre, 'Apellido:', apellido);
const row = db.prepare('salect * from profesores').all();

//con las variables nombre y apellido conectarnos a la BD y disparar al insert
db.exec('
    INSERT INTO Profesores (nombre, apellido) VALUES ('${nombre}')