<?php
// Configuración simple usando archivos JSON
class Database {
    private $dataDir = 'data/';
    
    public function __construct() {
        if (!file_exists($this->dataDir)) {
            mkdir($this->dataDir, 0755, true);
        }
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
                'IDUSUARIOS' => 1,
                'USUARIO' => '@LLL.NNN',
                'CONTRASENA' => 'LLL@NNN#'
            ];
            $usuarios[] = $newUser;
            $this->saveTableData('usuarios', $usuarios);
        }
    }
    
    public function getTableData($table) {
        // Intentar tanto minúsculas como mayúsculas
        $fileLower = $this->dataDir . $table . '.json';
        $fileUpper = $this->dataDir . strtoupper($table) . '.json';
        
        if (file_exists($fileLower)) {
            $content = file_get_contents($fileLower);
            return json_decode($content, true) ?: [];
        } elseif (file_exists($fileUpper)) {
            $content = file_get_contents($fileUpper);
            return json_decode($content, true) ?: [];
        }
        return [];
    }
    
    private function saveTableData($table, $data) {
        $file = $this->dataDir . strtoupper($table) . '.json';
        file_put_contents($file, json_encode($data, JSON_PRETTY_PRINT));
    }
    
    private function getNextId($table) {
        $data = $this->getTableData($table);
        if (empty($data)) {
            return 1;
        }
        $maxId = 0;
        $idField = 'ID' . strtoupper($table);
        foreach ($data as $record) {
            if (isset($record[$idField]) && $record[$idField] > $maxId) {
                $maxId = $record[$idField];
            }
        }
        return $maxId + 1;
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

function limpiarDatos($data) {
    return htmlspecialchars(trim($data));
}

function sendResponse($data, $status = 200) {
    http_response_code($status);
    header('Content-Type: application/json');
    echo json_encode($data);
    exit();
}
?>
