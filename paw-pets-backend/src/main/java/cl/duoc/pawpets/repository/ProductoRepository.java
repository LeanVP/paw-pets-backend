package cl.duoc.pawpets.repository;

import cl.duoc.pawpets.model.Producto;
import java.util.Optional;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface ProductoRepository extends MongoRepository<Producto, Integer>, ProductoStockRepository {

    Optional<Producto> findTopByOrderByIdDesc();

    boolean existsByCategoriaId(Integer categoriaId);
}
