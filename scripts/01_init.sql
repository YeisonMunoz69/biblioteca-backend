-- Script DDL para sistema de biblioteca universitaria en Oracle 18c

-- Eliminación de tablas en orden inverso a su dependencia
DROP TABLE Historial_Prestamos CASCADE CONSTRAINTS;
DROP TABLE Libros_Categorias CASCADE CONSTRAINTS;
DROP TABLE Libros_Autores CASCADE CONSTRAINTS;
DROP TABLE Prestamos CASCADE CONSTRAINTS;
DROP TABLE Ejemplares CASCADE CONSTRAINTS;
DROP TABLE Ubicaciones CASCADE CONSTRAINTS;
DROP TABLE Categorias CASCADE CONSTRAINTS;
DROP TABLE Libros CASCADE CONSTRAINTS;
DROP TABLE Autores CASCADE CONSTRAINTS;
DROP TABLE Editoriales CASCADE CONSTRAINTS;
DROP TABLE Usuarios CASCADE CONSTRAINTS;

-- Eliminación de secuencias
DROP SEQUENCE seq_historial_id;
DROP SEQUENCE seq_prestamo_id;
DROP SEQUENCE seq_ejemplar_id;
DROP SEQUENCE seq_ubicacion_id;
DROP SEQUENCE seq_categoria_id;
DROP SEQUENCE seq_autor_id;
DROP SEQUENCE seq_libro_id;
DROP SEQUENCE seq_editorial_id;
DROP SEQUENCE seq_usuario_id;

-- Tabla Usuarios
CREATE TABLE Usuarios (
    usuario_id NUMBER PRIMARY KEY,
    nombre VARCHAR2(50) NOT NULL,
    apellido VARCHAR2(50) NOT NULL,
    email VARCHAR2(100) NOT NULL,
    telefono VARCHAR2(20),
    tipo_usuario VARCHAR2(15) CHECK (tipo_usuario IN ('estudiante', 'profesor', 'administrativo')),
    fecha_registro DATE NOT NULL,
    CONSTRAINT uk_email_usuario UNIQUE (email)
);

-- Tabla Editoriales
CREATE TABLE Editoriales (
    editorial_id NUMBER PRIMARY KEY,
    nombre VARCHAR2(100) NOT NULL,
    pais VARCHAR2(50),
    sitio_web VARCHAR2(200)
);

-- Tabla Autores
CREATE TABLE Autores (
    autor_id NUMBER PRIMARY KEY,
    nombre VARCHAR2(50) NOT NULL,
    apellido VARCHAR2(50) NOT NULL,
    nacionalidad VARCHAR2(50),
    fecha_nacimiento DATE
);

-- Tabla Libros
CREATE TABLE Libros (
    libro_id NUMBER PRIMARY KEY,
    titulo VARCHAR2(200) NOT NULL,
    isbn VARCHAR2(20),
    anio_publicacion NUMBER(4),
    editorial_id NUMBER,
    idioma VARCHAR2(30),
    descripcion CLOB,
    CONSTRAINT uk_isbn UNIQUE (isbn),
    CONSTRAINT fk_editorial FOREIGN KEY (editorial_id) REFERENCES Editoriales(editorial_id)
);

-- Tabla Categorias (con auto-referencia)
CREATE TABLE Categorias (
    categoria_id NUMBER PRIMARY KEY,
    nombre VARCHAR2(100) NOT NULL,
    descripcion CLOB,
    categoria_padre_id NUMBER,
    CONSTRAINT fk_categoria_padre FOREIGN KEY (categoria_padre_id) REFERENCES Categorias(categoria_id)
);

-- Tabla Ubicaciones
CREATE TABLE Ubicaciones (
    ubicacion_id NUMBER PRIMARY KEY,
    edificio VARCHAR2(50) NOT NULL,
    piso VARCHAR2(20),
    seccion VARCHAR2(50),
    estanteria VARCHAR2(50),
    descripcion CLOB
);

-- Tabla Ejemplares
CREATE TABLE Ejemplares (
    ejemplar_id NUMBER PRIMARY KEY,
    libro_id NUMBER NOT NULL,
    estado VARCHAR2(15) CHECK (estado IN ('disponible', 'prestado', 'en reparación')),
    ubicacion_id NUMBER,
    fecha_adquisicion DATE,
    CONSTRAINT fk_libro FOREIGN KEY (libro_id) REFERENCES Libros(libro_id),
    CONSTRAINT fk_ubicacion FOREIGN KEY (ubicacion_id) REFERENCES Ubicaciones(ubicacion_id)
);

-- Tabla Prestamos
CREATE TABLE Prestamos (
    prestamo_id NUMBER PRIMARY KEY,
    usuario_id NUMBER NOT NULL,
    ejemplar_id NUMBER NOT NULL,
    fecha_prestamo DATE NOT NULL,
    fecha_devolucion_prevista DATE NOT NULL,
    fecha_devolucion_real DATE,
    estado VARCHAR2(10) CHECK (estado IN ('activo', 'devuelto', 'atrasado')),
    CONSTRAINT fk_usuario FOREIGN KEY (usuario_id) REFERENCES Usuarios(usuario_id),
    CONSTRAINT fk_ejemplar FOREIGN KEY (ejemplar_id) REFERENCES Ejemplares(ejemplar_id)
);

-- Tabla para relación muchos a muchos entre Libros y Autores
CREATE TABLE Libros_Autores (
    libro_id NUMBER,
    autor_id NUMBER,
    PRIMARY KEY (libro_id, autor_id),
    CONSTRAINT fk_libro_autor FOREIGN KEY (libro_id) REFERENCES Libros(libro_id),
    CONSTRAINT fk_autor_libro FOREIGN KEY (autor_id) REFERENCES Autores(autor_id)
);

-- Tabla para relación muchos a muchos entre Libros y Categorias
CREATE TABLE Libros_Categorias (
    libro_id NUMBER,
    categoria_id NUMBER,
    PRIMARY KEY (libro_id, categoria_id),
    CONSTRAINT fk_libro_categoria FOREIGN KEY (libro_id) REFERENCES Libros(libro_id),
    CONSTRAINT fk_categoria_libro FOREIGN KEY (categoria_id) REFERENCES Categorias(categoria_id)
);

-- Tabla para el historial de cambios en préstamos
CREATE TABLE Historial_Prestamos (
    historial_id NUMBER PRIMARY KEY,
    prestamo_id NUMBER,
    usuario_id NUMBER,
    ejemplar_id NUMBER,
    estado_anterior VARCHAR2(10),
    estado_nuevo VARCHAR2(10),
    fecha_cambio DATE,
    usuario_db VARCHAR2(30)
);

-- Creación de secuencias para los IDs
CREATE SEQUENCE seq_usuario_id START WITH 1 INCREMENT BY 1;
CREATE SEQUENCE seq_editorial_id START WITH 1 INCREMENT BY 1;
CREATE SEQUENCE seq_libro_id START WITH 1 INCREMENT BY 1;
CREATE SEQUENCE seq_autor_id START WITH 1 INCREMENT BY 1;
CREATE SEQUENCE seq_categoria_id START WITH 1 INCREMENT BY 1;
CREATE SEQUENCE seq_ubicacion_id START WITH 1 INCREMENT BY 1;
CREATE SEQUENCE seq_ejemplar_id START WITH 1 INCREMENT BY 1;
CREATE SEQUENCE seq_prestamo_id START WITH 1 INCREMENT BY 1;
CREATE SEQUENCE seq_historial_id START WITH 1 INCREMENT BY 1;

-- Creación de triggers para autoincremento de IDs
CREATE OR REPLACE TRIGGER trg_usuarios_id
BEFORE INSERT ON Usuarios
FOR EACH ROW
BEGIN
    SELECT seq_usuario_id.NEXTVAL INTO :NEW.usuario_id FROM dual;
END;
/

CREATE OR REPLACE TRIGGER trg_editoriales_id
BEFORE INSERT ON Editoriales
FOR EACH ROW
BEGIN
    SELECT seq_editorial_id.NEXTVAL INTO :NEW.editorial_id FROM dual;
END;
/

CREATE OR REPLACE TRIGGER trg_libros_id
BEFORE INSERT ON Libros
FOR EACH ROW
BEGIN
    SELECT seq_libro_id.NEXTVAL INTO :NEW.libro_id FROM dual;
END;
/

CREATE OR REPLACE TRIGGER trg_autores_id
BEFORE INSERT ON Autores
FOR EACH ROW
BEGIN
    SELECT seq_autor_id.NEXTVAL INTO :NEW.autor_id FROM dual;
END;
/

CREATE OR REPLACE TRIGGER trg_categorias_id
BEFORE INSERT ON Categorias
FOR EACH ROW
BEGIN
    SELECT seq_categoria_id.NEXTVAL INTO :NEW.categoria_id FROM dual;
END;
/

CREATE OR REPLACE TRIGGER trg_ubicaciones_id
BEFORE INSERT ON Ubicaciones
FOR EACH ROW
BEGIN
    SELECT seq_ubicacion_id.NEXTVAL INTO :NEW.ubicacion_id FROM dual;
END;
/

CREATE OR REPLACE TRIGGER trg_ejemplares_id
BEFORE INSERT ON Ejemplares
FOR EACH ROW
BEGIN
    SELECT seq_ejemplar_id.NEXTVAL INTO :NEW.ejemplar_id FROM dual;
END;
/

CREATE OR REPLACE TRIGGER trg_prestamos_id
BEFORE INSERT ON Prestamos
FOR EACH ROW
BEGIN
    SELECT seq_prestamo_id.NEXTVAL INTO :NEW.prestamo_id FROM dual;
END;
/


-----------------------------------------------------------------------


-- Triggers para implementar reglas de negocio del sistema de biblioteca universitaria

-- 1. Trigger que establece automáticamente la fecha de devolución prevista según tipo de usuario
CREATE OR REPLACE TRIGGER trg_fecha_devolucion
BEFORE INSERT ON Prestamos
FOR EACH ROW
DECLARE
    v_tipo_usuario VARCHAR2(15);
BEGIN
    -- Si no se especificó la fecha de préstamo, usar la fecha actual
    IF :NEW.fecha_prestamo IS NULL THEN
        :NEW.fecha_prestamo := SYSDATE;
    END IF;
    
    -- Obtener el tipo de usuario
    SELECT tipo_usuario INTO v_tipo_usuario
    FROM Usuarios
    WHERE usuario_id = :NEW.usuario_id;
    
    -- Establecer fecha de devolución según tipo de usuario
    IF v_tipo_usuario = 'estudiante' THEN
        :NEW.fecha_devolucion_prevista := :NEW.fecha_prestamo + 7; -- 7 días
    ELSIF v_tipo_usuario = 'profesor' THEN
        :NEW.fecha_devolucion_prevista := :NEW.fecha_prestamo + 30; -- 30 días
    ELSE -- administrativo
        :NEW.fecha_devolucion_prevista := :NEW.fecha_prestamo + 15; -- 15 días
    END IF;
    
    -- Establecer el estado inicial como 'activo'
    :NEW.estado := 'activo';
END;
/

-- 2. TriggerS que verifica que un usuario no supere el límite de préstamos activos

CREATE GLOBAL TEMPORARY TABLE temp_prestamos_verificar (
  usuario_id NUMBER,
  tipo_usuario VARCHAR2(15),
  cantidad_prestamos NUMBER
) ON COMMIT DELETE ROWS;

CREATE OR REPLACE TRIGGER trg_limite_prestamos_before
BEFORE INSERT ON Prestamos
FOR EACH ROW
DECLARE
  v_tipo_usuario VARCHAR2(15);
  v_cantidad NUMBER;
BEGIN
  -- Obtener el tipo de usuario
  SELECT tipo_usuario INTO v_tipo_usuario
  FROM Usuarios
  WHERE usuario_id = :NEW.usuario_id;
  
  -- Contar préstamos activos
  SELECT COUNT(*) INTO v_cantidad
  FROM Prestamos
  WHERE usuario_id = :NEW.usuario_id 
  AND (estado = 'activo' OR estado = 'atrasado');
  
  -- Almacenar en la tabla temporal
  INSERT INTO temp_prestamos_verificar (usuario_id, tipo_usuario, cantidad_prestamos)
  VALUES (:NEW.usuario_id, v_tipo_usuario, v_cantidad);
END;
/

CREATE OR REPLACE TRIGGER trg_limite_prestamos_after
AFTER INSERT ON Prestamos
DECLARE
  -- Cursor para leer datos de la tabla temporal
  CURSOR c_verificar IS
    SELECT usuario_id, tipo_usuario, cantidad_prestamos
    FROM temp_prestamos_verificar;
    
  v_limite NUMBER;
BEGIN
  -- Verificar cada usuario que realizó préstamos en esta transacción
  FOR r IN c_verificar LOOP
    -- Establecer límite según tipo de usuario
    IF r.tipo_usuario = 'estudiante' THEN
      v_limite := 5;
    ELSIF r.tipo_usuario = 'profesor' THEN
      v_limite := 10;
    ELSE -- administrativo
      v_limite := 3;
    END IF;
    
    -- Verificar si supera el límite
    IF r.cantidad_prestamos >= v_limite THEN
      RAISE_APPLICATION_ERROR(-20002, 'El usuario ha alcanzado el límite de préstamos permitidos (' || v_limite || ')');
    END IF;
  END LOOP;
  
  -- Limpiar la tabla temporal (aunque la cláusula ON COMMIT DELETE ROWS también lo haría)
  DELETE FROM temp_prestamos_verificar;
END;
/

-- 3. Trigger que impide prestar un ejemplar que no está disponible
CREATE OR REPLACE TRIGGER trg_verificar_disponibilidad
BEFORE INSERT ON Prestamos
FOR EACH ROW
DECLARE
    v_estado VARCHAR2(15);
BEGIN
    SELECT estado INTO v_estado
    FROM Ejemplares
    WHERE ejemplar_id = :NEW.ejemplar_id;
    
    IF v_estado != 'disponible' THEN
        RAISE_APPLICATION_ERROR(-20001, 'No se puede prestar un ejemplar que no está disponible');
    END IF;
END;
/

-- 4. Trigger que actualiza automáticamente el estado del ejemplar a 'prestado' cuando se registra un préstamo
CREATE OR REPLACE TRIGGER trg_actualizar_estado_ejemplar
AFTER INSERT ON Prestamos
FOR EACH ROW
BEGIN
    UPDATE Ejemplares 
    SET estado = 'prestado' 
    WHERE ejemplar_id = :NEW.ejemplar_id;
END;
/

-- 5. Trigger que verifica la validez del ISBN antes de insertar o actualizar un libro
CREATE OR REPLACE TRIGGER trg_validar_isbn
BEFORE INSERT OR UPDATE OF isbn ON Libros
FOR EACH ROW
WHEN (NEW.isbn IS NOT NULL)
DECLARE
    v_isbn VARCHAR2(20);
    v_sum NUMBER := 0;
    v_digit NUMBER;
    v_check_digit NUMBER;
    v_is_isbn13 BOOLEAN;
BEGIN
    -- Eliminar guiones o espacios
    v_isbn := REPLACE(REPLACE(:NEW.isbn, '-', ''), ' ', '');
    
    -- Determinar si es ISBN-10 o ISBN-13
    v_is_isbn13 := LENGTH(v_isbn) = 13;
    
    IF v_is_isbn13 THEN
        -- Validación ISBN-13
        FOR i IN 1..12 LOOP
            IF MOD(i, 2) = 1 THEN
                v_sum := v_sum + TO_NUMBER(SUBSTR(v_isbn, i, 1));
            ELSE
                v_sum := v_sum + 3 * TO_NUMBER(SUBSTR(v_isbn, i, 1));
            END IF;
        END LOOP;
        
        v_check_digit := MOD(10 - MOD(v_sum, 10), 10);
        
        IF v_check_digit != TO_NUMBER(SUBSTR(v_isbn, 13, 1)) THEN
            RAISE_APPLICATION_ERROR(-20003, 'ISBN-13 no válido');
        END IF;
    ELSIF LENGTH(v_isbn) = 10 THEN
        -- Validación ISBN-10
        FOR i IN 1..9 LOOP
            v_sum := v_sum + (11 - i) * TO_NUMBER(SUBSTR(v_isbn, i, 1));
        END LOOP;
        
        v_digit := SUBSTR(v_isbn, 10, 1);
        IF v_digit = 'X' THEN
            v_digit := 10;
        ELSE
            v_digit := TO_NUMBER(v_digit);
        END IF;
        
        IF MOD(v_sum + v_digit, 11) != 0 THEN
            RAISE_APPLICATION_ERROR(-20004, 'ISBN-10 no válido');
        END IF;
    ELSE
        RAISE_APPLICATION_ERROR(-20005, 'Formato de ISBN no reconocido');
    END IF;
    
    -- Normalizar formato del ISBN
    :NEW.isbn := v_isbn;
END;
/

