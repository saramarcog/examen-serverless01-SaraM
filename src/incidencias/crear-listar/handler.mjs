export async function crearIncidencia(incidenciaId,articuloId, descripcion, ubicacion, prioridad){
    const{incidenciaId,articuloId, descripcion, ubicacion, prioridad} = esHttp ? JSON.parse(event.body) : (event ?? {});
    const resultado = await crearIncidenciaService(incidenciaId,articuloId, descripcion, ubicacion, prioridad);
    return {statusCode:201, body: JSON.stringify(resultado)};
}

export async function listarIncidencia(){
    const cursor = esHttp ? event.queryStringParameters?.cursor : event?.cursor;
    const resultado = await listarIncidenciaService(cursor);
    return {statusCode:200, body: JSON.stringify(resultado)};
}