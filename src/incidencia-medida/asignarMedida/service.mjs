import { asignarMedidaIncidenciaRepository, buscarMedidaRepository } from "./repository.mjs";

export async function asignarMedidaIncidenciaService(incidenciaId, medidaId, observacion, estado) {
    const medida = await buscarMedidaRepository(medidaId);
    const incidencia = await buscarIncidenciaRepository(incidenciaId);
    if(!medida || !incidencia){
        throw new Error();
    }
    return asignarMedidaIncidenciaRepository(incidenciaId, medidaId);
}