-- 6. Trigger que marca automáticamente como 'atrasado' un préstamo cuando pasa la fecha de devolución
CREATE OR REPLACE TRIGGER trg_verificar_atrasos
BEFORE UPDATE ON Prestamos
FOR EACH ROW
BEGIN
    IF :NEW.fecha_devolucion_real IS NULL AND :NEW.fecha_devolucion_prevista < SYSDATE THEN
        :NEW.estado := 'atrasado';
    END IF;
END;
/

-- 7. Trigger que actualiza el estado del ejemplar a 'disponible' cuando se devuelve un libro
-- Crear una tabla temporal para almacenar acciones pendientes
CREATE GLOBAL TEMPORARY TABLE temp_devoluciones (
  prestamo_id NUMBER,
  ejemplar_id NUMBER
) ON COMMIT DELETE ROWS;

-- Modificar el primer trigger para almacenar la información en la tabla temporal
CREATE OR REPLACE TRIGGER trg_marcar_devolucion_part1
AFTER UPDATE OF fecha_devolucion_real ON Prestamos
FOR EACH ROW
WHEN (NEW.fecha_devolucion_real IS NOT NULL AND OLD.fecha_devolucion_real IS NULL)
BEGIN
  -- Guardar los IDs en la tabla temporal
  INSERT INTO temp_devoluciones (prestamo_id, ejemplar_id)
  VALUES (:NEW.prestamo_id, :NEW.ejemplar_id);
END;
/

-- Crear un segundo trigger que se ejecuta después de la sentencia para procesar las acciones
CREATE OR REPLACE TRIGGER trg_marcar_devolucion_part2
AFTER UPDATE OF fecha_devolucion_real ON Prestamos
DECLARE
  CURSOR c_devoluciones IS
    SELECT prestamo_id, ejemplar_id
    FROM temp_devoluciones;
BEGIN
  -- Procesar las acciones pendientes
  FOR r IN c_devoluciones LOOP
    -- Actualizar el estado del ejemplar
    UPDATE Ejemplares 
    SET estado = 'disponible' 
    WHERE ejemplar_id = r.ejemplar_id;
    
    -- Actualizar el estado del préstamo
    UPDATE Prestamos
    SET estado = 'devuelto'
    WHERE prestamo_id = r.prestamo_id;
  END LOOP;
  
  -- Limpiar la tabla temporal (aunque ON COMMIT DELETE ROWS debería hacerlo)
  DELETE FROM temp_devoluciones;
END;
/

-- 8. Trigger que impide eliminar un libro si tiene ejemplares asociados
CREATE OR REPLACE TRIGGER trg_proteger_libros_con_ejemplares
BEFORE DELETE ON Libros
FOR EACH ROW
DECLARE
    v_count NUMBER;
BEGIN
    SELECT COUNT(*) INTO v_count
    FROM Ejemplares
    WHERE libro_id = :OLD.libro_id;
    
    IF v_count > 0 THEN
        RAISE_APPLICATION_ERROR(-20006, 'No se puede eliminar un libro que tiene ejemplares asociados');
    END IF;
END;
/

-- 9. Trigger que registra un historial de cambios en los préstamos
-- Modificación del trigger que registra historial de cambios
CREATE OR REPLACE TRIGGER trg_historial_prestamos
AFTER UPDATE OF estado ON Prestamos
FOR EACH ROW
WHEN (NEW.estado != OLD.estado)
DECLARE
  v_count NUMBER;
  v_historial_id NUMBER;
BEGIN
  -- Verificar si ya existe un registro para este cambio exacto (evitar duplicados)
  SELECT COUNT(*) INTO v_count
  FROM Historial_Prestamos
  WHERE prestamo_id = :NEW.prestamo_id
  AND estado_anterior = :OLD.estado
  AND estado_nuevo = :NEW.estado
  AND usuario_id = :NEW.usuario_id
  AND ejemplar_id = :NEW.ejemplar_id;
  
  -- Solo insertar si no existe un registro idéntico
  IF v_count = 0 THEN
    -- Obtener el siguiente valor de la secuencia
    BEGIN
      SELECT seq_historial_id.NEXTVAL INTO v_historial_id FROM dual;
    EXCEPTION 
      WHEN OTHERS THEN
        -- Si hay algún error con la secuencia, manejar el error
        v_historial_id := NULL;
        FOR r IN (SELECT MAX(historial_id) + 1 AS next_id FROM Historial_Prestamos) LOOP
          v_historial_id := r.next_id;
        END LOOP;
        IF v_historial_id IS NULL THEN
          v_historial_id := 1;
        END IF;
    END;
    
    -- Intentar la inserción con el nuevo ID
    BEGIN
      INSERT INTO Historial_Prestamos (
          historial_id,
          prestamo_id,
          usuario_id,
          ejemplar_id,
          estado_anterior,
          estado_nuevo,
          fecha_cambio,
          usuario_db
      ) VALUES (
          v_historial_id,
          :NEW.prestamo_id,
          :NEW.usuario_id,
          :NEW.ejemplar_id,
          :OLD.estado,
          :NEW.estado,
          SYSDATE,
          USER
      );
    EXCEPTION
      WHEN DUP_VAL_ON_INDEX THEN
        -- Si hay una violación de unicidad, incrementar el ID e intentar de nuevo
        INSERT INTO Historial_Prestamos (
            historial_id,
            prestamo_id,
            usuario_id,
            ejemplar_id,
            estado_anterior,
            estado_nuevo,
            fecha_cambio,
            usuario_db
        ) VALUES (
            v_historial_id + 1,
            :NEW.prestamo_id,
            :NEW.usuario_id,
            :NEW.ejemplar_id,
            :OLD.estado,
            :NEW.estado,
            SYSDATE,
            USER
        );
    END;
  END IF;
END;
/



------------------------------------------------------------------------------------


-- Script DML para sistema de biblioteca universitaria en Oracle 18c

-- 1. Inserción en tabla Editoriales
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Alfaguara', 'España', 'https://www.alfaguara.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Planeta', 'España', 'https://www.planetadelibros.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Penguin Random House', 'Estados Unidos', 'https://www.penguinrandomhouse.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Anagrama', 'España', 'https://www.anagrama-ed.es');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('McGraw-Hill', 'Estados Unidos', 'https://www.mheducation.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Origen Textos', 'Canadá', 'https://www.origentextos.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Única Editorial', 'Países Bajos', 'https://www.únicaeditorial.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Microcosmos Historias', 'Estados Unidos', 'https://www.microcosmoshistorias.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Ensayo Editorial', 'Francia', 'https://www.ensayoeditorial.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Trama Voces', 'Alemania', 'https://www.tramavoces.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Nova Textos', 'Países Bajos', 'https://www.novatextos.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Relato Relatos', 'Colombia', 'https://www.relatorelatos.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Alma Relatos', 'España', 'https://www.almarelatos.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Archivo Narrativa', 'Italia', 'https://www.archivonarrativa.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Única Ensayo', 'Estados Unidos', 'https://www.únicaensayo.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Esencia Narrativa', 'Alemania', 'https://www.esencianarrativa.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Mística Publicaciones', 'Chile', 'https://www.místicapublicaciones.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Nova Relatos', 'Suiza', 'https://www.novarelatos.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Pulso Narrativa', 'Alemania', 'https://www.pulsonarrativa.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Rincón Historias', 'Suiza', 'https://www.rincónhistorias.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Macrocosmos Publicaciones', 'Colombia', 'https://www.macrocosmospublicaciones.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Síntesis Publicaciones', 'México', 'https://www.síntesispublicaciones.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Nexus Ensayo', 'Venezuela', 'https://www.nexusensayo.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Capítulo Editorial', 'España', 'https://www.capítuloeditorial.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Rincón Narrativa', 'España', 'https://www.rincónnarrativa.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Única Voces', 'Uruguay', 'https://www.únicavoces.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Microcosmos Ensayo', 'Perú', 'https://www.microcosmosensayo.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Lumina Historias', 'Chile', 'https://www.luminahistorias.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Mirada Ensayo', 'Nueva Zelanda', 'https://www.miradaensayo.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Armonía Ensayo', 'Venezuela', 'https://www.armoníaensayo.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Armonía Voces', 'Venezuela', 'https://www.armoníavoces.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Alma Ensayo', 'Francia', 'https://www.almaensayo.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Eclipse Ediciones', 'Colombia', 'https://www.eclipseediciones.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Archivo Publicaciones', 'Chile', 'https://www.archivopublicaciones.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Texto Relatos', 'Nueva Zelanda', 'https://www.textorelatos.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Palabra Historias', 'Canadá', 'https://www.palabrahistorias.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Vértice Relatos', 'Chile', 'https://www.vérticerelatos.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Prisma Ediciones', 'Países Bajos', 'https://www.prismaediciones.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Ensayo Textos', 'Suiza', 'https://www.ensayotextos.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Perspectiva Publicaciones', 'Reino Unido', 'https://www.perspectivapublicaciones.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Armonía Narrativa', 'Portugal', 'https://www.armoníanarrativa.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Génesis Narrativa', 'España', 'https://www.génesisnarrativa.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Trama Libros', 'Uruguay', 'https://www.tramalibros.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Esencia Textos', 'Uruguay', 'https://www.esenciatextos.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Armonía Relatos', 'México', 'https://www.armoníarelatos.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Nexus Voces', 'Uruguay', 'https://www.nexusvoces.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Aura Voces', 'Portugal', 'https://www.auravoces.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Voz Publicaciones', 'Brasil', 'https://www.vozpublicaciones.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Círculo Ensayo', 'Portugal', 'https://www.círculoensayo.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Esencia Historias', 'Venezuela', 'https://www.esenciahistorias.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Marea Ensayo', 'Nueva Zelanda', 'https://www.mareaensayo.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Origen Ensayo', 'Uruguay', 'https://www.origenensayo.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Paleta Voces', 'Francia', 'https://www.paletavoces.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Narrativa Narrativa', 'España', 'https://www.narrativanarrativa.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Punto Publicaciones', 'Brasil', 'https://www.puntopublicaciones.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Lectura Narrativa', 'Chile', 'https://www.lecturanarrativa.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Punto Ediciones', 'Brasil', 'https://www.puntoediciones.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Silueta Relatos', 'Países Bajos', 'https://www.siluetarelatos.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Capítulo Ediciones', 'Italia', 'https://www.capítuloediciones.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Idea Narrativa', 'Suiza', 'https://www.ideanarrativa.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Paleta Publicaciones', 'Colombia', 'https://www.paletapublicaciones.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Idea Ensayo', 'Uruguay', 'https://www.ideaensayo.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Esencia Libros', 'Perú', 'https://www.esencialibros.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Pulso Editorial', 'Brasil', 'https://www.pulsoeditorial.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Marea Textos', 'Argentina', 'https://www.mareatextos.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Archivo Editorial', 'Venezuela', 'https://www.archivoeditorial.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Ritmo Relatos', 'Venezuela', 'https://www.ritmorelatos.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Destino Historias', 'Nueva Zelanda', 'https://www.destinohistorias.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Lumina Ediciones', 'Australia', 'https://www.luminaediciones.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Síntesis Relatos', 'Perú', 'https://www.síntesisrelatos.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Prisma Narrativa', 'Venezuela', 'https://www.prismanarrativa.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Génesis Historias', 'España', 'https://www.génesishistorias.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Relato Textos', 'Países Bajos', 'https://www.relatotextos.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Síntesis Ensayo', 'Portugal', 'https://www.síntesisensayo.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Ritmo Editorial', 'Chile', 'https://www.ritmoeditorial.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Única Ediciones', 'Argentina', 'https://www.únicaediciones.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Horizonte Narrativa', 'Chile', 'https://www.horizontenarrativa.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Verso Ediciones', 'Venezuela', 'https://www.versoediciones.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Eclipse Textos', 'Uruguay', 'https://www.eclipsetextos.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Brújula Textos', 'Francia', 'https://www.brújulatextos.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Lectura Ediciones', 'Perú', 'https://www.lecturaediciones.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Origen Publicaciones', 'Francia', 'https://www.origenpublicaciones.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Armonía Historias', 'Canadá', 'https://www.armoníahistorias.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Punto Libros', 'Perú', 'https://www.puntolibros.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Punto Relatos', 'Brasil', 'https://www.puntorelatos.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Origen Ediciones', 'Países Bajos', 'https://www.origenediciones.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Pulso Publicaciones', 'Francia', 'https://www.pulsopublicaciones.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Texto Ediciones', 'Australia', 'https://www.textoediciones.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Ensayo Narrativa', 'Australia', 'https://www.ensayonarrativa.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Trama Textos', 'Venezuela', 'https://www.tramatextos.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Voz Relatos', 'Perú', 'https://www.vozrelatos.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Mirada Narrativa', 'Portugal', 'https://www.miradanarrativa.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Brújula Editorial', 'Venezuela', 'https://www.brújulaeditorial.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Armonía Ediciones', 'Alemania', 'https://www.armoníaediciones.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Origen Historias', 'Argentina', 'https://www.origenhistorias.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Silueta Ediciones', 'Perú', 'https://www.siluetaediciones.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Nexus Publicaciones', 'Australia', 'https://www.nexuspublicaciones.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Punto Textos', 'Brasil', 'https://www.puntotextos.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Rincón Voces', 'Australia', 'https://www.rincónvoces.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Prisma Editorial', 'España', 'https://www.prismaeditorial.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Macrocosmos Voces', 'Alemania', 'https://www.macrocosmosvoces.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Lectura Ensayo', 'Alemania', 'https://www.lecturaensayo.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Lectura Textos', 'Chile', 'https://www.lecturatextos.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Relato Editorial', 'Canadá', 'https://www.relatoeditorial.com');
INSERT INTO Editoriales (nombre, pais, sitio_web) VALUES ('Esencia Publicaciones', 'Nueva Zelanda', 'https://www.esenciapublicaciones.com');


