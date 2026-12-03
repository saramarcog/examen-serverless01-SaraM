import { PutItemCommand, ScanCommand } from "dynamodb-toolbox";

export async function crearArticuloRepository(articuloId,nombre, seccion, stock){
    const{ Attributes} = await MODELO_ARTICULO.build(PutItemCommand).item(articulo)
    .options({condition:{
        attr:'articuloId', exits:false
    }})
    return Attributes;
}

export async function listarArticuloRepository(articuloId,nombre, seccion, stock){
    const{ Attributes} = await MODELO_ARTICULO.build(ScanCommand)
    .entities(MODELO_ARTICULO)
    .options({consistent:true, limit:25, exclusiveStartKey: inicio})
    return Attributes;
}