import { PutItemCommand } from "dynamodb-toolbox";

export async function crearIncidenciaRepository(){
    const{ Attributes} = await MODELO_INCIDENCIA.build(PutItemCommand).item(incidencia)
    .options({condition:{
        attr:'incidenciaId', exits:false
    }})
    return Attributes;
}
export async function listarIncidenciaRepository(){
    const{ Attributes} = await MODELO_INCIDENCIA.build(ScanCommand)
    .entities(MODELO_INCIDENCIA)
    .options({consistent:true, limit:25, exclusiveStartKey: inicio})
    return Attributes;
}