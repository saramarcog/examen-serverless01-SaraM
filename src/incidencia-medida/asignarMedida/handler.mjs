import { jsonStringify } from "dynamodb-toolbox";
import { asignarMedidaIncidenciaService } from "./service.mjs";

export async function handler(event) {
    const incidenciaId = Number(event.pathParameters.incidenciaId);
    const {medidaId, observacion, estado}= JSON.parse(event.body);

    try{
        const asignacion= await asignarMedidaIncidenciaService(incidenciaId, medidaId, observacion, estado);
        return {statusCode:200, body: JSON.stringify(asignacion)}
    }catch(error){
        throw error;
    }
}