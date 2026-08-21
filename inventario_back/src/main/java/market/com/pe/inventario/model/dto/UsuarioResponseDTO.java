package market.com.pe.inventario.model.dto;

import java.util.Set;

public record UsuarioResponseDTO(String nombre, String correo, String urlFoto, Set<String> roles) {
}
