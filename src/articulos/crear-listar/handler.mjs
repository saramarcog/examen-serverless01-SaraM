export async function crearArticulo(articuloId,nombre, seccion, stock){
    const{ articuloId, nombre, seccion, stock} = esHttp ? JSON.parse(event.body) : (event ?? {});
    const resultado = await crearArticuloService(articuloId,nombre, seccion, stock);
    return {statusCode:201, body: JSON.stringify(resultado)};
}

export async function listarArticulo(){
    const cursor = esHttp ? event.queryStringParameters?.cursor : event?.cursor;
    const resultado = await listarArticuloService(cursor);
    return {statusCode:200, body: JSON.stringify(resultado)};
}