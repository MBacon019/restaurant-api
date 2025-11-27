import { IsNumber, IsOptional, IsString } from 'class-validator';

export class UpdatePlatoDto {
    @IsString()
    id: string;

    @IsString()
    codigo: string;

    @IsString()
    nombre: string;

    @IsString()
    descripcion: string;

    @IsString()
    categoria: string;

    @IsNumber()
    precio: number;

    @IsString()
    disponible: string;

    @IsNumber()
    tiempo_preparacion_min: number;

    @IsString()
    calorias: string;

    @IsString()
    es_vegetariano: string;

    @IsString()
    nivel_picante: string;
}
