package cl.duoc.pawpets.model;

import lombok.Getter;
import lombok.Setter;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@Getter
@Setter
@Document(collection = "usuarios")
public class Usuario {

    public static final String ADMIN = "admin";
    public static final String VENDEDOR = "vendedor";
    public static final String CLIENTE = "cliente";

    @Id
    private Integer id;
    private String nombre;
    private String apellidos;

    private String correo;

    private String clave;

    private String rol;

    private String region;
    private String comuna;
    private String calle;
}
