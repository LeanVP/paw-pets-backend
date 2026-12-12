package cl.duoc.pawpets.repository;

public interface ProductoStockRepository {

    boolean descontarStock(Integer productoId, int cantidad);

    void devolverStock(Integer productoId, int cantidad);
}
