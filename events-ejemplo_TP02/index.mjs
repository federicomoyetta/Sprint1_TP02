import { emit } from 'cluster';
import { EventEmitter } from 'events';

const emisor = new EventEmitter();

emisor.on ('Saludo', (nombre) = {
    console.log('Hola, $(nombre) !');
});

emisor emit('Saludo', 'Mundo');
