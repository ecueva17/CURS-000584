package market.com.pe.inventario.config;

import market.com.pe.inventario.model.entity.Usuario;
import market.com.pe.inventario.model.persistence.UsuarioRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Set;

@Configuration
public class DataInitializer {

    @Bean
    public CommandLineRunner initData(UsuarioRepository usuarioRepository, PasswordEncoder passwordEncoder) {
        return args -> {
            // Evita duplicar el registro si ya existe
            if (usuarioRepository.findByEmail("ecueva@market.com.pe").isEmpty()) {
                Usuario admin = new Usuario();
                admin.setEmail("ecueva@market.com.pe");

                // IMPORTANTE: Encripta la contraseña usando BCrypt antes de guardarla
                admin.setPassword(passwordEncoder.encode("admin123"));
                admin.setRoles(Set.of("ROLE_ADMIN"));
                admin.setNombre("Elvis Cueva");
                admin.setUrlFoto("https://api.dicebear.com/10.x/lorelei/svg?seed=Milo");

                usuarioRepository.save(admin);
                System.out.println("✅ Usuario de prueba insertado en MySQL: ecueva@market.com.pe / admin123");
            }
            if (usuarioRepository.findByEmail("lflores@market.com.pe").isEmpty()) {
                Usuario admin2 = new Usuario();
                admin2.setEmail("lflores@market.com.pe");

                // IMPORTANTE: Encripta la contraseña usando BCrypt antes de guardarla
                admin2.setPassword(passwordEncoder.encode("admin123"));
                admin2.setRoles(Set.of("ROLE_ADMIN"));
                admin2.setNombre("Leidy Flores");
                admin2.setUrlFoto("https://api.dicebear.com/10.x/lorelei/svg?seed=Felix");

                usuarioRepository.save(admin2);
                System.out.println("✅ Usuario de prueba insertado en MySQL: lflores@market.com.pe / admin123");
            }
        };
    }
}
