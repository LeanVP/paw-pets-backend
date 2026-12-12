package cl.duoc.pawpets.service;

import static org.springframework.data.mongodb.core.FindAndModifyOptions.options;
import static org.springframework.data.mongodb.core.query.Criteria.where;
import static org.springframework.data.mongodb.core.query.Query.query;

import java.util.function.IntSupplier;
import org.bson.Document;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Update;
import org.springframework.stereotype.Service;

@Service
public class SecuenciaService {

    static final String COLECCION = "contadores";

    private final MongoTemplate mongo;

    public SecuenciaService(MongoTemplate mongo) {
        this.mongo = mongo;
    }

    public int siguiente(String nombre, IntSupplier maximoActual) {
        mongo.upsert(query(where("_id").is(nombre)), new Update().max("valor", maximoActual.getAsInt()), COLECCION);
        Document contador = mongo.findAndModify(query(where("_id").is(nombre)), new Update().inc("valor", 1),
                options().returnNew(true), Document.class, COLECCION);
        return contador.getInteger("valor");
    }
}
