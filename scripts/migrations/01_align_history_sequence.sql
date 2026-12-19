-- Solo para instalaciones anteriores con los identificadores de ejemplo 1, 2 y 3.
-- Ejecutar con la API detenida como propietario del esquema de biblioteca.
-- Avanza la secuencia. No modifica préstamos ni filas del historial.
WHENEVER SQLERROR EXIT FAILURE ROLLBACK

DECLARE
    v_maximo NUMBER;
    v_actual NUMBER;
BEGIN
    SELECT NVL(MAX(historial_id), 0) INTO v_maximo FROM Historial_Prestamos;
    LOOP
        SELECT seq_historial_id.NEXTVAL INTO v_actual FROM dual;
        EXIT WHEN v_actual >= v_maximo;
    END LOOP;
END;
/
