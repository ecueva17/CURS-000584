package market.com.pe.inventario;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class InventarioBackApplication {

    public static void main(String[] args) {
        SpringApplication.run(InventarioBackApplication.class, args);
    }

//    @PostConstruct
//    public void init() {
//        // Establece la zona horaria global de la app en Lima
//        TimeZone.setDefault(TimeZone.getTimeZone("America/Lima"));
//    }
}
