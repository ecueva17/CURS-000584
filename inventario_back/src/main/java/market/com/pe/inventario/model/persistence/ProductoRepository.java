package market.com.pe.inventario.model.persistence;

import market.com.pe.inventario.model.entity.Producto;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.CrudRepository;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ProductoRepository extends CrudRepository<Producto, Long> {
    List<Producto> findByCategoriaId(Long categoriaId);

    @EntityGraph(attributePaths = {"categoria"}) // Trae la categoría en la misma consulta
    @Query("SELECT p FROM Producto p WHERE " +
            "(:nombre IS NULL OR :nombre = '' OR LOWER(p.nombre) LIKE LOWER(CONCAT('%', :nombre, '%'))) " +
            "AND (:categoriaId IS NULL OR p.categoria.id = :categoriaId)")
    List<Producto> filtrarProductos(@Param("nombre") String nombre, @Param("categoriaId") Long categoriaId);

    @Override
    @EntityGraph(attributePaths = {"categoria"})
    List<Producto> findAll();
}
