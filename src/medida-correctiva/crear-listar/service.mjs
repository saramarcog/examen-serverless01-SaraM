

export async function crearMedidaService(medidaId,nombre, categoria){
    Number.isSafeInteger(medidaId)
    typeof nombre !=='string' || nombre.trim() === ''
    typeof categoria !=='string' || seccion.trim() === ''
    await crearMedidaRepository(medidaId,nombre, categoria);
}

export async function listarMedidasService(cursor){
    return listarMedidasRepository(cursor);
}