import { crearArticuloRepository } from "./repository.mjs"

export async function crearArticuloService(articuloId,nombre, seccion, stock){
    Number.isSafeInteger(articuloId)
    typeof nombre !=='string' || nombre.trim() === ''
    typeof seccion !=='string' || seccion.trim() === ''
    Number.isSafeInteger(stock)
    await crearArticuloRepository(articuloId,nombre, seccion, stock);
}

export async function listarArticulosService(cursor){
    return listarArticulosRepository(cursor);
}