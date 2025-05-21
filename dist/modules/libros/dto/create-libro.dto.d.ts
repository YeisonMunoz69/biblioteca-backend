export declare class CreateLibroDto {
    titulo: string;
    isbn?: string;
    anioPublicacion?: number;
    editorialId?: number;
    idioma?: string;
    descripcion?: string;
    autoresIds?: number[];
    categoriasIds?: number[];
}
