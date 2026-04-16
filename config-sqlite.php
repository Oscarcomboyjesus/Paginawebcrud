<?php
// Configuración alternativa con SQLite
class Database {
    private $connection;
    private $dbFile = 'musical.db';
    
    public function __construct() {
        $this->connect();
        $this->createTables();
    }
    
    private function connect() {
        try {
            $this->connection = new PDO("sqlite:{$this->dbFile}");
            $this->connection->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        } catch (PDOException $e) {
            die("Error de conexión SQLite: " . $e->getMessage());
        }
    }
    
    private function createTables() {
        // Crear tablas si no existen
        $tables = [
            "CREATE TABLE IF NOT EXISTS CANCIONES (
                IDCANCION INTEGER PRIMARY KEY AUTOINCREMENT,
                TITULO VARCHAR(100),
                DURACION VARCHAR(100),
                TIEMPO VARCHAR(100),
                IDIOMA VARCHAR(100),
                INSTRUMENTAL VARCHAR(100)
            )",
            "CREATE TABLE IF NOT EXISTS GENEROS (
                IDGENERO INTEGER PRIMARY KEY AUTOINCREMENT,
                NOMBRE VARCHAR(100),
                DESCRIPCION VARCHAR(200)
            )",
            "CREATE TABLE IF NOT EXISTS INTERPRETES (
                IDINTERPRETE INTEGER PRIMARY KEY AUTOINCREMENT,
                NOMBRE VARCHAR(100),
                ANOLANZAMIENTO VARCHAR(100),
                ANORETIRO VARCHAR(100),
                TIPOINTERPETE VARCHAR(100)
            )",
            "CREATE TABLE IF NOT EXISTS USUARIOS (
                IDUSUARIOS INTEGER PRIMARY KEY AUTOINCREMENT,
                USUARIO VARCHAR(100),
                CONTRASENA VARCHAR(100)
            )"
        ];
        
        foreach ($tables as $sql) {
            $this->connection->exec($sql);
        }
        
        // Insertar usuario por defecto si no existe
        $this->insertDefaultUser();
    }
    
    private function insertDefaultUser() {
        $stmt = $this->connection->prepare("SELECT COUNT(*) FROM USUARIOS WHERE USUARIO = ?");
        $stmt->execute(['@LLL.NNN']);
        $count = $stmt->fetchColumn();
        
        if ($count == 0) {
            $this->connection->prepare("INSERT INTO USUARIOS (USUARIO, CONTRASENA) VALUES (?, ?)")
                ->execute(['@LLL.NNN', 'LLL@NNN#']);
        }
    }
    
    public function getConnection() {
        return $this->connection;
    }
    
    public function query($sql, $params = []) {
        try {
            $stmt = $this->connection->prepare($sql);
            $stmt->execute($params);
            return $stmt;
        } catch (PDOException $e) {
            throw new Exception("Error en consulta: " . $e->getMessage());
        }
    }
    
    public function fetchAll($sql, $params = []) {
        $stmt = $this->query($sql, $params);
        return $stmt->fetchAll(PDO::FETCH_ASSOC);
    }
    
    public function fetchOne($sql, $params = []) {
        $stmt = $this->query($sql, $params);
        return $stmt->fetch(PDO::FETCH_ASSOC);
    }
    
    public function insert($table, $data) {
        $columns = implode(',', array_keys($data));
        $placeholders = ':' . implode(', :', array_keys($data));
        $sql = "INSERT INTO {$table} ({$columns}) VALUES ({$placeholders})";
        
        $this->query($sql, $data);
        return $this->connection->lastInsertId();
    }
    
    public function update($table, $data, $where, $whereParams = []) {
        $setParts = [];
        foreach ($data as $key => $value) {
            $setParts[] = "{$key} = :{$key}";
        }
        $setClause = implode(', ', $setParts);
        
        $sql = "UPDATE {$table} SET {$setClause} WHERE {$where}";
        $params = array_merge($data, $whereParams);
        
        return $this->query($sql, $params);
    }
    
    public function delete($table, $where, $params = []) {
        $sql = "DELETE FROM {$table} WHERE {$where}";
        return $this->query($sql, $params);
    }
}

// Función para limpiar datos de entrada
function limpiarDatos($data) {
    return htmlspecialchars(trim($data));
}

// Función para enviar respuesta JSON
function sendResponse($data, $status = 200) {
    http_response_code($status);
    header('Content-Type: application/json');
    echo json_encode($data);
    exit();
}
?>






