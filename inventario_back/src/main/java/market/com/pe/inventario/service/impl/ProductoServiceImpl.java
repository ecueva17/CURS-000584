package market.com.pe.inventario.service.impl;

import market.com.pe.inventario.exception.BusinessException;
import market.com.pe.inventario.model.dto.ProductoRequestDTO;
import market.com.pe.inventario.model.dto.ProductoResponseDTO;
import market.com.pe.inventario.model.entity.Categoria;
import market.com.pe.inventario.model.entity.Producto;
import market.com.pe.inventario.model.persistence.ProductoRepository;
import market.com.pe.inventario.service.CategoriaService;
import market.com.pe.inventario.service.ProductoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
public class ProductoServiceImpl implements ProductoService {

    @Autowired
    private ProductoRepository repositorio;

    @Autowired
    private CategoriaService categoriaService;

    @Override
    public Producto save(ProductoRequestDTO dto) {
        Producto producto = new Producto();
        producto.setNombre(dto.nombre());
        producto.setDescripcion(dto.descripcion());
        producto.setPrecio(dto.precio());
        producto.setStock(dto.stock());

        this.asignarCategoriaSiExiste(producto, dto.categoriaId());

        return repositorio.save(producto);
    }

    @Override
    public Producto update(ProductoRequestDTO dto, Long productoId, boolean updStock) {
        Producto productoBD = repositorio.findById(productoId).orElse(null);

        //Producto productoBD = repositorio.findById(productoId)
        //       .orElseThrow(() -> throw new BusinessException("NO_ENCONTRADO", "Producto no encontrado con ID: " + productoId)));
        productoBD.setNombre(dto.nombre());
        productoBD.setDescripcion(dto.descripcion());
        productoBD.setPrecio(dto.precio());

        if (updStock) {
            productoBD.setStock(dto.stock());
        }

        asignarCategoriaSiExiste(productoBD, dto.categoriaId());

        return repositorio.save(productoBD);
    }

    private void asignarCategoriaSiExiste(Producto producto, Long categoriaId) {
        if (categoriaId != null && categoriaId > 0L) {
            Categoria categoria = categoriaService.findById(categoriaId);
            producto.setCategoria(categoria);
        }
    }

    @Override
    public void delete(Long id) {
        repositorio.deleteById(id);
    }

    @Override
    public ProductoResponseDTO findById(Long id) {
        Producto producto = repositorio.findById(id).orElse(null);
        return new ProductoResponseDTO(
                producto.getId(),
                producto.getNombre(),
                producto.getDescripcion(),
                producto.getPrecio(),
                producto.getCategoria() != null ? producto.getCategoria().getNombre() : null,
                producto.getCategoria() != null ? producto.getCategoria().getId() : null,
                producto.getStock()
        );
    }

    @Override
    public List<ProductoResponseDTO> findAll() {
        List<ProductoResponseDTO> productoResponseDTOList =new ArrayList<>();
        List<Producto> list = repositorio.findAll();
        for (Producto producto : list) {
            productoResponseDTOList.add(new ProductoResponseDTO(
                    producto.getId(),
                    producto.getNombre(),
                    producto.getDescripcion(),
                    producto.getPrecio(),
                    producto.getCategoria() != null ? producto.getCategoria().getNombre() : null,
                    producto.getCategoria() != null ? producto.getCategoria().getId() : null,
                    producto.getStock()
            ));
        }
        return productoResponseDTOList;
    }

    @Override
    public List<ProductoResponseDTO> findByNombreContainingIgnoreCaseOrCategoriaId(String nombre, Long categoriaId) {
        List<Producto> list = repositorio.filtrarProductos(nombre, categoriaId);
        return list.stream()
                .map(producto -> new ProductoResponseDTO(
                        producto.getId(),
                        producto.getNombre(),
                        producto.getDescripcion(),
                        producto.getPrecio(),
                        producto.getCategoria() != null ? producto.getCategoria().getNombre() : "Sin Categoría",
                        producto.getCategoria() != null ? producto.getCategoria().getId() : null,
                        producto.getStock()
                ))
                .toList();
    }
}
