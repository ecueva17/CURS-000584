package market.com.pe.inventario.model.dto;

public record ProductoResponseDTO(
        Long id,
        String nombre,
        String descripcion,
        float precio,
        String categoryName,
        Long categoriaId,
        int stock
) {
}