-- 2. Inserción en tabla Autores
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Gabriel', 'García Márquez', 'Colombiana', TO_DATE('06-03-1927', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Isabel', 'Allende', 'Chilena', TO_DATE('02-08-1942', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Julio', 'Cortázar', 'Argentina', TO_DATE('26-08-1914', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Stephen', 'King', 'Estadounidense', TO_DATE('21-09-1947', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Jane', 'Austen', 'Británica', TO_DATE('16-12-1775', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Mario', 'Vargas Llosa', 'Peruana', TO_DATE('28-03-1936', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Thomas', 'Cormen', 'Estadounidense', TO_DATE('13-02-1956', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Charles', 'Leiserson', 'Estadounidense', TO_DATE('10-10-1953', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Carlos', 'Gómez', 'España', TO_DATE('23-11-1875', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('María', 'Rodríguez', 'Colombia', TO_DATE('05-04-1921', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Juan', 'López', 'México', TO_DATE('19-08-1888', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Ana', 'Martínez', 'Argentina', TO_DATE('30-01-1903', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Luis', 'Sánchez', 'Chile', TO_DATE('12-06-1854', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Carmen', 'Pérez', 'España', TO_DATE('27-09-1877', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('José', 'García', 'Perú', TO_DATE('14-02-1899', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Laura', 'Díaz', 'Brasil', TO_DATE('08-03-1870', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Miguel', 'Fernández', 'Estados Unidos', TO_DATE('31-12-1892', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Elena', 'Torres', 'Italia', TO_DATE('04-07-1994', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('David', 'Ramírez', 'Colombia', TO_DATE('11-11-1911', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Sofía', 'Flores', 'Chile', TO_DATE('25-02-1954', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Andrés', 'Rivera', 'Argentina', TO_DATE('17-10-1907', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Lucía', 'Guzmán', 'México', TO_DATE('09-09-1930', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Javier', 'Morales', 'Colombia', TO_DATE('02-05-1922', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Patricia', 'Reyes', 'España', TO_DATE('01-04-1942', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Pablo', 'Ortiz', 'Chile', TO_DATE('11-06-1891', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Isabel', 'Rubio', 'Perú', TO_DATE('24-07-1988', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Raúl', 'Castillo', 'Japón', TO_DATE('07-06-1811', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Daniela', 'Castro', 'Francia', TO_DATE('28-06-1895', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Fernando', 'Ramírez', 'Perú', TO_DATE('29-06-1959', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Valeria', 'Herrera', 'Estados Unidos', TO_DATE('30-06-1988', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Alberto', 'Ortiz', 'Reino Unido', TO_DATE('15-05-1935', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Gabriela', 'Medina', 'Italia', TO_DATE('05-06-1887', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Ricardo', 'Escobar', 'Países Bajos', TO_DATE('26-07-1815', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Antonia', 'Arias', 'Estados Unidos', TO_DATE('14-10-1832', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Diego', 'Cruz', 'Australia', TO_DATE('28-07-1854', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Natalia', 'Silva', 'España', TO_DATE('01-10-1939', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Roberto', 'Paredes', 'Italia', TO_DATE('27-11-1900', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Adriana', 'Reyes', 'Argentina', TO_DATE('13-02-1967', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Óscar', 'Marín', 'India', TO_DATE('14-11-1993', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Beatriz', 'Gómez', 'Alemania', TO_DATE('24-07-1980', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Manuel', 'Castillo', 'Japón', TO_DATE('02-04-1876', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Carolina', 'Castro', 'Chile', TO_DATE('15-08-1919', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Francisco', 'Ramírez', 'Argentina', TO_DATE('22-12-1899', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Verónica', 'Reyes', 'México', TO_DATE('11-01-1905', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Víctor', 'Ortiz', 'Perú', TO_DATE('19-08-1973', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Bianca', 'Guzmán', 'Brasil', TO_DATE('13-07-1858', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Ángel', 'Muñoz', 'Colombia', TO_DATE('05-05-1944', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Dolores', 'Bravo', 'España', TO_DATE('21-03-1865', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Hugo', 'Bustos', 'Chile', TO_DATE('12-10-1912', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Amelia', 'Arias', 'Argentina', TO_DATE('23-11-1908', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Sergio', 'Cabrera', 'Italia', TO_DATE('30-06-1920', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Elisa', 'Luna', 'Francia', TO_DATE('14-02-1937', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Álvaro', 'Salinas', 'Estados Unidos', TO_DATE('15-03-1804', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Mónica', 'Paredes', 'Japón', TO_DATE('01-01-1805', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Raquel', 'Torres', 'Noruega', TO_DATE('13-03-1973', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Eduardo', 'Navarro', 'Rusia', TO_DATE('02-09-1922', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Iván', 'Navarro', 'España', TO_DATE('29-12-1958', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Carlos', 'Pérez', 'Perú', TO_DATE('30-12-1998', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('María', 'Morales', 'Reino Unido', TO_DATE('19-08-1973', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Juan', 'Suárez', 'Portugal', TO_DATE('12-12-1944', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Ana', 'Rojas', 'Reino Unido', TO_DATE('15-03-1871', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Luis', 'Rubio', 'Francia', TO_DATE('24-07-1980', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Carmen', 'Torres', 'India', TO_DATE('08-08-1990', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('José', 'Valenzuela', 'Rusia', TO_DATE('18-03-1832', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Laura', 'Sánchez', 'Estados Unidos', TO_DATE('29-04-1838', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Miguel', 'Arias', 'México', TO_DATE('16-03-1877', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Elena', 'Hernández', 'Brasil', TO_DATE('13-07-1858', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('David', 'Gómez', 'Colombia', TO_DATE('05-05-1944', 'DD-MM-YYYY'));
INSERT INTO Autores (nombre, apellido, nacionalidad, fecha_nacimiento) VALUES ('Sofía', 'Ramírez', 'España', TO_DATE('21-03-1865', 'DD-MM-YYYY'));


-- 3. Inserción en tabla Categorias (principales)
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id) VALUES ('Literatura', 'Obras literarias de diversos géneros', NULL);
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id) VALUES ('Ciencias', 'Libros de divulgación científica', NULL);
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id) VALUES ('Informática', 'Libros sobre tecnología y computación', NULL);
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id) VALUES ('Historia', 'Libros sobre acontecimientos históricos', NULL);
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id) VALUES ('Arte', 'Libros relacionados con las artes visuales y plásticas', NULL);
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id) VALUES ('Biografía', 'Relatos de vida y autobiografías de personajes célebres', NULL);
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id) VALUES ('Viajes', 'Guías y relatos de experiencias de viaje alrededor del mundo', NULL);
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id) VALUES ('Filosofía', 'Obras sobre corrientes y pensadores filosóficos', NULL);
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id) VALUES ('Psicología', 'Estudios y divulgación de la mente y el comportamiento humano', NULL);
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id) VALUES ('Religión', 'Textos sagrados, teología y estudios comparativos de religiones', NULL);
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id) VALUES ('Economía', 'Análisis y teoría de la economía y las finanzas', NULL);
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id) VALUES ('Derecho', 'Manuales y comentarios de normas y jurisprudencia', NULL);
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id) VALUES ('Negocios', 'Estrategias empresariales, management y emprendimiento', NULL);
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id) VALUES ('Autoayuda', 'Guías para el desarrollo personal y la mejora de hábitos', NULL);
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id) VALUES ('Salud', 'Temas de medicina, nutrición y bienestar físico', NULL);
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id) VALUES ('Cocina', 'Recetarios y técnicas culinarias de distintas gastronomías', NULL);
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id) VALUES ('Deporte', 'Entrenamiento, biografías deportivas y gestión deportiva', NULL);
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id) VALUES ('Infantil', 'Historias y libros ilustrados para niños', NULL);
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id) VALUES ('Juvenil', 'Novelas y series dirigidas a lectores jóvenes', NULL);
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id) VALUES ('Poesía', 'Colecciones de poemas y antologías líricas', NULL);
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id) VALUES ('Teatro', 'Obras y ensayos sobre dramaturgia y puesta en escena', NULL);
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id) VALUES ('Música', 'Biografías de músicos, teoría musical y crítica', NULL);
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id) VALUES ('Ensayo', 'Reflexiones y análisis sobre diversos temas de actualidad', NULL);
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id) VALUES ('Misterio', 'Novelas y relatos con tramas de suspense e intriga', NULL);
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id) VALUES ('Fantasía', 'Historias ambientadas en mundos imaginarios y mágicos', NULL);
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id) VALUES ('Ciencia Ficción', 'Narrativa basada en avances científicos y tecnológicos', NULL);
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id) VALUES ('Thriller', 'Relatos intensos con ritmo acelerado y giros inesperados', NULL);
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id) VALUES ('Romántica', 'Novelas centradas en relaciones amorosas y emociones', NULL);
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id) VALUES ('Educación', 'Textos pedagógicos y metodologías de enseñanza', NULL);
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id) VALUES ('Manga', 'Historietas japonesas en formato de cómic', NULL);
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id) VALUES ('Cómic', 'Historietas y novelas gráficas de diversos estilos', NULL);
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id) VALUES ('Novela Gráfica', 'Obras extensas de narrativa ilustrada', NULL);
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id) VALUES ('Arquitectura', 'Diseño, teoría y práctica de la arquitectura', NULL);
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id) VALUES ('Fotografía', 'Técnicas, historia y portfolios de fotografía artística', NULL);


