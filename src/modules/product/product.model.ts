import { ObjectId } from "mongodb";

export interface Product {
    _id?: ObjectId;
    name: string;
    price?: number;
    stock?: number;
    createdAt: Date;
    updatedAt: Date;
}

/**
 * Datos que el cliente puede enviar sobre un producto.
 * Todos los campos son opcionales; el servicio valida qué es
 * obligatorio según la operación (crear vs. actualizar).
 */
export interface ProductDTO {
    name?: string;
    price?: number;
    stock?: number;
}