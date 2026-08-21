package market.com.pe.inventario.ws;

import market.com.pe.inventario.model.dto.ProductoRequestDTO;
import market.com.pe.inventario.model.dto.ProductoResponseDTO;
import market.com.pe.inventario.model.entity.Producto;
import market.com.pe.inventario.service.ProductoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins ="http://localhost:4200")
@RestController
@RequestMapping("/api")
public class ProductoRestController {

    @Autowired
    private ProductoService servicio;

    @GetMapping("/productos")
    public List<ProductoResponseDTO> getAll(){
        return servicio.findAll();
    }

    @GetMapping("/productos/{id}")
    public ProductoResponseDTO get(@PathVariable Long id) {
        return this.servicio.findById(id);
    }

    @GetMapping("/productos/search")
    public List<ProductoResponseDTO> get(@RequestParam(value = "nombre", required = false) String nombre,
    @RequestParam(value = "categoriaId", required = false) Long categoriaId){
        return servicio.findByNombreContainingIgnoreCaseOrCategoriaId(nombre, categoriaId);
    }

    @PostMapping("/productos")
    @ResponseStatus(HttpStatus.CREATED)
    public Producto create(@RequestBody ProductoRequestDTO productoRequestDTO) {
        Producto productoBD = this.servicio.save(productoRequestDTO);
        return productoBD;
    }

    @PutMapping("/productos/{id}")
    @ResponseStatus(HttpStatus.CREATED)
    public Producto update(@RequestBody ProductoRequestDTO productoRequestDTO, @PathVariable Long id) {
        Producto productoBD = this.servicio.update(productoRequestDTO, id, false);
        return productoBD;
    }

    @DeleteMapping("/productos/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        ProductoResponseDTO currentProducto = this.servicio.findById(id);
        this.servicio.delete(currentProducto.id());
    }
}
