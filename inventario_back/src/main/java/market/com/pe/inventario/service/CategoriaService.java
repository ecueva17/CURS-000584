package market.com.pe.inventario.service;

import market.com.pe.inventario.model.entity.Categoria;

import java.util.List;

public interface CategoriaService {
    public void save(Categoria categoria);
    public void update(Categoria categoria);
    public void delete(Long id);
    public Categoria findById(Long id);
    public List<Categoria> findAll();
    public List<Categoria> findByNombreContainingIgnoreCase(String nombre);
    public List<Categoria> findCategoriasConProductos();
}
