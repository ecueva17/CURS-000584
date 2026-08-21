package market.com.pe.inventario.model.dto;

public record ProductoRequestDTO(
        String nombre,
        String descripcion,
        float precio,
        Long categoriaId,
        String categoryName,
        int stock
) {
}
