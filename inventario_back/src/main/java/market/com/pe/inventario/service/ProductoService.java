package market.com.pe.inventario.service;

import market.com.pe.inventario.model.dto.ProductoRequestDTO;
import market.com.pe.inventario.model.dto.ProductoResponseDTO;
import market.com.pe.inventario.model.entity.Producto;

import java.util.List;

public interface ProductoService {
    public Producto save(ProductoRequestDTO dto);
    public Producto update(ProductoRequestDTO dto, Long productoId, boolean updStock);
    public void delete(Long id);
    public ProductoResponseDTO findById(Long id);
    public List<ProductoResponseDTO> findAll();
    List<ProductoResponseDTO> findByNombreContainingIgnoreCaseOrCategoriaId(String nombre, Long categoriaId);
}
