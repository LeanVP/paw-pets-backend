package cl.duoc.pawpets.exception;

import java.util.Map;

public record ErrorRespuesta(int estado, String error, String mensaje, Map<String, String> campos) {

    public static ErrorRespuesta de(org.springframework.http.HttpStatus status, String mensaje) {
        return new ErrorRespuesta(status.value(), status.getReasonPhrase(), mensaje, Map.of());
    }
}
