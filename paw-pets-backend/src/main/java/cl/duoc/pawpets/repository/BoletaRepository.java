package cl.duoc.pawpets.repository;

import cl.duoc.pawpets.model.Boleta;
import java.util.List;
import java.util.Optional;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface BoletaRepository extends MongoRepository<Boleta, Integer> {

    Optional<Boleta> findTopByOrderByIdDesc();

    List<Boleta> findByClienteIdOrderByIdAsc(Integer clienteId);
}
