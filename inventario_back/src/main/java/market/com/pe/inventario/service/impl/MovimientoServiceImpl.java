package market.com.pe.inventario.service.impl;

import market.com.pe.inventario.exception.BusinessException;
import market.com.pe.inventario.model.dto.ProductoRequestDTO;
import market.com.pe.inventario.model.dto.ProductoResponseDTO;
import market.com.pe.inventario.model.entity.Movimiento;
import market.com.pe.inventario.model.entity.Producto;
import market.com.pe.inventario.model.entity.TipoMovimientoEnum;
import market.com.pe.inventario.model.persistence.MovimientoRepository;
import market.com.pe.inventario.service.MovimientoService;
import market.com.pe.inventario.service.ProductoService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class MovimientoServiceImpl implements MovimientoService {

    @Autowired
    private MovimientoRepository repositorio;

    @Autowired
    private ProductoService productoService;

    @Override
    @Transactional
    public void save(Movimiento movimiento) {
        ProductoResponseDTO productoResponseDto = productoService.findById(movimiento.getProductoId());
        if(movimiento.getTipo().equals(TipoMovimientoEnum.EGRESO)
            && productoResponseDto.stock() < movimiento.getCantidad()) {
                 throw new BusinessException("SIN_STOCK", "No hay suficiente stock para realizar la salida.");
        }
        int stock = movimiento.getCantidad();
        if(movimiento.getTipo().equals(TipoMovimientoEnum.EGRESO)) {
            stock = -stock;
        }
        ProductoRequestDTO productoRequestDto = new ProductoRequestDTO(
                productoResponseDto.nombre(),
                productoResponseDto.descripcion(),
                productoResponseDto.precio(),
                productoResponseDto.categoriaId(),
                "",
                productoResponseDto.stock() + stock
                );
        movimiento.setProductoNombre(productoResponseDto.nombre());
        productoService.update(productoRequestDto, productoResponseDto.id(), true);
        repositorio.save(movimiento);
    }

    @Override
    public List<Movimiento> findAll() {
        return (List<Movimiento>) repositorio.findAll();
    }

    @Override
    public Movimiento findById(Long id) {
        return repositorio.findById(id).orElse(null);
    }

    @Override
    public List<Movimiento> findByProductoNombreContainingIgnoreCase(String productoNombre){
        return (List<Movimiento>) repositorio.findByProductoNombreContainingIgnoreCase(productoNombre);
    }
}
