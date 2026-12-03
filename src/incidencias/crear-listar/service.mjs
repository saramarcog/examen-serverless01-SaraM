import { crearArticuloRepository } from "./repository.mjs"

export async function crearIncidenciaService(incidenciaId,articuloId, descripcion, ubicacion, prioridad){
    Number.isSafeInteger(incidenciaId)
    typeof descripcion !=='string' || nombre.trim() === ''
    typeof ubicacion !=='string' || seccion.trim() === ''
    Number.isSafeInteger(articuloId)
    Number.isSafeInteger(prioridad)
    await crearIncidenciaRepository(incidenciaId,articuloId, descripcion, ubicacion, prioridad);
}

export async function listarIncidenciaService(cursor){
    return listarIncidenciasRepository(cursor);
}