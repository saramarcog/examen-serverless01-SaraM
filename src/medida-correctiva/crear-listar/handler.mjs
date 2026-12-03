export async function crearMedida(medidaId,nombre, categoria){
    const{medidaId,nombre, categoria} = esHttp ? JSON.parse(event.body) : (event ?? {});
    const resultado = await crearMedidaService(medidaId,nombre, categoria);
    return {statusCode:201, body: JSON.stringify(resultado)};
}

export async function listarMedida(){
    const cursor = esHttp ? event.queryStringParameters?.cursor : event?.cursor;
    const resultado = await listarMedidaService(cursor);
    return {statusCode:200, body: JSON.stringify(resultado)};
}