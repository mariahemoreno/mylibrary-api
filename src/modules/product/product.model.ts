import { ObjectId } from "mongodb";

export interface Product {
    _id?: ObjectId;
    name: string;
    createdAt: Date;
    updatedAt: Date;
}

/**
 * Datos que el cliente puede enviar sobre un demo.
 * Todos los campos son opcionales; el servicio valida qué es
 * obligatorio según la operación (crear vs. actualizar).
 */
export interface ProductDTO {
    name?: string;
}