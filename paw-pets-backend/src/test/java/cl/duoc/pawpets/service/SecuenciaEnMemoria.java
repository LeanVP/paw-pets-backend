package cl.duoc.pawpets.service;

import java.util.HashMap;
import java.util.Map;
import java.util.function.IntSupplier;

class SecuenciaEnMemoria extends SecuenciaService {

    private final Map<String, Integer> contadores = new HashMap<>();

    SecuenciaEnMemoria() {
        super(null);
    }

    @Override
    public int siguiente(String nombre, IntSupplier maximoActual) {
        int actual = Math.max(contadores.getOrDefault(nombre, 0), maximoActual.getAsInt());
        contadores.put(nombre, actual + 1);
        return actual + 1;
    }
}
