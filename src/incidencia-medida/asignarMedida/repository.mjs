import { Entity, EntityRepository } from "dynamodb-toolbox";
import { MODELO_INCIDENCIA_MEDIDA, MODELO_MEDIDA_CORRECTIVA } from "../../models/incidencia-medida.model.mjs";
import {MODELO_INCIDENCIA } from "../../models/articulo-incidencia.model.mjs";

export async function buscarIncidenciaRepository(incidenciaId) {
    const {Item } = await MODELO_INCIDENCIA.build(EntityRepository)
    .get({incidenciaId} , {consistent:true})
    return Item;
}

export async function buscarMedidaRepository(medidaId) {
    const {Item } = await MODELO_MEDIDA_CORRECTIVA.build(EntityRepository)
    .get({medidaId} , {consistent:true})
    return Item;
}

export async function asignarMedidaIncidenciaRepository(incidenciaId, medidaId){
    const asignacion = { incidenciaId, medidaId, estado, observacion};
    await MODELO_INCIDENCIA_MEDIDA.build(EntityRepository).put(
        asignacion, {condition: {attr: 'incidenciaId', exists:false}}
    );
    return asignacion;
}