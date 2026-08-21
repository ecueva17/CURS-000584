package market.com.pe.inventario.model.persistence;

import market.com.pe.inventario.model.entity.Categoria;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CategoriaRepository extends CrudRepository<Categoria, Long> {
    List<Categoria> findByNombreContainingIgnoreCase(String nombre);

    @Query("SELECT DISTINCT p.categoria FROM Producto p")
    List<Categoria> findCategoriasConProductos();
}