-- 4. Inserción en tabla Categorias (subcategorías)
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id) 
SELECT 'Novela', 'Obras narrativas de ficción', categoria_id FROM Categorias WHERE nombre = 'Literatura';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id) 
SELECT 'Poesía', 'Composiciones literarias en verso', categoria_id FROM Categorias WHERE nombre = 'Literatura';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id) 
SELECT 'Programación', 'Libros sobre lenguajes y técnicas de programación', categoria_id FROM Categorias WHERE nombre = 'Informática';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id) 
SELECT 'Bases de Datos', 'Libros sobre gestión y diseño de bases de datos', categoria_id FROM Categorias WHERE nombre = 'Informática';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id) 
SELECT 'Recursos y Herramientas de Romántica', 'Libros de romántica que tratan sobre recursos y herramientas.', categoria_id FROM Categorias WHERE nombre = 'Romántica';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id) 
SELECT 'Perspectivas de Romántica', 'Libros de romántica que tratan sobre perspectivas.', categoria_id FROM Categorias WHERE nombre = 'Romántica';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Introducción de Educación', 'Libros de educación que tratan sobre introducción.', categoria_id FROM Categorias WHERE nombre = 'Educación';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Fundamentos de Educación', 'Libros de educación que tratan sobre fundamentos.', categoria_id FROM Categorias WHERE nombre = 'Educación';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Técnicas Prácticas de Educación', 'Libros de educación que tratan sobre técnicas prácticas.', categoria_id FROM Categorias WHERE nombre = 'Educación';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Teoría Avanzada de Educación', 'Libros de educación que tratan sobre teoría avanzada.', categoria_id FROM Categorias WHERE nombre = 'Educación';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Casos de Estudio de Educación', 'Libros de educación que tratan sobre casos de estudio.', categoria_id FROM Categorias WHERE nombre = 'Educación';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Metodologías de Educación', 'Libros de educación que tratan sobre metodologías.', categoria_id FROM Categorias WHERE nombre = 'Educación';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Historia de de Educación', 'Libros de educación que tratan sobre historia de.', categoria_id FROM Categorias WHERE nombre = 'Educación';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Aplicaciones de Educación', 'Libros de educación que tratan sobre aplicaciones.', categoria_id FROM Categorias WHERE nombre = 'Educación';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Tendencias de Educación', 'Libros de educación que tratan sobre tendencias.', categoria_id FROM Categorias WHERE nombre = 'Educación';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Desafíos de Educación', 'Libros de educación que tratan sobre desafíos.', categoria_id FROM Categorias WHERE nombre = 'Educación';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Conceptos Clave de Educación', 'Libros de educación que tratan sobre conceptos clave.', categoria_id FROM Categorias WHERE nombre = 'Educación';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Para Principiantes de Educación', 'Libros de educación que tratan sobre para principiantes.', categoria_id FROM Categorias WHERE nombre = 'Educación';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Para Expertos de Educación', 'Libros de educación que tratan sobre para expertos.', categoria_id FROM Categorias WHERE nombre = 'Educación';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Recursos y Herramientas de Educación', 'Libros de educación que tratan sobre recursos y herramientas.', categoria_id FROM Categorias WHERE nombre = 'Educación';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Perspectivas de Educación', 'Libros de educación que tratan sobre perspectivas.', categoria_id FROM Categorias WHERE nombre = 'Educación';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Introducción de Manga', 'Libros de manga que tratan sobre introducción.', categoria_id FROM Categorias WHERE nombre = 'Manga';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Fundamentos de Manga', 'Libros de manga que tratan sobre fundamentos.', categoria_id FROM Categorias WHERE nombre = 'Manga';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Técnicas Prácticas de Manga', 'Libros de manga que tratan sobre técnicas prácticas.', categoria_id FROM Categorias WHERE nombre = 'Manga';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Teoría Avanzada de Manga', 'Libros de manga que tratan sobre teoría avanzada.', categoria_id FROM Categorias WHERE nombre = 'Manga';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Casos de Estudio de Manga', 'Libros de manga que tratan sobre casos de estudio.', categoria_id FROM Categorias WHERE nombre = 'Manga';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Metodologías de Manga', 'Libros de manga que tratan sobre metodologías.', categoria_id FROM Categorias WHERE nombre = 'Manga';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Historia de de Manga', 'Libros de manga que tratan sobre historia de.', categoria_id FROM Categorias WHERE nombre = 'Manga';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Aplicaciones de Manga', 'Libros de manga que tratan sobre aplicaciones.', categoria_id FROM Categorias WHERE nombre = 'Manga';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Tendencias de Manga', 'Libros de manga que tratan sobre tendencias.', categoria_id FROM Categorias WHERE nombre = 'Manga';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Desafíos de Manga', 'Libros de manga que tratan sobre desafíos.', categoria_id FROM Categorias WHERE nombre = 'Manga';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Conceptos Clave de Manga', 'Libros de manga que tratan sobre conceptos clave.', categoria_id FROM Categorias WHERE nombre = 'Manga';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Para Principiantes de Manga', 'Libros de manga que tratan sobre para principiantes.', categoria_id FROM Categorias WHERE nombre = 'Manga';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Para Expertos de Manga', 'Libros de manga que tratan sobre para expertos.', categoria_id FROM Categorias WHERE nombre = 'Manga';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Recursos y Herramientas de Manga', 'Libros de manga que tratan sobre recursos y herramientas.', categoria_id FROM Categorias WHERE nombre = 'Manga';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Perspectivas de Manga', 'Libros de manga que tratan sobre perspectivas.', categoria_id FROM Categorias WHERE nombre = 'Manga';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Introducción de Cómic', 'Libros de cómic que tratan sobre introducción.', categoria_id FROM Categorias WHERE nombre = 'Cómic';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Fundamentos de Cómic', 'Libros de cómic que tratan sobre fundamentos.', categoria_id FROM Categorias WHERE nombre = 'Cómic';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Técnicas Prácticas de Cómic', 'Libros de cómic que tratan sobre técnicas prácticas.', categoria_id FROM Categorias WHERE nombre = 'Cómic';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Teoría Avanzada de Cómic', 'Libros de cómic que tratan sobre teoría avanzada.', categoria_id FROM Categorias WHERE nombre = 'Cómic';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Casos de Estudio de Cómic', 'Libros de cómic que tratan sobre casos de estudio.', categoria_id FROM Categorias WHERE nombre = 'Cómic';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Metodologías de Cómic', 'Libros de cómic que tratan sobre metodologías.', categoria_id FROM Categorias WHERE nombre = 'Cómic';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Historia de de Cómic', 'Libros de cómic que tratan sobre historia de.', categoria_id FROM Categorias WHERE nombre = 'Cómic';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Aplicaciones de Cómic', 'Libros de cómic que tratan sobre aplicaciones.', categoria_id FROM Categorias WHERE nombre = 'Cómic';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Tendencias de Cómic', 'Libros de cómic que tratan sobre tendencias.', categoria_id FROM Categorias WHERE nombre = 'Cómic';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Desafíos de Cómic', 'Libros de cómic que tratan sobre desafíos.', categoria_id FROM Categorias WHERE nombre = 'Cómic';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Conceptos Clave de Cómic', 'Libros de cómic que tratan sobre conceptos clave.', categoria_id FROM Categorias WHERE nombre = 'Cómic';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Para Principiantes de Cómic', 'Libros de cómic que tratan sobre para principiantes.', categoria_id FROM Categorias WHERE nombre = 'Cómic';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Para Expertos de Cómic', 'Libros de cómic que tratan sobre para expertos.', categoria_id FROM Categorias WHERE nombre = 'Cómic';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Recursos y Herramientas de Cómic', 'Libros de cómic que tratan sobre recursos y herramientas.', categoria_id FROM Categorias WHERE nombre = 'Cómic';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Perspectivas de Cómic', 'Libros de cómic que tratan sobre perspectivas.', categoria_id FROM Categorias WHERE nombre = 'Cómic';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Introducción de Novela Gráfica', 'Libros de novela gráfica que tratan sobre introducción.', categoria_id FROM Categorias WHERE nombre = 'Novela Gráfica';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Fundamentos de Novela Gráfica', 'Libros de novela gráfica que tratan sobre fundamentos.', categoria_id FROM Categorias WHERE nombre = 'Novela Gráfica';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Técnicas Prácticas de Novela Gráfica', 'Libros de novela gráfica que tratan sobre técnicas prácticas.', categoria_id FROM Categorias WHERE nombre = 'Novela Gráfica';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Teoría Avanzada de Novela Gráfica', 'Libros de novela gráfica que tratan sobre teoría avanzada.', categoria_id FROM Categorias WHERE nombre = 'Novela Gráfica';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Casos de Estudio de Novela Gráfica', 'Libros de novela gráfica que tratan sobre casos de estudio.', categoria_id FROM Categorias WHERE nombre = 'Novela Gráfica';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Metodologías de Novela Gráfica', 'Libros de novela gráfica que tratan sobre metodologías.', categoria_id FROM Categorias WHERE nombre = 'Novela Gráfica';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Historia de de Novela Gráfica', 'Libros de novela gráfica que tratan sobre historia de.', categoria_id FROM Categorias WHERE nombre = 'Novela Gráfica';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Aplicaciones de Novela Gráfica', 'Libros de novela gráfica que tratan sobre aplicaciones.', categoria_id FROM Categorias WHERE nombre = 'Novela Gráfica';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Tendencias de Novela Gráfica', 'Libros de novela gráfica que tratan sobre tendencias.', categoria_id FROM Categorias WHERE nombre = 'Novela Gráfica';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Desafíos de Novela Gráfica', 'Libros de novela gráfica que tratan sobre desafíos.', categoria_id FROM Categorias WHERE nombre = 'Novela Gráfica';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Conceptos Clave de Novela Gráfica', 'Libros de novela gráfica que tratan sobre conceptos clave.', categoria_id FROM Categorias WHERE nombre = 'Novela Gráfica';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Para Principiantes de Novela Gráfica', 'Libros de novela gráfica que tratan sobre para principiantes.', categoria_id FROM Categorias WHERE nombre = 'Novela Gráfica';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Para Expertos de Novela Gráfica', 'Libros de novela gráfica que tratan sobre para expertos.', categoria_id FROM Categorias WHERE nombre = 'Novela Gráfica';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Recursos y Herramientas de Novela Gráfica', 'Libros de novela gráfica que tratan sobre recursos y herramientas.', categoria_id FROM Categorias WHERE nombre = 'Novela Gráfica';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Perspectivas de Novela Gráfica', 'Libros de novela gráfica que tratan sobre perspectivas.', categoria_id FROM Categorias WHERE nombre = 'Novela Gráfica';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Introducción de Arquitectura', 'Libros de arquitectura que tratan sobre introducción.', categoria_id FROM Categorias WHERE nombre = 'Arquitectura';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Fundamentos de Arquitectura', 'Libros de arquitectura que tratan sobre fundamentos.', categoria_id FROM Categorias WHERE nombre = 'Arquitectura';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Técnicas Prácticas de Arquitectura', 'Libros de arquitectura que tratan sobre técnicas prácticas.', categoria_id FROM Categorias WHERE nombre = 'Arquitectura';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Teoría Avanzada de Arquitectura', 'Libros de arquitectura que tratan sobre teoría avanzada.', categoria_id FROM Categorias WHERE nombre = 'Arquitectura';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Casos de Estudio de Arquitectura', 'Libros de arquitectura que tratan sobre casos de estudio.', categoria_id FROM Categorias WHERE nombre = 'Arquitectura';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Metodologías de Arquitectura', 'Libros de arquitectura que tratan sobre metodologías.', categoria_id FROM Categorias WHERE nombre = 'Arquitectura';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Historia de de Arquitectura', 'Libros de arquitectura que tratan sobre historia de.', categoria_id FROM Categorias WHERE nombre = 'Arquitectura';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Aplicaciones de Arquitectura', 'Libros de arquitectura que tratan sobre aplicaciones.', categoria_id FROM Categorias WHERE nombre = 'Arquitectura';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Tendencias de Arquitectura', 'Libros de arquitectura que tratan sobre tendencias.', categoria_id FROM Categorias WHERE nombre = 'Arquitectura';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Desafíos de Arquitectura', 'Libros de arquitectura que tratan sobre desafíos.', categoria_id FROM Categorias WHERE nombre = 'Arquitectura';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Conceptos Clave de Arquitectura', 'Libros de arquitectura que tratan sobre conceptos clave.', categoria_id FROM Categorias WHERE nombre = 'Arquitectura';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Para Principiantes de Arquitectura', 'Libros de arquitectura que tratan sobre para principiantes.', categoria_id FROM Categorias WHERE nombre = 'Arquitectura';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Para Expertos de Arquitectura', 'Libros de arquitectura que tratan sobre para expertos.', categoria_id FROM Categorias WHERE nombre = 'Arquitectura';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Recursos y Herramientas de Arquitectura', 'Libros de arquitectura que tratan sobre recursos y herramientas.', categoria_id FROM Categorias WHERE nombre = 'Arquitectura';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Perspectivas de Arquitectura', 'Libros de arquitectura que tratan sobre perspectivas.', categoria_id FROM Categorias WHERE nombre = 'Arquitectura';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Introducción de Fotografía', 'Libros de fotografía que tratan sobre introducción.', categoria_id FROM Categorias WHERE nombre = 'Fotografía';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Fundamentos de Fotografía', 'Libros de fotografía que tratan sobre fundamentos.', categoria_id FROM Categorias WHERE nombre = 'Fotografía';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Técnicas Prácticas de Fotografía', 'Libros de fotografía que tratan sobre técnicas prácticas.', categoria_id FROM Categorias WHERE nombre = 'Fotografía';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Teoría Avanzada de Fotografía', 'Libros de fotografía que tratan sobre teoría avanzada.', categoria_id FROM Categorias WHERE nombre = 'Fotografía';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Casos de Estudio de Fotografía', 'Libros de fotografía que tratan sobre casos de estudio.', categoria_id FROM Categorias WHERE nombre = 'Fotografía';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Metodologías de Fotografía', 'Libros de fotografía que tratan sobre metodologías.', categoria_id FROM Categorias WHERE nombre = 'Fotografía';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Historia de de Fotografía', 'Libros de fotografía que tratan sobre historia de.', categoria_id FROM Categorias WHERE nombre = 'Fotografía';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Aplicaciones de Fotografía', 'Libros de fotografía que tratan sobre aplicaciones.', categoria_id FROM Categorias WHERE nombre = 'Fotografía';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Tendencias de Fotografía', 'Libros de fotografía que tratan sobre tendencias.', categoria_id FROM Categorias WHERE nombre = 'Fotografía';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Desafíos de Fotografía', 'Libros de fotografía que tratan sobre desafíos.', categoria_id FROM Categorias WHERE nombre = 'Fotografía';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Conceptos Clave de Fotografía', 'Libros de fotografía que tratan sobre conceptos clave.', categoria_id FROM Categorias WHERE nombre = 'Fotografía';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Para Principiantes de Fotografía', 'Libros de fotografía que tratan sobre para principiantes.', categoria_id FROM Categorias WHERE nombre = 'Fotografía';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Para Expertos de Fotografía', 'Libros de fotografía que tratan sobre para expertos.', categoria_id FROM Categorias WHERE nombre = 'Fotografía';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Recursos y Herramientas de Fotografía', 'Libros de fotografía que tratan sobre recursos y herramientas.', categoria_id FROM Categorias WHERE nombre = 'Fotografía';
INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Perspectivas de Fotografía', 'Libros de fotografía que tratan sobre perspectivas.', categoria_id FROM Categorias WHERE nombre = 'Fotografía';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Física Teórica', 'Libros de ciencias sobre física teórica', categoria_id
FROM Categorias WHERE nombre = 'Ciencias';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Química Orgánica', 'Libros de ciencias sobre química orgánica', categoria_id
FROM Categorias WHERE nombre = 'Ciencias';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Biología Molecular', 'Libros de ciencias sobre biología molecular', categoria_id
FROM Categorias WHERE nombre = 'Ciencias';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Historia Medieval', 'Libros de historia centrados en la Edad Media', categoria_id
FROM Categorias WHERE nombre = 'Historia';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Historia Contemporánea', 'Libros de historia sobre la época moderna y reciente', categoria_id
FROM Categorias WHERE nombre = 'Historia';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Historia de América Latina', 'Estudios históricos de países latinoamericanos', categoria_id
FROM Categorias WHERE nombre = 'Historia';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Historia del Arte', 'Libros sobre la evolución del arte a través del tiempo', categoria_id
FROM Categorias WHERE nombre = 'Arte';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Técnicas de Pintura', 'Manuales de métodos y estilos para pintar', categoria_id
FROM Categorias WHERE nombre = 'Arte';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Arte Contemporáneo', 'Obras y análisis del arte de la era moderna', categoria_id
FROM Categorias WHERE nombre = 'Arte';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Autobiografías Literarias', 'Relatos de vida escritos por los propios autores', categoria_id
FROM Categorias WHERE nombre = 'Biografía';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Biografías de Líderes', 'Estudios de vida de figuras políticas y sociales', categoria_id
FROM Categorias WHERE nombre = 'Biografía';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Biografías de Artistas', 'Vida y obra de creadores plásticos y musicales', categoria_id
FROM Categorias WHERE nombre = 'Biografía';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Guías de Destinos', 'Libros con información práctica de lugares para viajar', categoria_id
FROM Categorias WHERE nombre = 'Viajes';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Relatos de Aventuras', 'Historias de viajes y exploraciones inolvidables', categoria_id
FROM Categorias WHERE nombre = 'Viajes';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Consejos de Viaje', 'Recomendaciones y tips para planificar viajes', categoria_id
FROM Categorias WHERE nombre = 'Viajes';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Filosofía Antigua', 'Obras de pensadores clásicos de la antigüedad', categoria_id
FROM Categorias WHERE nombre = 'Filosofía';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Filosofía Moderna', 'Textos de corrientes filosóficas contemporáneas', categoria_id
FROM Categorias WHERE nombre = 'Filosofía';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Ética Aplicada', 'Estudios de principios éticos en la vida cotidiana', categoria_id
FROM Categorias WHERE nombre = 'Filosofía';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Psicología Clínica', 'Libros sobre diagnóstico y tratamiento psicológico', categoria_id
FROM Categorias WHERE nombre = 'Psicología';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Psicología del Desarrollo', 'Obras sobre el crecimiento y cambios humanos', categoria_id
FROM Categorias WHERE nombre = 'Psicología';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Psicología Social', 'Estudios de cómo el entorno influye en la conducta', categoria_id
FROM Categorias WHERE nombre = 'Psicología';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Estudios Teológicos', 'Textos académicos sobre doctrinas religiosas', categoria_id
FROM Categorias WHERE nombre = 'Religión';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Religiones Comparadas', 'Análisis de similitudes y diferencias entre fe', categoria_id
FROM Categorias WHERE nombre = 'Religión';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Espiritualidad Práctica', 'Guías de prácticas religiosas y meditación', categoria_id
FROM Categorias WHERE nombre = 'Religión';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Microeconomía', 'Libros sobre el comportamiento de los agentes económicos', categoria_id
FROM Categorias WHERE nombre = 'Economía';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Macroeconomía', 'Estudios de indicadores y políticas económicas globales', categoria_id
FROM Categorias WHERE nombre = 'Economía';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Economía Internacional', 'Análisis de comercio y finanzas entre países', categoria_id
FROM Categorias WHERE nombre = 'Economía';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Derecho Constitucional', 'Textos sobre la organización del Estado y leyes fundamentales', categoria_id
FROM Categorias WHERE nombre = 'Derecho';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Derecho Penal', 'Obras sobre tipificación de delitos y sanciones', categoria_id
FROM Categorias WHERE nombre = 'Derecho';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Derecho Laboral', 'Libros sobre normas y relaciones de trabajo', categoria_id
FROM Categorias WHERE nombre = 'Derecho';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Gestión Empresarial', 'Manuales de administración y dirección de empresas', categoria_id
FROM Categorias WHERE nombre = 'Negocios';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Emprendimiento Innovador', 'Guías para crear startups y negocios disruptivos', categoria_id
FROM Categorias WHERE nombre = 'Negocios';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Marketing Estratégico', 'Libros sobre planificación y posicionamiento de marca', categoria_id
FROM Categorias WHERE nombre = 'Negocios';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Desarrollo de Hábitos', 'Obras para establecer rutinas y hábitos positivos', categoria_id
FROM Categorias WHERE nombre = 'Autoayuda';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Mindfulness y Bienestar', 'Guías de meditación y atención plena', categoria_id
FROM Categorias WHERE nombre = 'Autoayuda';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Motivación Personal', 'Libros para inspirar crecimiento y superación', categoria_id
FROM Categorias WHERE nombre = 'Autoayuda';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Nutrición y Dietética', 'Textos sobre alimentación equilibrada y salud', categoria_id
FROM Categorias WHERE nombre = 'Salud';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Medicina Preventiva', 'Libros sobre prevención y promoción de la salud', categoria_id
FROM Categorias WHERE nombre = 'Salud';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Salud Mental', 'Obras dedicadas al cuidado y estudio de la mente', categoria_id
FROM Categorias WHERE nombre = 'Salud';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Cocina Internacional', 'Recetarios de gastronomías de distintos países', categoria_id
FROM Categorias WHERE nombre = 'Cocina';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Repostería Creativa', 'Manuales y técnicas para postres innovadores', categoria_id
FROM Categorias WHERE nombre = 'Cocina';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Cocina Saludable', 'Libros de recetas con enfoque en nutrición', categoria_id
FROM Categorias WHERE nombre = 'Cocina';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Entrenamiento Deportivo', 'Manuales de rutinas y ejercicios atléticos', categoria_id
FROM Categorias WHERE nombre = 'Deporte';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Psicología del Deporte', 'Estudios de la mente aplicada al rendimiento físico', categoria_id
FROM Categorias WHERE nombre = 'Deporte';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Gestión Deportiva', 'Libros sobre administración de organizaciones deportivas', categoria_id
FROM Categorias WHERE nombre = 'Deporte';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Cuentos Ilustrados', 'Historias infantiles acompañadas de ilustraciones', categoria_id
FROM Categorias WHERE nombre = 'Infantil';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Educación Temprana', 'Textos sobre métodos de enseñanza para niños pequeños', categoria_id
FROM Categorias WHERE nombre = 'Infantil';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Juegos y Actividades', 'Guías de dinámicas lúdicas para el desarrollo infantil', categoria_id
FROM Categorias WHERE nombre = 'Infantil';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Novela Adolescente', 'Historias dirigidas a lectores jóvenes', categoria_id
FROM Categorias WHERE nombre = 'Juvenil';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Fantacía Juvenil', 'Obras de fantasía pensadas para el público juvenil', categoria_id
FROM Categorias WHERE nombre = 'Juvenil';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Aventura Juvenil', 'Relatos de acción y descubrimiento para jóvenes', categoria_id
FROM Categorias WHERE nombre = 'Juvenil';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Dramaturgia Clásica', 'Obras de teatro del repertorio universal clásico', categoria_id
FROM Categorias WHERE nombre = 'Teatro';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Técnicas de Actuación', 'Manuales para el desarrollo de habilidades actorales', categoria_id
FROM Categorias WHERE nombre = 'Teatro';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Dirección Escénica', 'Guias para la puesta en escena y montaje teatral', categoria_id
FROM Categorias WHERE nombre = 'Teatro';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Teoría Musical', 'Libros que explican fundamentos de la música', categoria_id
FROM Categorias WHERE nombre = 'Música';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Historia de la Música', 'Obras sobre la evolución de la música a través de épocas', categoria_id
FROM Categorias WHERE nombre = 'Música';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Composición y Arreglo', 'Manuales para crear y orquestar piezas musicales', categoria_id
FROM Categorias WHERE nombre = 'Música';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Ensayos Críticos', 'Textos de análisis profundo sobre temáticas diversas', categoria_id
FROM Categorias WHERE nombre = 'Ensayo';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Ensayo Histórico', 'Obras que estudian eventos y procesos históricos', categoria_id
FROM Categorias WHERE nombre = 'Ensayo';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Ensayo Filosófico', 'Textos de reflexión y argumentación filosófica', categoria_id
FROM Categorias WHERE nombre = 'Ensayo';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Novela Policíaca', 'Relatos de investigación criminal y detectives', categoria_id
FROM Categorias WHERE nombre = 'Misterio';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Suspense Psicológico', 'Libros que juegan con la tensión y la mente', categoria_id
FROM Categorias WHERE nombre = 'Misterio';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Investigación Criminal', 'Estudios y novelas sobre técnicas forenses', categoria_id
FROM Categorias WHERE nombre = 'Misterio';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Fantasia Épica', 'Obras de fantasía con grandes mundos y batallas', categoria_id
FROM Categorias WHERE nombre = 'Fantasía';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Fantasia Urbana', 'Historias de elementos mágicos en entornos modernos', categoria_id
FROM Categorias WHERE nombre = 'Fantasía';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Fantasia Juvenil', 'Relatos fantásticos pensados para jóvenes lectores', categoria_id
FROM Categorias WHERE nombre = 'Fantasía';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Distopía', 'Novelas de futuros oscuros y sociedades opresivas', categoria_id
FROM Categorias WHERE nombre = 'Ciencia Ficción';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Viajes Espaciales', 'Libros sobre exploración y colonización del espacio', categoria_id
FROM Categorias WHERE nombre = 'Ciencia Ficción';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Ciberpunk', 'Obras de ciencia ficción con tecnología avanzada y distopía urbana', categoria_id
FROM Categorias WHERE nombre = 'Ciencia Ficción';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Thriller Médico', 'Historias centradas en intrigas del mundo sanitario', categoria_id
FROM Categorias WHERE nombre = 'Thriller';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Thriller Político', 'Libros con conspiraciones y juegos de poder', categoria_id
FROM Categorias WHERE nombre = 'Thriller';

INSERT INTO Categorias (nombre, descripcion, categoria_padre_id)
SELECT 'Thriller Tecnológico', 'Novelas sobre riesgos y desafíos de la tecnología', categoria_id
FROM Categorias WHERE nombre = 'Thriller';


-- 5. Inserción en tabla Libros
INSERT INTO Libros (titulo, isbn, anio_publicacion, editorial_id, idioma, descripcion)
SELECT 'Cien años de soledad', '9780307474728', 1967, editorial_id, 'Español', 
       'Obra cumbre del realismo mágico que narra la historia de la familia Buendía a lo largo de siete generaciones en Macondo'
FROM Editoriales WHERE nombre = 'Alfaguara';

INSERT INTO Libros (titulo, isbn, anio_publicacion, editorial_id, idioma, descripcion)
SELECT 'La casa de los espíritus', '9788401352898', 1982, editorial_id, 'Español', 
       'Narra la historia de la familia Trueba a lo largo de cuatro generaciones en un contexto político y social convulso'
FROM Editoriales WHERE nombre = 'Planeta';

INSERT INTO Libros (titulo, isbn, anio_publicacion, editorial_id, idioma, descripcion)
SELECT 'Rayuela', '9788437601724', 1963, editorial_id, 'Español', 
       'Novela experimental que puede leerse de manera lineal o siguiendo un orden alternativo propuesto por el autor'
FROM Editoriales WHERE nombre = 'Anagrama';

