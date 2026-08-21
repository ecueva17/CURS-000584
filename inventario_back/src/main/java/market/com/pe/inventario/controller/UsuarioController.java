package market.com.pe.inventario.controller;

import market.com.pe.inventario.model.dto.UsuarioResponseDTO;
import market.com.pe.inventario.model.entity.Usuario;
import market.com.pe.inventario.model.persistence.UsuarioRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/usuarios")
@CrossOrigin(origins = "http://localhost:4200")
public class UsuarioController {

    private final UsuarioRepository usuarioRepository;

    public UsuarioController(UsuarioRepository usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    @GetMapping("/me")
    public ResponseEntity<UsuarioResponseDTO> obtenerPerfilActual(@AuthenticationPrincipal Jwt jwt) {

        String email = jwt.getSubject();
        Usuario usuarioAutenticado  = usuarioRepository.findByEmail(email)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Usuario no encontrado"));

        UsuarioResponseDTO perfil = new UsuarioResponseDTO(
                usuarioAutenticado.getNombre(),
                usuarioAutenticado.getEmail(),
                usuarioAutenticado.getUrlFoto(),
                usuarioAutenticado.getRoles()
        );

        return ResponseEntity.ok(perfil);
    }
}
