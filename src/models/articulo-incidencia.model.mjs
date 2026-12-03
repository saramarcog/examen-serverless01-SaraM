import { Entity, item, number, string } from "dynamodb-toolbox";

export const TABLA_ARTICULOS = new Table({
    name: process.env.TABLA_ARTICULOS,
    documentClient: db ,
    partitionKey: {name: 'ARTICULO_ID', type: number }
});

export const TABLA_INCIDENCIAS = new Table({
    name: process.env.TABLA_INCIDENCIAS,
    documentClient: db ,
    partitionKey: {name: 'INCIDENCIA_ID', type: number },
    indexes:{
        PorArticulo:{
            type:'global', 
            partitionKey:{name: 'ARTICULO_ID', type: number},
            sortKey:{name: 'INCIDENCIA_ID', type: number}
        }
    }
});
export const MODELO_ARTICULO = new Entity({
    name:'Articulo', table: TABLA_ARTICULOS,
    entityAttribute: false, timestamps:false,
    schema: item({
        articuloId: number().key().savedAs('ARTICULO_ID'),
        nombre: string().savedAs('NOMBRE'),
        stock: number().savedAs('STOCK'),
        seccion: string().savedAs('SECCION'),
    })
});

export const MODELO_INCIDENCIA = new Entity({
    name:'Incidencia', table: TABLA_INCIDENCIAS,
    entityAttribute: false, timestamps:false,
    schema: item({
        incidenciaId: number().key().savedAs('INCIDENCIA_ID'),
        descripcion: string().savedAs('DESCRIPCION'),
        prioridad: number().savedAs('PRIORIDAD'),
        articuloId: number().savedAs('ARTICULO_ID'),
        ubicacion: string().savedAs('UBICACION')
    })
});