INSERT INTO Libros (titulo, isbn, anio_publicacion, editorial_id, idioma, descripcion)
SELECT 'It', '9781501142970', 1986, editorial_id, 'Inglés', 
       'Novela de terror sobre un grupo de niños que se enfrenta a una entidad malévola que se disfraza de payaso'
FROM Editoriales WHERE nombre = 'Penguin Random House';

INSERT INTO Libros (titulo, isbn, anio_publicacion, editorial_id, idioma, descripcion)
SELECT 'Orgullo y prejuicio', '9780141439518', 1813, editorial_id, 'Inglés', 
       'Novela de costumbres que retrata la vida de la familia Bennet y las relaciones sociales en la Inglaterra rural del siglo XIX'
FROM Editoriales WHERE nombre = 'Penguin Random House';

INSERT INTO Libros (titulo, isbn, anio_publicacion, editorial_id, idioma, descripcion)
SELECT 'Introduction to Algorithms', '9780262033848', 2009, editorial_id, 'Inglés', 
       'Libro de referencia sobre algoritmos, estructuras de datos y complejidad computacional'
FROM Editoriales WHERE nombre = 'McGraw-Hill';

INSERT INTO Libros (titulo, isbn, anio_publicacion, editorial_id, idioma, descripcion)
SELECT 'El lector', '9788496205666', 1995, editorial_id, 'Español',
       'Novela sobre la pasión por la lectura ambientada en la Alemania de posguerra'
FROM Editoriales WHERE nombre = 'Origen Textos';

INSERT INTO Libros (titulo, isbn, anio_publicacion, editorial_id, idioma, descripcion)
SELECT 'El psicoanalista', '9788447317332', 2002, editorial_id, 'Español',
       'Thriller psicológico de John Katzenbach que narra la venganza de un asesino anónimo'
FROM Editoriales WHERE nombre = 'Única Editorial';

INSERT INTO Libros (titulo, isbn, anio_publicacion, editorial_id, idioma, descripcion)
SELECT 'El principio', '9788401354977', 2006, editorial_id, 'Español',
       'Novela fantástica basada en un mundo donde la ciencia y la magia convergen'
FROM Editoriales WHERE nombre = 'Microcosmos Historias';

INSERT INTO Libros (titulo, isbn, anio_publicacion, editorial_id, idioma, descripcion)
SELECT 'Sapiens: De animales a dioses', '9780062316097', 2011, editorial_id, 'Español',
       'Breve historia de la humanidad, desde los primeros Homo sapiens hasta el siglo XXI'
FROM Editoriales WHERE nombre = 'Ensayo Editorial';

INSERT INTO Libros (titulo, isbn, anio_publicacion, editorial_id, idioma, descripcion)
SELECT 'La sombra del viento', '9788408180944', 2001, editorial_id, 'Español',
       'Misterio literario ambientado en la Barcelona de mediados del siglo XX'
FROM Editoriales WHERE nombre = 'Trama Voces';

INSERT INTO Libros (titulo, isbn, anio_publicacion, editorial_id, idioma, descripcion)
SELECT 'Los pilares de la Tierra', '9780451166890', 1989, editorial_id, 'Español',
       'Épica histórica centrada en la construcción de una catedral en la Edad Media'
FROM Editoriales WHERE nombre = 'Nova Textos';

INSERT INTO Libros (titulo, isbn, anio_publicacion, editorial_id, idioma, descripcion)
SELECT 'Crimen y castigo', '9780140449136', 1866, editorial_id, 'Español',
       'Novela de Dostoyevski sobre culpa y expiación'
FROM Editoriales WHERE nombre = 'Relato Relatos';

INSERT INTO Libros (titulo, isbn, anio_publicacion, editorial_id, idioma, descripcion)
SELECT '1984', '9780451524935', 1949, editorial_id, 'Español',
       'Distopía política de George Orwell que describe un régimen totalitario'
FROM Editoriales WHERE nombre = 'Alma Relatos';

INSERT INTO Libros (titulo, isbn, anio_publicacion, editorial_id, idioma, descripcion)
SELECT 'Matar a un ruiseñor', '9780061120084', 1960, editorial_id, 'Español',
       'Novela sobre la injusticia racial y la inocencia infantil en Alabama'
FROM Editoriales WHERE nombre = 'Archivo Narrativa';

INSERT INTO Libros (titulo, isbn, anio_publicacion, editorial_id, idioma, descripcion)
SELECT 'El mito de Sísifo', '9782070360024', 1942, editorial_id, 'Español',
       'Ensayo filosófico de Albert Camus sobre el absurdo de la vida'
FROM Editoriales WHERE nombre = 'Única Ensayo';

INSERT INTO Libros (titulo, isbn, anio_publicacion, editorial_id, idioma, descripcion)
SELECT 'On Writing', '9781439156810', 2000, editorial_id, 'Inglés',
       'Memoria y guía de Stephen King sobre el arte y oficio de escribir'
FROM Editoriales WHERE nombre = 'Esencia Narrativa';

INSERT INTO Libros (titulo, isbn, anio_publicacion, editorial_id, idioma, descripcion)
SELECT 'El alquimista', '9780061122415', 1988, editorial_id, 'Español',
       'Fábula espiritual de Paulo Coelho sobre la búsqueda del destino'
FROM Editoriales WHERE nombre = 'Mística Publicaciones';

INSERT INTO Libros (titulo, isbn, anio_publicacion, editorial_id, idioma, descripcion)
SELECT 'Ficciones', '9788420650289', 1944, editorial_id, 'Español',
       'Colección de relatos cortos de Jorge Luis Borges con temas de realidad y ficción'
FROM Editoriales WHERE nombre = 'Nova Relatos';

INSERT INTO Libros (titulo, isbn, anio_publicacion, editorial_id, idioma, descripcion)
SELECT 'El señor de los anillos', '9780544003415', 1954, editorial_id, 'Inglés',
       'Épica fantástica de J.R.R. Tolkien que narra la Guerra del Anillo'
FROM Editoriales WHERE nombre = 'Pulso Narrativa';

INSERT INTO Libros (titulo, isbn, anio_publicacion, editorial_id, idioma, descripcion)
SELECT 'Crónica de una muerte anunciada', '9780060934811', 1981, editorial_id, 'Español',
       'Novela de Gabriel García Márquez sobre un asesinato predecible'
FROM Editoriales WHERE nombre = 'Rincón Historias';

INSERT INTO Libros (titulo, isbn, anio_publicacion, editorial_id, idioma, descripcion)
SELECT 'Breve historia de casi todo', '9780553380163', 2003, editorial_id, 'Español',
       'Divulgación científica de Bill Bryson que explora la historia de la ciencia'
FROM Editoriales WHERE nombre = 'Macrocosmos Publicaciones';

INSERT INTO Libros (titulo, isbn, anio_publicacion, editorial_id, idioma, descripcion)
SELECT 'Fluir (Flow)', '9780141182551', 1990, editorial_id, 'Español',
       'Psicología positiva de Mihaly Csikszentmihalyi sobre la experiencia óptima'
FROM Editoriales WHERE nombre = 'Síntesis Publicaciones';

INSERT INTO Libros (titulo, isbn, anio_publicacion, editorial_id, idioma, descripcion)
SELECT 'La rebelión de Atlas', '9780452011878', 1957, editorial_id, 'Inglés',
       'Novela filosófica de Ayn Rand sobre el individualismo y el capitalismo'
FROM Editoriales WHERE nombre = 'Nexus Ensayo';

INSERT INTO Libros (titulo, isbn, anio_publicacion, editorial_id, idioma, descripcion)
SELECT 'Cómo ganar amigos e influir sobre las personas', '9780671027032', 1936, editorial_id, 'Español',
       'Guía de autoayuda de Dale Carnegie sobre relaciones interpersonales'
FROM Editoriales WHERE nombre = 'Capítulo Editorial';

INSERT INTO Libros (titulo, isbn, anio_publicacion, editorial_id, idioma, descripcion)
SELECT 'Criptonomicon', '9780553380958', 1999, editorial_id, 'Español',
       'Thriller histórico-tecnológico de Neal Stephenson sobre criptografía'
FROM Editoriales WHERE nombre = 'Rincón Narrativa';

INSERT INTO Libros (titulo, isbn, anio_publicacion, editorial_id, idioma, descripcion)
SELECT 'El cuento de la criada', '9780385490818', 1985, editorial_id, 'Inglés',
       'Distopía feminista de Margaret Atwood sobre una teocracia opresiva'
FROM Editoriales WHERE nombre = 'Única Voces';

INSERT INTO Libros (titulo, isbn, anio_publicacion, editorial_id, idioma, descripcion)
SELECT 'Armas, gérmenes y acero', '9780393317558', 1997, editorial_id, 'Español',
       'Ensayo de Jared Diamond sobre factores que moldearon las sociedades humanas'
FROM Editoriales WHERE nombre = 'Microcosmos Ensayo';

INSERT INTO Libros (titulo, isbn, anio_publicacion, editorial_id, idioma, descripcion)
SELECT 'El nombre del viento', '9780756404741', 2007, editorial_id, 'Inglés',
       'Novela fantástica de Patrick Rothfuss que narra la vida de Kvothe'
FROM Editoriales WHERE nombre = 'Lumina Historias';

INSERT INTO Libros (titulo, isbn, anio_publicacion, editorial_id, idioma, descripcion)
SELECT 'Pensar rápido, pensar despacio', '9780374533557', 2011, editorial_id, 'Español',
       'Daniel Kahneman explora dos sistemas de pensamiento humano'
FROM Editoriales WHERE nombre = 'Mirada Ensayo';

INSERT INTO Libros (titulo, isbn, anio_publicacion, editorial_id, idioma, descripcion)
SELECT 'El segundo sexo', '9788497592239', 1949, editorial_id, 'Español',
       'Estudio feminista de Simone de Beauvoir sobre la condición de la mujer'
FROM Editoriales WHERE nombre = 'Armonía Ensayo';

INSERT INTO Libros (titulo, isbn, anio_publicacion, editorial_id, idioma, descripcion)
SELECT 'V de Vendetta', '9780141189789', 1988, editorial_id, 'Inglés',
       'Novela gráfica de Alan Moore y David Lloyd sobre anarquismo y totalitarismo'
FROM Editoriales WHERE nombre = 'Armonía Voces';

INSERT INTO Libros (titulo, isbn, anio_publicacion, editorial_id, idioma, descripcion)
SELECT 'Neuromante', '9780441569595', 1984, editorial_id, 'Español',
       'Pionera novela ciberpunk de William Gibson'
FROM Editoriales WHERE nombre = 'Eclipse Ediciones';

INSERT INTO Libros (titulo, isbn, anio_publicacion, editorial_id, idioma, descripcion)
SELECT 'La historia interminable', '9780553573718', 1979, editorial_id, 'Español',
       'Fantasía juvenil de Michael Ende sobre un libro mágico'
FROM Editoriales WHERE nombre = 'Archivo Publicaciones';

INSERT INTO Libros (titulo, isbn, anio_publicacion, editorial_id, idioma, descripcion)
SELECT 'La metamorfosis', '9788488452955', 1915, editorial_id, 'Español',
       'Relato de Kafka sobre la transformación de un hombre en insecto'
FROM Editoriales WHERE nombre = 'Texto Relatos';

INSERT INTO Libros (titulo, isbn, anio_publicacion, editorial_id, idioma, descripcion)
SELECT 'Soy leyenda', '9780452286320', 1954, editorial_id, 'Inglés',
       'Novela de ciencia ficción de Richard Matheson sobre supervivencia postapocalíptica'
FROM Editoriales WHERE nombre = 'Palabra Historias';



-- 6. Inserción en tabla Ubicaciones
INSERT INTO Ubicaciones (edificio, piso, seccion, estanteria, descripcion) 
VALUES ('Biblioteca Central', '1', 'Literatura Latinoamericana', 'A1', 'Estantería de obras latinoamericanas clásicas');

INSERT INTO Ubicaciones (edificio, piso, seccion, estanteria, descripcion) 
VALUES ('Biblioteca Central', '1', 'Literatura Universal', 'B3', 'Estantería de novelas universales');

INSERT INTO Ubicaciones (edificio, piso, seccion, estanteria, descripcion) 
VALUES ('Biblioteca Central', '2', 'Ciencias de la Computación', 'C5', 'Estantería de informática y programación');

INSERT INTO Ubicaciones (edificio, piso, seccion, estanteria, descripcion) 
VALUES ('Anexo', '1', 'Literatura en Inglés', 'D2', 'Estantería de obras en idioma inglés');

INSERT INTO Ubicaciones (edificio, piso, seccion, estanteria, descripcion) 
VALUES ('Anexo', '2', 'Hemeroteca', 'H1', 'Revistas y publicaciones periódicas');

INSERT INTO Ubicaciones (edificio, piso, seccion, estanteria, descripcion) 
VALUES ('Biblioteca Central', '3', 'Historia Medieval', 'H1', 'Estantería de libros de historia medieval');

INSERT INTO Ubicaciones (edificio, piso, seccion, estanteria, descripcion) 
VALUES ('Biblioteca Central', '3', 'Historia Contemporánea', 'H2', 'Estantería de historia contemporánea');

INSERT INTO Ubicaciones (edificio, piso, seccion, estanteria, descripcion) 
VALUES ('Biblioteca Central', '4', 'Historia de América Latina', 'H3', 'Estantería de historia de América Latina');

INSERT INTO Ubicaciones (edificio, piso, seccion, estanteria, descripcion) 
VALUES ('Biblioteca de Ciencias', '1', 'Ciencias - Física Teórica', 'C1', 'Estantería de física teórica');

INSERT INTO Ubicaciones (edificio, piso, seccion, estanteria, descripcion) 
VALUES ('Biblioteca de Ciencias', '1', 'Ciencias - Química Orgánica', 'C2', 'Estantería de química orgánica');

INSERT INTO Ubicaciones (edificio, piso, seccion, estanteria, descripcion) 
VALUES ('Biblioteca de Ciencias', '2', 'Ciencias - Biología Molecular', 'C3', 'Estantería de biología molecular');

INSERT INTO Ubicaciones (edificio, piso, seccion, estanteria, descripcion) 
VALUES ('Sede Norte', '2', 'Informática - Programación', 'I1', 'Estantería de libros de programación');

INSERT INTO Ubicaciones (edificio, piso, seccion, estanteria, descripcion) 
VALUES ('Sede Norte', '2', 'Informática - Bases de Datos', 'I2', 'Estantería de gestión y diseño de bases de datos');

INSERT INTO Ubicaciones (edificio, piso, seccion, estanteria, descripcion) 
VALUES ('Sede Norte', '3', 'Informática - Redes', 'I3', 'Estantería de redes y comunicaciones');

INSERT INTO Ubicaciones (edificio, piso, seccion, estanteria, descripcion) 
VALUES ('Sede Sur', '1', 'Psicología Clínica', 'P1', 'Estantería de psicología clínica');

INSERT INTO Ubicaciones (edificio, piso, seccion, estanteria, descripcion) 
VALUES ('Sede Sur', '1', 'Psicología Social', 'P2', 'Estantería de psicología social');

INSERT INTO Ubicaciones (edificio, piso, seccion, estanteria, descripcion) 
VALUES ('Sede Sur', '2', 'Psicología del Desarrollo', 'P3', 'Estantería de psicología del desarrollo');

INSERT INTO Ubicaciones (edificio, piso, seccion, estanteria, descripcion) 
VALUES ('Anexo', '2', 'Filosofía Antigua', 'F1', 'Estantería de filosofía antigua');

INSERT INTO Ubicaciones (edificio, piso, seccion, estanteria, descripcion) 
VALUES ('Anexo', '2', 'Filosofía Moderna', 'F2', 'Estantería de filosofía moderna');

INSERT INTO Ubicaciones (edificio, piso, seccion, estanteria, descripcion) 
VALUES ('Anexo', '3', 'Ética Aplicada', 'F3', 'Estantería de ética aplicada');

INSERT INTO Ubicaciones (edificio, piso, seccion, estanteria, descripcion) 
VALUES ('Biblioteca Infantil', '1', 'Infantil - Cuentos Ilustrados', 'N1', 'Estantería de cuentos ilustrados para niños');

INSERT INTO Ubicaciones (edificio, piso, seccion, estanteria, descripcion) 
VALUES ('Biblioteca Infantil', '1', 'Infantil - Juegos y Actividades', 'N2', 'Estantería de dinámicas lúdicas para niños');

INSERT INTO Ubicaciones (edificio, piso, seccion, estanteria, descripcion) 
VALUES ('Biblioteca Infantil', '2', 'Infantil - Educación Temprana', 'N3', 'Estantería de métodos de enseñanza infantil');

INSERT INTO Ubicaciones (edificio, piso, seccion, estanteria, descripcion) 
VALUES ('Biblioteca Juvenil', '1', 'Juvenil - Novela Adolescente', 'J1', 'Estantería de novelas para adolescentes');

