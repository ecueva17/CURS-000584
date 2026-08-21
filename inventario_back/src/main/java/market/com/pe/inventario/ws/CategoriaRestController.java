package market.com.pe.inventario.ws;

import market.com.pe.inventario.model.entity.Categoria;
import market.com.pe.inventario.service.CategoriaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins ="http://localhost:4200")
@RestController
@RequestMapping("/api")
public class CategoriaRestController {

    @Autowired
    private CategoriaService servicio;

    @GetMapping("/categorias")
    public List<Categoria> getAll() {
        return servicio.findAll();
    }

    @GetMapping("/categorias/{id}")
    public Categoria get(@PathVariable Long id) {
        return this.servicio.findById(id);
    }

    @GetMapping("/categorias/search")
    public List<Categoria> get(@RequestParam("nombre") String nombre) {
        return this.servicio.findByNombreContainingIgnoreCase(nombre);
    }

    @GetMapping("/categorias/con-productos")
    public List<Categoria> listarSoloConProductos() {
        return this.servicio.findCategoriasConProductos();
    }

    @PostMapping("/categorias")
    @ResponseStatus(HttpStatus.CREATED)
    public Categoria create(@RequestBody Categoria categoria) {
        this.servicio.save(categoria);
        return categoria;
    }

    @PutMapping("/categorias/{id}")
    @ResponseStatus(HttpStatus.CREATED)
    public Categoria update(@RequestBody Categoria categoria, @PathVariable Long id) {
        this.servicio.update(categoria);
        return categoria;
    }

    @DeleteMapping("/categorias/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        this.servicio.delete(id);
    }
}
