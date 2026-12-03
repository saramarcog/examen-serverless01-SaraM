import { EntityRepository } from "dynamodb-toolbox";

export async function modificarPrioridadRepository(incidenciaId, prioridad) {
    const{Attributes} = await MODELO_INCIDENCIA.build(EntityRepository)
    .update({incidenciaId, prioridad},
    {condition:{attr:'incidenciaId', exists:true}, returnValues:'ALL_NEW'});
    return Attributes;
}