INSERT INTO Ubicaciones (edificio, piso, seccion, estanteria, descripcion) 
VALUES ('Biblioteca Juvenil', '1', 'Fantasía Juvenil', 'J2', 'Estantería de fantasía juvenil');

INSERT INTO Ubicaciones (edificio, piso, seccion, estanteria, descripcion) 
VALUES ('Biblioteca Juvenil', '2', 'Aventura Juvenil', 'J3', 'Estantería de aventuras juveniles');

INSERT INTO Ubicaciones (edificio, piso, seccion, estanteria, descripcion) 
VALUES ('Biblioteca Central', '1', 'Misterio - Novela Policíaca', 'M1', 'Estantería de novelas policíacas');

INSERT INTO Ubicaciones (edificio, piso, seccion, estanteria, descripcion) 
VALUES ('Biblioteca Central', '1', 'Misterio - Suspense Psicológico', 'M2', 'Estantería de suspense psicológico');

INSERT INTO Ubicaciones (edificio, piso, seccion, estanteria, descripcion) 
VALUES ('Biblioteca Central', '2', 'Misterio - Investigación Criminal', 'M3', 'Estantería de investigación criminal');

INSERT INTO Ubicaciones (edificio, piso, seccion, estanteria, descripcion) 
VALUES ('Biblioteca de Literatura', '2', 'Literatura Latinoamericana', 'L1', 'Estantería de literatura latinoamericana clásica');

INSERT INTO Ubicaciones (edificio, piso, seccion, estanteria, descripcion) 
VALUES ('Biblioteca de Literatura', '2', 'Literatura Universal', 'L2', 'Estantería de literatura universal');

INSERT INTO Ubicaciones (edificio, piso, seccion, estanteria, descripcion) 
VALUES ('Biblioteca de Teatro', '1', 'Teatro - Dramaturgia Clásica', 'T1', 'Estantería de dramaturgia clásica');

INSERT INTO Ubicaciones (edificio, piso, seccion, estanteria, descripcion) 
VALUES ('Biblioteca de Teatro', '1', 'Teatro - Técnicas de Actuación', 'T2', 'Estantería de técnicas de actuación');

INSERT INTO Ubicaciones (edificio, piso, seccion, estanteria, descripcion) 
VALUES ('Biblioteca de Música', '2', 'Música - Composición y Arreglo', 'U1', 'Estantería de composición y arreglo musical');

INSERT INTO Ubicaciones (edificio, piso, seccion, estanteria, descripcion) 
VALUES ('Biblioteca de Arte', '3', 'Arte - Técnicas de Pintura', 'A1', 'Estantería de técnicas de pintura');



