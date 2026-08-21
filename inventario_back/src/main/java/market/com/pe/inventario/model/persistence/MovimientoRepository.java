package market.com.pe.inventario.model.persistence;

import market.com.pe.inventario.model.entity.Movimiento;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface MovimientoRepository extends CrudRepository<Movimiento, Long> {
    List<Movimiento> findByProductoNombre(String productoNombre);
    List<Movimiento> findByProductoNombreContainingIgnoreCase(String productoNombre);
}
