package cl.duoc.pawpets.repository;

import cl.duoc.pawpets.model.Categoria;
import java.util.Optional;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface CategoriaRepository extends MongoRepository<Categoria, Integer> {

    Optional<Categoria> findTopByOrderByIdDesc();
}
