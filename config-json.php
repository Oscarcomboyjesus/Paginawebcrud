<?php
// Configuración alternativa usando archivos JSON
class Database {
    private $dataDir = 'data/';
    private $tables = ['canciones', 'generos', 'interpretes', 'usuarios'];
    
    public function __construct() {
        $this->createDataDir();
        $this->initializeData();
    }
    
    private function createDataDir() {
        if (!file_exists($this->dataDir)) {
            mkdir($this->dataDir, 0755, true);
        }
    }
    
    private function initializeData() {
        foreach ($this->tables as $table) {
            $file = $this->dataDir . $table . '.json';
            if (!file_exists($file)) {
                $this->saveTableData($table, []);
            }
        }
        
        // Crear usuario por defecto si no existe
        $this->createDefaultUser();
    }
    
    private function createDefaultUser() {
        $usuarios = $this->getTableData('usuarios');
        $userExists = false;
        
        foreach ($usuarios as $user) {
            if ($user['USUARIO'] === '@LLL.NNN') {
                $userExists = true;
                break;
            }
        }
        
        if (!$userExists) {
            $newUser = [
                'IDUSUARIOS' => $this->getNextId('usuarios'),
                'USUARIO' => '@LLL.NNN',
                'CONTRASENA' => 'LLL@NNN#'
            ];
            $usuarios[] = $newUser;
            $this->saveTableData('usuarios', $usuarios);
        }
    }
    
    public function getTableData($table) {
        $file = $this->dataDir . $table . '.json';
        if (file_exists($file)) {
            $content = file_get_contents($file);
            return json_decode($content, true) ?: [];
        }
        return [];
    }
    
    private function saveTableData($table, $data) {
        $file = $this->dataDir . $table . '.json';
        file_put_contents($file, json_encode($data, JSON_PRETTY_PRINT));
    }
    
    private function getNextId($table) {
        $data = $this->getTableData($table);
        if (empty($data)) {
            return 1;
        }
        $maxId = 0;
        foreach ($data as $record) {
            $idField = 'ID' . strtoupper($table);
            if (isset($record[$idField]) && $record[$idField] > $maxId) {
                $maxId = $record[$idField];
            }
        }
        return $maxId + 1;
    }
    
    public function getConnection() {
        return $this; // Simulamos una conexión
    }
    
    public function query($sql, $params = []) {
        // Esta función no se usa en esta implementación
        return null;
    }
    
    public function fetchAll($sql, $params = []) {
        $table = $this->extractTableFromSql($sql);
        if ($table) {
            return $this->getTableData($table);
        }
        // Si no se puede extraer de SQL, usar el parámetro table
        return $this->getTableData($params['table'] ?? '');
    }
    
    public function fetchOne($sql, $params = []) {
        $table = $this->extractTableFromSql($sql);
        $data = $this->getTableData($table);
        return !empty($data) ? $data[0] : null;
    }
    
    private function extractTableFromSql($sql) {
        // Extraer nombre de tabla del SQL
        if (preg_match('/FROM\s+(\w+)/i', $sql, $matches)) {
            return strtolower($matches[1]);
        }
        return '';
    }
    
    public function insert($table, $data) {
        $tableData = $this->getTableData($table);
        $idField = 'ID' . strtoupper($table);
        $data[$idField] = $this->getNextId($table);
        $tableData[] = $data;
        $this->saveTableData($table, $tableData);
        return $data[$idField];
    }
    
    public function update($table, $data, $where, $whereParams = []) {
        $tableData = $this->getTableData($table);
        $idField = 'ID' . strtoupper($table);
        
        // Extraer ID de whereParams
        $id = $whereParams['id'] ?? null;
        
        if ($id) {
            foreach ($tableData as $index => $record) {
                if ($record[$idField] == $id) {
                    $tableData[$index] = array_merge($record, $data);
                    break;
                }
            }
            $this->saveTableData($table, $tableData);
        }
        
        return true;
    }
    
    public function delete($table, $where, $params = []) {
        $tableData = $this->getTableData($table);
        $idField = 'ID' . strtoupper($table);
        
        // Extraer ID de params
        $id = $params['id'] ?? null;
        
        if ($id) {
            $tableData = array_filter($tableData, function($record) use ($idField, $id) {
                return $record[$idField] != $id;
            });
            $this->saveTableData($table, array_values($tableData));
        }
        
        return true;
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
