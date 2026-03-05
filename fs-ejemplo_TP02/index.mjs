import fs from 'fs';
fs.readFile('./data/example.txt', 'utf8', (err, data) => {
    if (err) throw err;
    console.log('Contenido del Archivo', data);
});

fs.writeFile('./data/newfile.txt', 'Contenido Nuevo', (err) => {
    if (err) throw err;
    console.log('Archivo creado y escrito');
});

fs.rename('./data/newfile.txt', './data/renamedfile.txt', (err) => {
    if (err) throw err;
    console.log('Archivo Renombrado');
});
