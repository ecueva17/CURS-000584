package market.com.pe.inventario.service;

import market.com.pe.inventario.model.entity.Movimiento;

import java.util.List;

public interface MovimientoService {
    public void save(Movimiento movimiento);
    public List<Movimiento> findAll();
    public Movimiento findById(Long id);
    public List<Movimiento> findByProductoNombreContainingIgnoreCase(String productoNombre);
}
