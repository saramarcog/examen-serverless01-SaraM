export const TABLA_MEDIDA_CORRECTIVA = new Table({
    name: process.env.TABLA_MEDIDA_CORRECTIVA,
    documentClient: db ,
    partitionKey: {name: 'MEDIDA_ID', type: number }
});

export const TABLA_INCIDENCIA_MEDIDA = new Table({
    name: process.env.TABLA_INCIDENCIA_MEDIDA,
    documentClient: db ,
    partitionKey: {name: 'INCIDENCIA_ID', type: number },
    sortKey:{name: 'MEDIDA_ID', type: number }

});

export const MODELO_MEDIDA_CORRECTIVA= new Entity({
    name:'Articulo', table: TABLA_MEDIDA_CORRECTIVA,
    entityAttribute: false, timestamps:false,
    schema: item({
        medidaId: number().key().savedAs('MEDIDA_ID'),
        nombre: string().savedAs('NOMBRE'),
        categoria: string().savedAs('CATEGORIA'),
    })
});

export const MODELO_INCIDENCIA_MEDIDA= new Entity({
    name:'Articulo', table: TABLA_INCIDENCIA_MEDIDA,
    entityAttribute: false, timestamps:false,
    schema: item({
        medidaId: number().key().savedAs('MEDIDA_ID'),
        incidenciaId: number().key().savedAs('INCIDENCIA_ID'),
        estado: string().savedAs('ESTADO'),
        observacion: string().savedAs('OBSERVACION'),
    })
});