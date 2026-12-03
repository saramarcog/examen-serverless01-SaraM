import { PutItemCommand } from "dynamodb-toolbox";

export async function crearMedidaRepository(){
    const{ Attributes} = await MODELO_MEDIDA_CORRECTIVA.build(PutItemCommand).item(medida)
    .options({condition:{
        attr:'medidaId', exits:false
    }})
    return Attributes;
}
export async function listarIncidenciaRepository(){
    const{ Attributes} = await MODELO_MEDIDA_CORRECTIVA.build(ScanCommand)
    .entities(MODELO_MEDIDA_CORRECTIVA)
    .options({consistent:true, limit:25, exclusiveStartKey: inicio})
    return Attributes;
}