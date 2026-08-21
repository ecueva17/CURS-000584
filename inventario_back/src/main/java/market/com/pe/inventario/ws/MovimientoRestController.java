package market.com.pe.inventario.ws;

import market.com.pe.inventario.model.entity.Movimiento;
import market.com.pe.inventario.service.MovimientoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins ="http://localhost:4200")
@RestController
@RequestMapping("/api")
public class MovimientoRestController {

    @Autowired
    private MovimientoService servicio;

    @GetMapping("/movimientos")
    public List<Movimiento> getAll() {
        return servicio.findAll();
    }

    @GetMapping("/movimientos/{id}")
    public Movimiento get(@PathVariable Long id) {
        return this.servicio.findById(id);
    }

    @GetMapping("/movimientos/search")
    public List<Movimiento> get(@RequestParam("productoNombre") String productoNombre) {
        return this.servicio.findByProductoNombreContainingIgnoreCase(productoNombre);
    }

    @PostMapping("/movimientos")
    @ResponseStatus(HttpStatus.CREATED)
    public Movimiento create(@RequestBody Movimiento movimiento) {
        this.servicio.save(movimiento);
        return movimiento;
    }
}
