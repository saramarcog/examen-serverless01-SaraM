export const TABLA_MEDIDA_CORRECTIVA = new Table({
    name: process.env.ARTICULOS_examen_ch16_20261203,
    documentClient: db ,
    partitionKey: {name: 'ARTICULO_ID', type: number }
});