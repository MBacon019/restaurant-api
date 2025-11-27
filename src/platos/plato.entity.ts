import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity('Platos')
export class Plato {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column()
    codigo: string;

    @Column()
    nombre: string;

    @Column()
    descripcion: string;

    @Column()
    categoria: string;

    @Column()
    precio: number;

    @Column()
    disponible: string;

    @Column()
    tiempo_preparacion_min: number;

    @Column()
    calorias: string;

    @Column()
    es_vegetariano: string;
    
    @Column()
    nivel_picante: string;

}
