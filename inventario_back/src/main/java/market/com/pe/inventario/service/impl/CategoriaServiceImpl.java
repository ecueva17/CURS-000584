package market.com.pe.inventario.service.impl;

import market.com.pe.inventario.exception.BusinessException;
import market.com.pe.inventario.model.entity.Categoria;
import market.com.pe.inventario.model.entity.Producto;
import market.com.pe.inventario.model.persistence.CategoriaRepository;
import market.com.pe.inventario.model.persistence.ProductoRepository;
import market.com.pe.inventario.service.CategoriaService;
import market.com.pe.inventario.service.ProductoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CategoriaServiceImpl implements CategoriaService {

    @Autowired
    private CategoriaRepository repositorio;

    @Autowired
    private ProductoRepository productoRepository;

    @Override
    public void save(Categoria categoria) {
        repositorio.save(categoria);
    }

    @Override
    public void update(Categoria categoria) {
        Categoria categoriaBD = this.findById(categoria.getId());
        categoriaBD.setNombre(categoria.getNombre());
        categoriaBD.setDescripcion(categoria.getDescripcion());
        repositorio.save(categoria);
    }

    @Override
    public void delete(Long id) {
        Categoria categoria = this.findById(id);
        List<Producto> productoList = this.productoRepository.findByCategoriaId(categoria.getId());
        if (!productoList.isEmpty()) {
            throw new BusinessException("CATEGORIA_CON_PRODUCTOS", "No se puede eliminar la categoría porque tiene productos asociados.");
        }
        repositorio.deleteById(categoria.getId());
    }

    @Override
    public Categoria findById(Long id) {
        return repositorio.findById(id).orElse(null);
    }

    @Override
    public List<Categoria> findAll() {
        return (List<Categoria>) repositorio.findAll();
    }

    @Override
    public List<Categoria> findByNombreContainingIgnoreCase(String nombre) {
        return repositorio.findByNombreContainingIgnoreCase(nombre);
    }

    @Override
    public List<Categoria> findCategoriasConProductos() {
        return repositorio.findCategoriasConProductos();
    }
}
