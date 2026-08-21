package market.com.pe.inventario.model.entity;

public record ErrorResponse(
    String code,
    String message,
    long timestamp
) {
}