-- 7. Inserción en tabla Usuarios
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Juan', 'Pérez', 'juan.perez@universidad.edu', '3125551234', 'estudiante', TO_DATE('01-05-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('María', 'González', 'maria.gonzalez@universidad.edu', '3205555678', 'estudiante', TO_DATE('15-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Carlos', 'Rodríguez', 'carlos.rodriguez@universidad.edu', '3115559012', 'profesor', TO_DATE('03-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Ana', 'Martínez', 'ana.martinez@universidad.edu', '3025553456', 'profesor', TO_DATE('10-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Pedro', 'López', 'pedro.lopez@universidad.edu', '3125557890', 'administrativo', TO_DATE('05-05-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Tomás', 'Torres', 'tomás.torres@universidad.edu', '3615554650', 'profesor', TO_DATE('05-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Sebastián', 'Pérez', 'sebastián.pérez@universidad.edu', '3505557290', 'estudiante', TO_DATE('11-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Pablo', 'Salazar', 'pablo.salazar@universidad.edu', '3025557261', 'administrativo', TO_DATE('20-01-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Felipe', 'Paredes', 'felipe.paredes@universidad.edu', '3835552297', 'estudiante', TO_DATE('31-01-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Miguel', 'Rodríguez', 'miguel.rodríguez@universidad.edu', '3915556502', 'administrativo', TO_DATE('16-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Daniela', 'Castro', 'daniela.castro@universidad.edu', '3205556526', 'profesor', TO_DATE('24-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Diego', 'Espinoza', 'diego.espinoza@universidad.edu', '3165558099', 'administrativo', TO_DATE('04-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Paula', 'Torres', 'paula.torres@universidad.edu', '3725553583', 'estudiante', TO_DATE('04-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Javier', 'Domínguez', 'javier.domínguez@universidad.edu', '3375551341', 'profesor', TO_DATE('24-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Miguel', 'Sánchez', 'miguel.sánchez@universidad.edu', '3525555982', 'estudiante', TO_DATE('22-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Gabriela', 'Silva', 'gabriela.silva@universidad.edu', '3955558858', 'estudiante', TO_DATE('11-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Paula', 'Espinoza', 'paula.espinoza@universidad.edu', '3675556471', 'estudiante', TO_DATE('05-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Camila', 'Herrera', 'camila.herrera@universidad.edu', '3135557265', 'profesor', TO_DATE('28-01-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Felipe', 'López', 'felipe.lópez@universidad.edu', '3605555269', 'estudiante', TO_DATE('23-01-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Andrea', 'Bravo', 'andrea.bravo@universidad.edu', '3065559812', 'estudiante', TO_DATE('18-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Renata', 'Navarro', 'renata.navarro@universidad.edu', '3755552700', 'estudiante', TO_DATE('29-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Mateo', 'Rodríguez', 'mateo.rodríguez@universidad.edu', '3305551875', 'estudiante', TO_DATE('03-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Ximena', 'Suárez', 'ximena.suárez@universidad.edu', '3425559613', 'administrativo', TO_DATE('19-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Santiago', 'Bravo', 'santiago.bravo@universidad.edu', '3375558316', 'profesor', TO_DATE('24-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Sofía', 'Rubio', 'sofía.rubio@universidad.edu', '3825558458', 'profesor', TO_DATE('18-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Javier', 'Vargas', 'javier.vargas@universidad.edu', '3545551891', 'administrativo', TO_DATE('27-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Javier', 'Díaz', 'javier.díaz@universidad.edu', '3105554765', 'administrativo', TO_DATE('10-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Mateo', 'Reyes', 'mateo.reyes@universidad.edu', '3145554218', 'profesor', TO_DATE('13-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Ximena', 'Román', 'ximena.román@universidad.edu', '3005557800', 'administrativo', TO_DATE('05-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Diego', 'Bustos', 'diego.bustos@universidad.edu', '3245553334', 'administrativo', TO_DATE('27-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Fernanda', 'Vargas', 'fernanda.vargas@universidad.edu', '3865551717', 'profesor', TO_DATE('15-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Daniel', 'Sánchez', 'daniel.sánchez@universidad.edu', '3755553520', 'estudiante', TO_DATE('14-01-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Carlos', 'Fernández', 'carlos.fernández@universidad.edu', '3925552918', 'profesor', TO_DATE('18-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Sara', 'Domínguez', 'sara.domínguez@universidad.edu', '3735554662', 'administrativo', TO_DATE('19-01-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Lucía', 'Vega', 'lucía.vega@universidad.edu', '3385556555', 'estudiante', TO_DATE('10-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Fernanda', 'Rojas', 'fernanda.rojas@universidad.edu', '3185555117', 'administrativo', TO_DATE('03-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('David', 'Bravo', 'david.bravo@universidad.edu', '3895556182', 'administrativo', TO_DATE('29-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Valeria', 'Camacho', 'valeria.camacho@universidad.edu', '3175553380', 'profesor', TO_DATE('10-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Valeria', 'Salazar', 'valeria.salazar@universidad.edu', '3195552726', 'administrativo', TO_DATE('17-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Óscar', 'Díaz', 'óscar.díaz@universidad.edu', '3385552661', 'profesor', TO_DATE('29-01-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Luis', 'Silva', 'luis.silva@universidad.edu', '3155554107', 'administrativo', TO_DATE('25-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Juan', 'Morales', 'juan.morales@universidad.edu', '3535555964', 'profesor', TO_DATE('18-01-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Manuela', 'Díaz', 'manuela.díaz@universidad.edu', '3035559930', 'administrativo', TO_DATE('04-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Iván', 'Mendoza', 'iván.mendoza@universidad.edu', '3895552089', 'estudiante', TO_DATE('17-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Manuela', 'Guerrero', 'manuela.guerrero@universidad.edu', '3605551187', 'administrativo', TO_DATE('08-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Daniel', 'Salazar', 'daniel.salazar@universidad.edu', '3945554723', 'administrativo', TO_DATE('12-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Fernanda', 'Vega', 'fernanda.vega@universidad.edu', '3515557594', 'administrativo', TO_DATE('01-01-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Valentina', 'Reyes', 'valentina.reyes@universidad.edu', '3565558048', 'administrativo', TO_DATE('21-01-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Esteban', 'Domínguez', 'esteban.domínguez@universidad.edu', '3475551702', 'profesor', TO_DATE('11-01-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Antonia', 'Rodríguez', 'antonia.rodríguez@universidad.edu', '3045552469', 'profesor', TO_DATE('07-01-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Mateo', 'Román', 'mateo.román@universidad.edu', '3615552278', 'administrativo', TO_DATE('10-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('David', 'Morales', 'david.morales@universidad.edu', '3825554793', 'profesor', TO_DATE('10-01-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Ricardo', 'Flores', 'ricardo.flores@universidad.edu', '3155558729', 'profesor', TO_DATE('18-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Javier', 'Silva', 'javier.silva@universidad.edu', '3305559218', 'profesor', TO_DATE('25-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Jorge', 'Silva', 'jorge.silva@universidad.edu', '3105555473', 'estudiante', TO_DATE('10-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Valeria', 'Rojas', 'valeria.rojas@universidad.edu', '3835554125', 'estudiante', TO_DATE('11-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Antonia', 'Domínguez', 'antonia.domínguez@universidad.edu', '3395552041', 'estudiante', TO_DATE('13-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Santiago', 'Camacho', 'santiago.camacho@universidad.edu', '3195556199', 'administrativo', TO_DATE('08-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Andrés', 'Sánchez', 'andrés.sánchez@universidad.edu', '3375554866', 'administrativo', TO_DATE('15-01-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Marisol', 'Castro', 'marisol.castro@universidad.edu', '3305557003', 'estudiante', TO_DATE('20-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Laura', 'Espinoza', 'laura.espinoza@universidad.edu', '3475557117', 'profesor', TO_DATE('22-01-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Victoria', 'Guzmán', 'victoria.guzmán@universidad.edu', '3295559219', 'profesor', TO_DATE('21-01-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Óscar', 'Gómez', 'óscar.gómez@universidad.edu', '3645554085', 'profesor', TO_DATE('08-01-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Fernanda', 'García', 'fernanda.garcía@universidad.edu', '3215558986', 'profesor', TO_DATE('11-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Natalia', 'Sánchez', 'natalia.sánchez@universidad.edu', '3365556934', 'estudiante', TO_DATE('28-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Carolina', 'Martínez', 'carolina.martínez@universidad.edu', '3835552884', 'administrativo', TO_DATE('04-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Sara', 'Reyes', 'sara.reyes@universidad.edu', '3885554800', 'administrativo', TO_DATE('25-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Andrea', 'Rubio', 'andrea.rubio@universidad.edu', '3575551973', 'profesor', TO_DATE('20-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Valeria', 'Silva', 'valeria.silva@universidad.edu', '3595559307', 'estudiante', TO_DATE('16-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Luis', 'Cruz', 'luis.cruz@universidad.edu', '3185553976', 'profesor', TO_DATE('01-05-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Andrea', 'Mendoza', 'andrea.mendoza@universidad.edu', '3295556392', 'estudiante', TO_DATE('16-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Esteban', 'Espinoza', 'esteban.espinoza@universidad.edu', '3915556144', 'administrativo', TO_DATE('20-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Iván', 'Navarro', 'iván.navarro@universidad.edu', '3535557752', 'profesor', TO_DATE('08-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Héctor', 'García', 'héctor.garcía@universidad.edu', '3465559926', 'administrativo', TO_DATE('07-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Andrés', 'Guerrero', 'andrés.guerrero@universidad.edu', '3075551332', 'estudiante', TO_DATE('28-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Tomás', 'Bravo', 'tomás.bravo@universidad.edu', '3465552630', 'administrativo', TO_DATE('03-05-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Mariana', 'Vargas', 'mariana.vargas@universidad.edu', '3995557872', 'administrativo', TO_DATE('08-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Santiago', 'Flores', 'santiago.flores@universidad.edu', '3155555080', 'administrativo', TO_DATE('28-01-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Antonia', 'Vega', 'antonia.vega@universidad.edu', '3445554509', 'administrativo', TO_DATE('06-01-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('David', 'Herrera', 'david.herrera@universidad.edu', '3095559697', 'profesor', TO_DATE('06-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Javier', 'Castro', 'javier.castro@universidad.edu', '3405558342', 'estudiante', TO_DATE('24-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Daniela', 'Herrera', 'daniela.herrera@universidad.edu', '3685551443', 'administrativo', TO_DATE('25-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Esteban', 'Suárez', 'esteban.suárez@universidad.edu', '3755552029', 'estudiante', TO_DATE('15-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Valentina', 'García', 'valentina.garcía@universidad.edu', '3775558447', 'profesor', TO_DATE('11-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Fernando', 'López', 'fernando.lópez@universidad.edu', '3575556004', 'estudiante', TO_DATE('03-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Sebastián', 'Guerrero', 'sebastián.guerrero@universidad.edu', '3165554588', 'profesor', TO_DATE('19-01-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Mariana', 'Medina', 'mariana.medina@universidad.edu', '3995557059', 'profesor', TO_DATE('25-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Santiago', 'Ramírez', 'santiago.ramírez@universidad.edu', '3495552427', 'profesor', TO_DATE('06-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Héctor', 'Medina', 'héctor.medina@universidad.edu', '3135558229', 'profesor', TO_DATE('01-01-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Sara', 'Medina', 'sara.medina@universidad.edu', '3035556523', 'administrativo', TO_DATE('04-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Valeria', 'Flores', 'valeria.flores@universidad.edu', '3305556190', 'administrativo', TO_DATE('14-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Tomás', 'Martínez', 'tomás.martínez@universidad.edu', '3435555839', 'administrativo', TO_DATE('25-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Renata', 'Romero', 'renata.romero@universidad.edu', '3825556012', 'profesor', TO_DATE('02-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Isabella', 'Gómez', 'isabella.gómez@universidad.edu', '3705554124', 'profesor', TO_DATE('08-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Manuela', 'Ortiz', 'manuela.ortiz@universidad.edu', '3145555222', 'administrativo', TO_DATE('13-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Fernando', 'Torres', 'fernando.torres@universidad.edu', '3485558182', 'administrativo', TO_DATE('02-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Miguel', 'Guzmán', 'miguel.guzmán@universidad.edu', '3505559136', 'profesor', TO_DATE('24-01-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Antonio', 'Jiménez', 'antonio.jiménez@universidad.edu', '3965554321', 'estudiante', TO_DATE('10-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Axel', 'Barrios', 'axel.barrios@universidad.edu', '3545552668', 'estudiante', TO_DATE('14-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Emiliano', 'Ximénez', 'emiliano.ximénez@universidad.edu', '3965553696', 'estudiante', TO_DATE('03-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Antonio', 'Kaufman', 'antonio.kaufman@universidad.edu', '3255554728', 'administrativo', TO_DATE('16-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Nicolás', 'Herrera', 'nicolás.herrera@universidad.edu', '3025554019', 'profesor', TO_DATE('06-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Thiago', 'Fuentes', 'thiago.fuentes@universidad.edu', '3965556629', 'profesor', TO_DATE('08-01-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Isabella', 'Quiroz', 'isabella.quiroz@universidad.edu', '3375551738', 'profesor', TO_DATE('14-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Sara', 'Pérez', 'sara.pérez@universidad.edu', '3395556709', 'estudiante', TO_DATE('07-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('María José', 'Ibarra', 'maría josé.ibarra@universidad.edu', '3425553523', 'estudiante', TO_DATE('16-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Agustín', 'Wong', 'agustín.wong@universidad.edu', '3125556103', 'estudiante', TO_DATE('26-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Andrea', 'Jiménez', 'andrea.jiménez@universidad.edu', '3905551419', 'profesor', TO_DATE('18-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Dylan', 'Lara', 'dylan.lara@universidad.edu', '3065559827', 'estudiante', TO_DATE('25-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Alejandro', 'Osorio', 'alejandro.osorio@universidad.edu', '3075551626', 'profesor', TO_DATE('01-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Lucas', 'Díaz', 'lucas.díaz@universidad.edu', '3825552893', 'estudiante', TO_DATE('21-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Sebastián', 'Alvarado', 'sebastián.alvarado@universidad.edu', '3965559230', 'estudiante', TO_DATE('02-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Benjamín', 'Zamora', 'benjamín.zamora@universidad.edu', '3905554378', 'estudiante', TO_DATE('08-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Ignacio', 'Wong', 'ignacio.wong@universidad.edu', '3795559161', 'administrativo', TO_DATE('06-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('María José', 'Maldonado', 'maría josé.maldonado@universidad.edu', '3525552010', 'administrativo', TO_DATE('20-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Catalina', 'Urbina', 'catalina.urbina@universidad.edu', '3395553332', 'profesor', TO_DATE('05-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Diego', 'Sandoval', 'diego.sandoval@universidad.edu', '3645552091', 'administrativo', TO_DATE('16-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Antonia', 'Ibarra', 'antonia.ibarra@universidad.edu', '3685558605', 'estudiante', TO_DATE('22-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Lucas', 'Torres', 'lucas.torres@universidad.edu', '3125558032', 'estudiante', TO_DATE('13-01-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Ian', 'Iglesias', 'ian.iglesias@universidad.edu', '3765555113', 'administrativo', TO_DATE('01-01-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Jimena', 'Urrutia', 'jimena.urrutia@universidad.edu', '3255559746', 'profesor', TO_DATE('04-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Dylan', 'Bravo', 'dylan.bravo@universidad.edu', '3135559454', 'estudiante', TO_DATE('12-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Camila', 'Lara', 'camila.lara@universidad.edu', '3675559525', 'profesor', TO_DATE('25-01-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Luciana', 'Navarro', 'luciana.navarro@universidad.edu', '3265554633', 'profesor', TO_DATE('10-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Bianca', 'Urbina', 'bianca.urbina@universidad.edu', '3255552260', 'profesor', TO_DATE('11-01-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Camila', 'Urrutia', 'camila.urrutia@universidad.edu', '3005554494', 'estudiante', TO_DATE('27-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Axel', 'Torres', 'axel.torres@universidad.edu', '3345557027', 'estudiante', TO_DATE('25-01-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Samuel', 'Delgado', 'samuel.delgado@universidad.edu', '3845556224', 'administrativo', TO_DATE('19-01-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Valentino', 'Espinoza', 'valentino.espinoza@universidad.edu', '3285559643', 'profesor', TO_DATE('25-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Agustín', 'Bravo', 'agustín.bravo@universidad.edu', '3055552831', 'profesor', TO_DATE('16-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Thiago', 'Torres', 'thiago.torres@universidad.edu', '3725555621', 'administrativo', TO_DATE('11-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Rodrigo', 'Urrutia', 'rodrigo.urrutia@universidad.edu', '3525555858', 'estudiante', TO_DATE('15-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Valentina', 'Delgado', 'valentina.delgado@universidad.edu', '3545556398', 'profesor', TO_DATE('06-01-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Camila', 'Wong', 'camila.wong@universidad.edu', '3105556400', 'profesor', TO_DATE('29-01-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Agustín', 'Ortíz', 'agustín.ortíz@universidad.edu', '3195556750', 'profesor', TO_DATE('06-01-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Renée', 'Delgado', 'renée.delgado@universidad.edu', '3695555201', 'estudiante', TO_DATE('20-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('María José', 'Acosta', 'maría josé.acosta@universidad.edu', '3885555760', 'estudiante', TO_DATE('25-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Renée', 'Zúñiga', 'renée.zúñiga@universidad.edu', '3445558042', 'estudiante', TO_DATE('10-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Lorena', 'Orellana', 'lorena.orellana@universidad.edu', '3675557198', 'profesor', TO_DATE('25-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Antonio', 'Muñoz', 'antonio.muñoz@universidad.edu', '3365559998', 'estudiante', TO_DATE('25-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Juliana', 'Espinosa', 'juliana.espinosa@universidad.edu', '3195551591', 'profesor', TO_DATE('23-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Rodrigo', 'Wong', 'rodrigo.wong@universidad.edu', '3115558143', 'estudiante', TO_DATE('17-01-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Jimena', 'Ponce', 'jimena.ponce@universidad.edu', '3905554160', 'estudiante', TO_DATE('12-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Bruno', 'Ramírez', 'bruno.ramírez@universidad.edu', '3185556006', 'estudiante', TO_DATE('22-01-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Antonio', 'Díaz', 'antonio.díaz@universidad.edu', '3745553819', 'profesor', TO_DATE('13-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Lucas', 'Espinosa', 'lucas.espinosa@universidad.edu', '3355552502', 'estudiante', TO_DATE('14-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Axel', 'Ponce', 'axel.ponce@universidad.edu', '3065552672', 'estudiante', TO_DATE('21-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Jimena', 'Sandoval', 'jimena.sandoval@universidad.edu', '3605559222', 'administrativo', TO_DATE('26-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Diego', 'Guerra', 'diego.guerra@universidad.edu', '3465556749', 'profesor', TO_DATE('11-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Valentino', 'Maldonado', 'valentino.maldonado@universidad.edu', '3805554501', 'administrativo', TO_DATE('31-01-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Gabriela', 'Ibarra', 'gabriela.ibarra@universidad.edu', '3175558255', 'estudiante', TO_DATE('12-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Sofía', 'Pérez', 'sofía.pérez@universidad.edu', '3455557349', 'estudiante', TO_DATE('06-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Elena', 'Espinoza', 'elena.espinoza@universidad.edu', '3435554435', 'profesor', TO_DATE('23-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Martín', 'Delgado', 'martín.delgado@universidad.edu', '3855555976', 'profesor', TO_DATE('04-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Camila', 'Yánez', 'camila.yánez@universidad.edu', '3655552735', 'administrativo', TO_DATE('31-01-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Thiago', 'Alvarado', 'thiago.alvarado@universidad.edu', '3255555576', 'profesor', TO_DATE('31-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Joaquín', 'Osorio', 'joaquín.osorio@universidad.edu', '3195557967', 'administrativo', TO_DATE('25-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Samuel', 'Henríquez', 'samuel.henríquez@universidad.edu', '3545552448', 'estudiante', TO_DATE('15-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Andrea', 'Flores', 'andrea.flores@universidad.edu', '3205559069', 'administrativo', TO_DATE('13-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Fernanda', 'Flores', 'fernanda.flores@universidad.edu', '3825554470', 'profesor', TO_DATE('20-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Fernanda', 'Espinoza', 'fernanda.espinoza@universidad.edu', '3725553050', 'estudiante', TO_DATE('24-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Jimena', 'Orellana', 'jimena.orellana@universidad.edu', '3805554217', 'profesor', TO_DATE('05-01-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Fernanda', 'Alvarado', 'fernanda.alvarado@universidad.edu', '3275556115', 'estudiante', TO_DATE('03-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Martín', 'Cervantes', 'martín.cervantes@universidad.edu', '3895552501', 'administrativo', TO_DATE('04-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Gael', 'Vargas', 'gael.vargas@universidad.edu', '3365557330', 'estudiante', TO_DATE('02-05-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Carla', 'Maldonado', 'carla.maldonado@universidad.edu', '3575556309', 'estudiante', TO_DATE('30-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Gael', 'Herrera', 'gael.herrera@universidad.edu', '3635553379', 'administrativo', TO_DATE('16-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Lucas', 'López', 'lucas.lópez@universidad.edu', '3615559679', 'administrativo', TO_DATE('14-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Catalina', 'Navarro', 'catalina.navarro@universidad.edu', '3135555617', 'administrativo', TO_DATE('25-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Thiago', 'Urbina', 'thiago.urbina@universidad.edu', '3875559602', 'profesor', TO_DATE('09-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Diego', 'Naranjo', 'diego.naranjo@universidad.edu', '3295552579', 'profesor', TO_DATE('18-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Jimena', 'López', 'jimena.lópez@universidad.edu', '3525552006', 'estudiante', TO_DATE('31-01-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Daniela', 'Navarro', 'daniela.navarro@universidad.edu', '3905555704', 'administrativo', TO_DATE('26-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('María José', 'Herrera', 'maría josé.herrera@universidad.edu', '3455551889', 'estudiante', TO_DATE('26-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Diego', 'Díaz', 'diego.díaz@universidad.edu', '3155551774', 'profesor', TO_DATE('05-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Benjamín', 'Díaz', 'benjamín.díaz@universidad.edu', '3775552435', 'administrativo', TO_DATE('12-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Lorena', 'Naranjo', 'lorena.naranjo@universidad.edu', '3985553678', 'estudiante', TO_DATE('21-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Rodrigo', 'Fuentes', 'rodrigo.fuentes@universidad.edu', '3175554230', 'profesor', TO_DATE('05-05-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Sebastián', 'Urrutia', 'sebastián.urrutia@universidad.edu', '3065552456', 'estudiante', TO_DATE('27-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Juliana', 'Jiménez', 'juliana.jiménez@universidad.edu', '3635559571', 'administrativo', TO_DATE('13-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Fernanda', 'Jiménez', 'fernanda.jiménez@universidad.edu', '3805555413', 'profesor', TO_DATE('07-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Samuel', 'Wong', 'samuel.wong@universidad.edu', '3685555451', 'profesor', TO_DATE('07-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('María José', 'Flores', 'maría josé.flores@universidad.edu', '3155558899', 'profesor', TO_DATE('05-01-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Victoria', 'Ramírez', 'victoria.ramírez@universidad.edu', '3985558535', 'estudiante', TO_DATE('30-03-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Axel', 'Muñoz', 'axel.muñoz@universidad.edu', '3285556509', 'estudiante', TO_DATE('20-01-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Ignacio', 'Ramírez', 'ignacio.ramírez@universidad.edu', '3195554674', 'administrativo', TO_DATE('18-01-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Alejandro', 'Silva', 'alejandro.silva@universidad.edu', '3735559902', 'estudiante', TO_DATE('13-02-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Maximiliano', 'Wong', 'maximiliano.wong@universidad.edu', '3135556045', 'administrativo', TO_DATE('24-04-2025', 'DD-MM-YYYY'));
INSERT INTO Usuarios (nombre, apellido, email, telefono, tipo_usuario, fecha_registro)
VALUES ('Renée', 'Bravo', 'renée.bravo@universidad.edu', '3105557499', 'estudiante', TO_DATE('16-04-2025', 'DD-MM-YYYY'));


-- 8. Inserción en tabla Libros_Autores (asignación aleatoria de autores a libros)
INSERT INTO Libros_Autores (libro_id, autor_id)
SELECT l.libro_id, a.autor_id
FROM Libros l, Autores a
WHERE l.libro_id = 1 AND a.autor_id = 35;
INSERT INTO Libros_Autores (libro_id, autor_id)
SELECT l.libro_id, a.autor_id
FROM Libros l, Autores a
WHERE l.libro_id = 2 AND a.autor_id = 1;
INSERT INTO Libros_Autores (libro_id, autor_id)
SELECT l.libro_id, a.autor_id
FROM Libros l, Autores a
WHERE l.libro_id = 3 AND a.autor_id = 27;
INSERT INTO Libros_Autores (libro_id, autor_id)
SELECT l.libro_id, a.autor_id
FROM Libros l, Autores a
WHERE l.libro_id = 4 AND a.autor_id = 12;
INSERT INTO Libros_Autores (libro_id, autor_id)
SELECT l.libro_id, a.autor_id
FROM Libros l, Autores a
WHERE l.libro_id = 5 AND a.autor_id = 42;
INSERT INTO Libros_Autores (libro_id, autor_id)
SELECT l.libro_id, a.autor_id
FROM Libros l, Autores a
WHERE l.libro_id = 6 AND a.autor_id = 18;
INSERT INTO Libros_Autores (libro_id, autor_id)
SELECT l.libro_id, a.autor_id
FROM Libros l, Autores a
WHERE l.libro_id = 7 AND a.autor_id = 63;
INSERT INTO Libros_Autores (libro_id, autor_id)
SELECT l.libro_id, a.autor_id
FROM Libros l, Autores a
WHERE l.libro_id = 8 AND a.autor_id = 29;
INSERT INTO Libros_Autores (libro_id, autor_id)
SELECT l.libro_id, a.autor_id
FROM Libros l, Autores a
WHERE l.libro_id = 9 AND a.autor_id = 11;
INSERT INTO Libros_Autores (libro_id, autor_id)
SELECT l.libro_id, a.autor_id
FROM Libros l, Autores a
WHERE l.libro_id = 10 AND a.autor_id = 54;
INSERT INTO Libros_Autores (libro_id, autor_id)
SELECT l.libro_id, a.autor_id
FROM Libros l, Autores a
WHERE l.libro_id = 11 AND a.autor_id = 22;
INSERT INTO Libros_Autores (libro_id, autor_id)
SELECT l.libro_id, a.autor_id
FROM Libros l, Autores a
WHERE l.libro_id = 12 AND a.autor_id = 8;
INSERT INTO Libros_Autores (libro_id, autor_id)
SELECT l.libro_id, a.autor_id
FROM Libros l, Autores a
WHERE l.libro_id = 13 AND a.autor_id = 39;
INSERT INTO Libros_Autores (libro_id, autor_id)
SELECT l.libro_id, a.autor_id
FROM Libros l, Autores a
WHERE l.libro_id = 14 AND a.autor_id = 7;
INSERT INTO Libros_Autores (libro_id, autor_id)
SELECT l.libro_id, a.autor_id
FROM Libros l, Autores a
WHERE l.libro_id = 15 AND a.autor_id = 65;
INSERT INTO Libros_Autores (libro_id, autor_id)
SELECT l.libro_id, a.autor_id
FROM Libros l, Autores a
WHERE l.libro_id = 16 AND a.autor_id = 4;
INSERT INTO Libros_Autores (libro_id, autor_id)
SELECT l.libro_id, a.autor_id
FROM Libros l, Autores a
WHERE l.libro_id = 17 AND a.autor_id = 56;
INSERT INTO Libros_Autores (libro_id, autor_id)
SELECT l.libro_id, a.autor_id
FROM Libros l, Autores a
WHERE l.libro_id = 18 AND a.autor_id = 20;
INSERT INTO Libros_Autores (libro_id, autor_id)
SELECT l.libro_id, a.autor_id
FROM Libros l, Autores a
WHERE l.libro_id = 19 AND a.autor_id = 31;
INSERT INTO Libros_Autores (libro_id, autor_id)
SELECT l.libro_id, a.autor_id
FROM Libros l, Autores a
WHERE l.libro_id = 20 AND a.autor_id = 13;
INSERT INTO Libros_Autores (libro_id, autor_id)
SELECT l.libro_id, a.autor_id
FROM Libros l, Autores a
WHERE l.libro_id = 21 AND a.autor_id = 49;
INSERT INTO Libros_Autores (libro_id, autor_id)
SELECT l.libro_id, a.autor_id
FROM Libros l, Autores a
WHERE l.libro_id = 22 AND a.autor_id = 2;
INSERT INTO Libros_Autores (libro_id, autor_id)
SELECT l.libro_id, a.autor_id
FROM Libros l, Autores a
WHERE l.libro_id = 23 AND a.autor_id = 67;
INSERT INTO Libros_Autores (libro_id, autor_id)
SELECT l.libro_id, a.autor_id
FROM Libros l, Autores a
WHERE l.libro_id = 24 AND a.autor_id = 16;
INSERT INTO Libros_Autores (libro_id, autor_id)
SELECT l.libro_id, a.autor_id
FROM Libros l, Autores a
WHERE l.libro_id = 25 AND a.autor_id = 28;
INSERT INTO Libros_Autores (libro_id, autor_id)
SELECT l.libro_id, a.autor_id
FROM Libros l, Autores a
WHERE l.libro_id = 26 AND a.autor_id = 5;
INSERT INTO Libros_Autores (libro_id, autor_id)
SELECT l.libro_id, a.autor_id
FROM Libros l, Autores a
WHERE l.libro_id = 27 AND a.autor_id = 59;
INSERT INTO Libros_Autores (libro_id, autor_id)
SELECT l.libro_id, a.autor_id
FROM Libros l, Autores a
WHERE l.libro_id = 28 AND a.autor_id = 36;
INSERT INTO Libros_Autores (libro_id, autor_id)
SELECT l.libro_id, a.autor_id
FROM Libros l, Autores a
WHERE l.libro_id = 29 AND a.autor_id = 52;
INSERT INTO Libros_Autores (libro_id, autor_id)
SELECT l.libro_id, a.autor_id
FROM Libros l, Autores a
WHERE l.libro_id = 30 AND a.autor_id = 14;
INSERT INTO Libros_Autores (libro_id, autor_id)
SELECT l.libro_id, a.autor_id
FROM Libros l, Autores a
WHERE l.libro_id = 31 AND a.autor_id = 41;
INSERT INTO Libros_Autores (libro_id, autor_id)
SELECT l.libro_id, a.autor_id
FROM Libros l, Autores a
WHERE l.libro_id = 32 AND a.autor_id = 62;
INSERT INTO Libros_Autores (libro_id, autor_id)
SELECT l.libro_id, a.autor_id
FROM Libros l, Autores a
WHERE l.libro_id = 33 AND a.autor_id = 45;
INSERT INTO Libros_Autores (libro_id, autor_id)
SELECT l.libro_id, a.autor_id
FROM Libros l, Autores a
WHERE l.libro_id = 34 AND a.autor_id = 8;
INSERT INTO Libros_Autores (libro_id, autor_id)
SELECT l.libro_id, a.autor_id
FROM Libros l, Autores a
WHERE l.libro_id = 35 AND a.autor_id = 67;
INSERT INTO Libros_Autores (libro_id, autor_id)
SELECT l.libro_id, a.autor_id
FROM Libros l, Autores a
WHERE l.libro_id = 36 AND a.autor_id = 5;



-- 9. Inserción en tabla Libros_Categorias (asignación aleatoria de categorías a libros)
INSERT INTO Libros_Categorias (libro_id, categoria_id)
SELECT l.libro_id, c.categoria_id
FROM Libros l, Categorias c
WHERE l.libro_id = 1 AND c.categoria_id = 99;

INSERT INTO Libros_Categorias (libro_id, categoria_id)
SELECT l.libro_id, c.categoria_id
FROM Libros l, Categorias c
WHERE l.libro_id = 2 AND c.categoria_id = 195;

INSERT INTO Libros_Categorias (libro_id, categoria_id)
SELECT l.libro_id, c.categoria_id
FROM Libros l, Categorias c
WHERE l.libro_id = 3 AND c.categoria_id = 108;

INSERT INTO Libros_Categorias (libro_id, categoria_id)
SELECT l.libro_id, c.categoria_id
FROM Libros l, Categorias c
WHERE l.libro_id = 4 AND c.categoria_id = 11;

INSERT INTO Libros_Categorias (libro_id, categoria_id)
SELECT l.libro_id, c.categoria_id
FROM Libros l, Categorias c
WHERE l.libro_id = 5 AND c.categoria_id = 84;

INSERT INTO Libros_Categorias (libro_id, categoria_id)
SELECT l.libro_id, c.categoria_id
FROM Libros l, Categorias c
WHERE l.libro_id = 6 AND c.categoria_id = 29;

INSERT INTO Libros_Categorias (libro_id, categoria_id)
SELECT l.libro_id, c.categoria_id
FROM Libros l, Categorias c
WHERE l.libro_id = 7 AND c.categoria_id = 183;

INSERT INTO Libros_Categorias (libro_id, categoria_id)
SELECT l.libro_id, c.categoria_id
FROM Libros l, Categorias c
WHERE l.libro_id = 8 AND c.categoria_id = 23;

INSERT INTO Libros_Categorias (libro_id, categoria_id)
SELECT l.libro_id, c.categoria_id
FROM Libros l, Categorias c
WHERE l.libro_id = 9 AND c.categoria_id = 92;

INSERT INTO Libros_Categorias (libro_id, categoria_id)
SELECT l.libro_id, c.categoria_id
FROM Libros l, Categorias c
WHERE l.libro_id = 10 AND c.categoria_id = 33;

INSERT INTO Libros_Categorias (libro_id, categoria_id)
SELECT l.libro_id, c.categoria_id
FROM Libros l, Categorias c
WHERE l.libro_id = 11 AND c.categoria_id = 166;

INSERT INTO Libros_Categorias (libro_id, categoria_id)
SELECT l.libro_id, c.categoria_id
FROM Libros l, Categorias c
WHERE l.libro_id = 12 AND c.categoria_id = 145;

INSERT INTO Libros_Categorias (libro_id, categoria_id)
SELECT l.libro_id, c.categoria_id
FROM Libros l, Categorias c
WHERE l.libro_id = 13 AND c.categoria_id = 120;

INSERT INTO Libros_Categorias (libro_id, categoria_id)
SELECT l.libro_id, c.categoria_id
FROM Libros l, Categorias c
WHERE l.libro_id = 14 AND c.categoria_id = 70;

INSERT INTO Libros_Categorias (libro_id, categoria_id)
SELECT l.libro_id, c.categoria_id
FROM Libros l, Categorias c
WHERE l.libro_id = 15 AND c.categoria_id = 70;

INSERT INTO Libros_Categorias (libro_id, categoria_id)
SELECT l.libro_id, c.categoria_id
FROM Libros l, Categorias c
WHERE l.libro_id = 16 AND c.categoria_id = 195;

INSERT INTO Libros_Categorias (libro_id, categoria_id)
SELECT l.libro_id, c.categoria_id
FROM Libros l, Categorias c
WHERE l.libro_id = 17 AND c.categoria_id = 12;

INSERT INTO Libros_Categorias (libro_id, categoria_id)
SELECT l.libro_id, c.categoria_id
FROM Libros l, Categorias c
WHERE l.libro_id = 18 AND c.categoria_id = 179;

INSERT INTO Libros_Categorias (libro_id, categoria_id)
SELECT l.libro_id, c.categoria_id
FROM Libros l, Categorias c
WHERE l.libro_id = 19 AND c.categoria_id = 85;

INSERT INTO Libros_Categorias (libro_id, categoria_id)
SELECT l.libro_id, c.categoria_id
FROM Libros l, Categorias c
WHERE l.libro_id = 20 AND c.categoria_id = 31;

INSERT INTO Libros_Categorias (libro_id, categoria_id)
SELECT l.libro_id, c.categoria_id
FROM Libros l, Categorias c
WHERE l.libro_id = 21 AND c.categoria_id = 146;

INSERT INTO Libros_Categorias (libro_id, categoria_id)
SELECT l.libro_id, c.categoria_id
FROM Libros l, Categorias c
WHERE l.libro_id = 22 AND c.categoria_id = 162;

INSERT INTO Libros_Categorias (libro_id, categoria_id)
SELECT l.libro_id, c.categoria_id
FROM Libros l, Categorias c
WHERE l.libro_id = 23 AND c.categoria_id = 183;

INSERT INTO Libros_Categorias (libro_id, categoria_id)
SELECT l.libro_id, c.categoria_id
FROM Libros l, Categorias c
WHERE l.libro_id = 24 AND c.categoria_id = 63;

INSERT INTO Libros_Categorias (libro_id, categoria_id)
SELECT l.libro_id, c.categoria_id
FROM Libros l, Categorias c
WHERE l.libro_id = 25 AND c.categoria_id = 54;

INSERT INTO Libros_Categorias (libro_id, categoria_id)
SELECT l.libro_id, c.categoria_id
FROM Libros l, Categorias c
WHERE l.libro_id = 26 AND c.categoria_id = 103;

INSERT INTO Libros_Categorias (libro_id, categoria_id)
SELECT l.libro_id, c.categoria_id
FROM Libros l, Categorias c
WHERE l.libro_id = 27 AND c.categoria_id = 175;

INSERT INTO Libros_Categorias (libro_id, categoria_id)
SELECT l.libro_id, c.categoria_id
FROM Libros l, Categorias c
WHERE l.libro_id = 28 AND c.categoria_id = 105;

INSERT INTO Libros_Categorias (libro_id, categoria_id)
SELECT l.libro_id, c.categoria_id
FROM Libros l, Categorias c
WHERE l.libro_id = 29 AND c.categoria_id = 93;

INSERT INTO Libros_Categorias (libro_id, categoria_id)
SELECT l.libro_id, c.categoria_id
FROM Libros l, Categorias c
WHERE l.libro_id = 30 AND c.categoria_id = 64;

INSERT INTO Libros_Categorias (libro_id, categoria_id)
SELECT l.libro_id, c.categoria_id
FROM Libros l, Categorias c
WHERE l.libro_id = 31 AND c.categoria_id = 193;

INSERT INTO Libros_Categorias (libro_id, categoria_id)
SELECT l.libro_id, c.categoria_id
FROM Libros l, Categorias c
WHERE l.libro_id = 32 AND c.categoria_id = 146;

INSERT INTO Libros_Categorias (libro_id, categoria_id)
SELECT l.libro_id, c.categoria_id
FROM Libros l, Categorias c
WHERE l.libro_id = 33 AND c.categoria_id = 144;

INSERT INTO Libros_Categorias (libro_id, categoria_id)
SELECT l.libro_id, c.categoria_id
FROM Libros l, Categorias c
WHERE l.libro_id = 34 AND c.categoria_id = 26;

INSERT INTO Libros_Categorias (libro_id, categoria_id)
SELECT l.libro_id, c.categoria_id
FROM Libros l, Categorias c
WHERE l.libro_id = 35 AND c.categoria_id = 91;

INSERT INTO Libros_Categorias (libro_id, categoria_id)
SELECT l.libro_id, c.categoria_id
FROM Libros l, Categorias c
WHERE l.libro_id = 36 AND c.categoria_id = 112;



-- 10. Inserción en tabla Ejemplares (asignación aleatoria)
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 25 AND u.ubicacion_id = 6;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 25 AND u.ubicacion_id = 35;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 25 AND u.ubicacion_id = 32;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 25 AND u.ubicacion_id = 5;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 25 AND u.ubicacion_id = 25;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 25 AND u.ubicacion_id = 18;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 25 AND u.ubicacion_id = 31;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 26 AND u.ubicacion_id = 9;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 26 AND u.ubicacion_id = 35;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 26 AND u.ubicacion_id = 31;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 26 AND u.ubicacion_id = 11;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 26 AND u.ubicacion_id = 34;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 26 AND u.ubicacion_id = 17;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 26 AND u.ubicacion_id = 28;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 27 AND u.ubicacion_id = 28;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 27 AND u.ubicacion_id = 14;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 27 AND u.ubicacion_id = 13;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 27 AND u.ubicacion_id = 20;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 27 AND u.ubicacion_id = 33;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 27 AND u.ubicacion_id = 22;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 27 AND u.ubicacion_id = 21;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 28 AND u.ubicacion_id = 24;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 28 AND u.ubicacion_id = 29;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 28 AND u.ubicacion_id = 34;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 28 AND u.ubicacion_id = 8;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 28 AND u.ubicacion_id = 32;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 28 AND u.ubicacion_id = 31;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 28 AND u.ubicacion_id = 3;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 29 AND u.ubicacion_id = 22;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 29 AND u.ubicacion_id = 2;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 29 AND u.ubicacion_id = 15;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 29 AND u.ubicacion_id = 33;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 29 AND u.ubicacion_id = 1;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 29 AND u.ubicacion_id = 3;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 29 AND u.ubicacion_id = 23;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 30 AND u.ubicacion_id = 4;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 30 AND u.ubicacion_id = 15;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 30 AND u.ubicacion_id = 5;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 30 AND u.ubicacion_id = 3;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 30 AND u.ubicacion_id = 28;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 30 AND u.ubicacion_id = 11;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 30 AND u.ubicacion_id = 32;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 31 AND u.ubicacion_id = 33;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 31 AND u.ubicacion_id = 16;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 31 AND u.ubicacion_id = 18;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 31 AND u.ubicacion_id = 32;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 31 AND u.ubicacion_id = 7;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 31 AND u.ubicacion_id = 35;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 31 AND u.ubicacion_id = 5;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 32 AND u.ubicacion_id = 31;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 32 AND u.ubicacion_id = 16;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 32 AND u.ubicacion_id = 35;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 32 AND u.ubicacion_id = 27;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 32 AND u.ubicacion_id = 7;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 32 AND u.ubicacion_id = 4;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 32 AND u.ubicacion_id = 30;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 33 AND u.ubicacion_id = 28;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 33 AND u.ubicacion_id = 23;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 33 AND u.ubicacion_id = 35;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 33 AND u.ubicacion_id = 27;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 33 AND u.ubicacion_id = 15;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 33 AND u.ubicacion_id = 33;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 33 AND u.ubicacion_id = 24;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 34 AND u.ubicacion_id = 4;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 34 AND u.ubicacion_id = 7;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 34 AND u.ubicacion_id = 35;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 34 AND u.ubicacion_id = 26;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 34 AND u.ubicacion_id = 24;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 34 AND u.ubicacion_id = 11;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 34 AND u.ubicacion_id = 32;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 35 AND u.ubicacion_id = 7;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 35 AND u.ubicacion_id = 16;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 35 AND u.ubicacion_id = 13;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 35 AND u.ubicacion_id = 33;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 35 AND u.ubicacion_id = 18;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 35 AND u.ubicacion_id = 15;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 35 AND u.ubicacion_id = 5;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 36 AND u.ubicacion_id = 28;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 36 AND u.ubicacion_id = 12;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 36 AND u.ubicacion_id = 18;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 36 AND u.ubicacion_id = 30;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 36 AND u.ubicacion_id = 8;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 36 AND u.ubicacion_id = 35;
INSERT INTO Ejemplares (libro_id, estado, ubicacion_id, fecha_adquisicion)
SELECT l.libro_id, 'disponible', u.ubicacion_id, TO_DATE('06-05-2025', 'DD-MM-YYYY')
FROM Libros l, Ubicaciones u
WHERE l.libro_id = 36 AND u.ubicacion_id = 3;


-- 11. Inserción en tabla Prestamos (5 registros de ejemplo)
INSERT INTO Prestamos (
  prestamo_id,
  usuario_id,
  ejemplar_id,
  fecha_prestamo,
  fecha_devolucion_prevista,
  fecha_devolucion_real,
  estado
) VALUES (
  1,
  1,                    -- Juan Pérez (estudiante)
  1,                    -- ejemplar 1
  TO_DATE('01-05-2025','DD-MM-YYYY'),
  TO_DATE('08-05-2025','DD-MM-YYYY'),  -- +7 días
  NULL,
  'activo'
);

INSERT INTO Prestamos (
  prestamo_id,
  usuario_id,
  ejemplar_id,
  fecha_prestamo,
  fecha_devolucion_prevista,
  fecha_devolucion_real,
  estado
) VALUES (
  2,
  3,                    -- Carlos Rodríguez (profesor)
  2,                    -- ejemplar 2
  TO_DATE('15-04-2025','DD-MM-YYYY'),
  TO_DATE('15-05-2025','DD-MM-YYYY'),  -- +30 días
  NULL,
  'activo'
);

INSERT INTO Prestamos (
  prestamo_id,
  usuario_id,
  ejemplar_id,
  fecha_prestamo,
  fecha_devolucion_prevista,
  fecha_devolucion_real,
  estado
) VALUES (
  3,
  5,                    -- Pedro López (administrativo)
  3,                    -- ejemplar 3
  TO_DATE('10-03-2025','DD-MM-YYYY'),
  TO_DATE('25-03-2025','DD-MM-YYYY'),  -- +15 días
  TO_DATE('23-03-2025','DD-MM-YYYY'),
  'devuelto'
);

INSERT INTO Prestamos (
  prestamo_id,
  usuario_id,
  ejemplar_id,
  fecha_prestamo,
  fecha_devolucion_prevista,
  fecha_devolucion_real,
  estado
) VALUES (
  4,
  2,                    -- María González (estudiante)
  4,                    -- ejemplar 4
  TO_DATE('20-04-2025','DD-MM-YYYY'),
  TO_DATE('27-04-2025','DD-MM-YYYY'),  -- +7 días
  TO_DATE('30-04-2025','DD-MM-YYYY'),
  'atrasado'
);

INSERT INTO Prestamos (
  prestamo_id,
  usuario_id,
  ejemplar_id,
  fecha_prestamo,
  fecha_devolucion_prevista,
  fecha_devolucion_real,
  estado
) VALUES (
  5,
  4,                    -- Ana Martínez (profesor)
  5,                    -- ejemplar 5
  TO_DATE('01-04-2025','DD-MM-YYYY'),
  TO_DATE('01-05-2025','DD-MM-YYYY'),  -- +30 días
  NULL,
  'activo'
);


-- 12. Inserción en tabla Historial_Prestamos (3 registros de ejemplo)
INSERT INTO Historial_Prestamos (
  historial_id,
  prestamo_id,
  usuario_id,
  ejemplar_id,
  estado_anterior,
  estado_nuevo,
  fecha_cambio,
  usuario_db
) VALUES (
  1,
  3,    -- préstamo devuelto
  5,
  3,
  'activo',
  'devuelto',
  SYSDATE,
  USER
);

INSERT INTO Historial_Prestamos (
  historial_id,
  prestamo_id,
  usuario_id,
  ejemplar_id,
  estado_anterior,
  estado_nuevo,
  fecha_cambio,
  usuario_db
) VALUES (
  2,
  4,    -- préstamo atrasado
  2,
  4,
  'activo',
  'atrasado',
  SYSDATE,
  USER
);

INSERT INTO Historial_Prestamos (
  historial_id,
  prestamo_id,
  usuario_id,
  ejemplar_id,
  estado_anterior,
  estado_nuevo,
  fecha_cambio,
  usuario_db
) VALUES (
  3,
  2,    -- préstamo devuelto anticipadamente
  3,
  2,
  'activo',
  'devuelto',
  SYSDATE,
  USER
);

COMMIT;