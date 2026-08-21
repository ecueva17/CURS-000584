package market.com.pe.inventario.service.impl;

import market.com.pe.inventario.model.entity.Usuario;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.stream.Collectors;

@Service
public class AuthService {

    private final JwtEncoder jwtEncoder;

    public AuthService(JwtEncoder jwtEncoder) {
        this.jwtEncoder = jwtEncoder;
    }

    public String generarToken(Authentication authentication) {
        Instant now = Instant.now();
        long expiry = 3600L; // Duración de 1 hora

        // Extraer los roles/permisos del usuario autenticado
        String scope = authentication.getAuthorities().stream()
                .map(GrantedAuthority::getAuthority)
                .collect(Collectors.joining(" "));

        Usuario usuario = (Usuario) authentication.getPrincipal();
        String nombreUsuario = usuario != null ? usuario.getNombre() : "Usuario Anónimo";

        JwsHeader jwsHeader = JwsHeader.with(MacAlgorithm.HS256).build();

        // Construir el cuerpo (Claims) del JWT nativo
        JwtClaimsSet claims = JwtClaimsSet.builder()
                .issuer("tu-api-backend")
                .issuedAt(now)
                .expiresAt(now.plusSeconds(expiry))
                .subject(authentication.getName())
                .claim("roles", scope)             // Tus roles de la BD
                //.claim("name", nombreUsuario)
                .build();

        return this.jwtEncoder.encode(JwtEncoderParameters.from(jwsHeader, claims)).getTokenValue();
    }
}
