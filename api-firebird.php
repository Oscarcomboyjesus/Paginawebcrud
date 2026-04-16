<?php
require_once 'config-firebird.php';

// Configurar headers para CORS
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, PUT, DELETE, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type, Authorization');

// Manejar preflight requests
if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

try {
    $db = new Database();
    $method = $_SERVER['REQUEST_METHOD'];
    $table = $_GET['table'] ?? '';
    
    // Validar tabla
    $validTables = ['canciones', 'generos', 'interpretes', 'usuarios'];
    if (!in_array($table, $validTables)) {
        sendResponse(['error' => 'Tabla no válida'], 400);
    }
    
    $tableUpper = strtoupper($table);
    
    switch ($method) {
        case 'GET':
            // Obtener todos los registros
            $data = $db->getTableData($tableUpper);
            sendResponse($data);
            break;
            
        case 'POST':
            // Crear nuevo registro
            $input = json_decode(file_get_contents('php://input'), true);
            
            if (!$input) {
                sendResponse(['error' => 'Datos no válidos'], 400);
            }
            
            // Limpiar datos
            $cleanData = array_map('limpiarDatos', $input);
            
            // Insertar registro
            $id = $db->insert($tableUpper, $cleanData);
            
            sendResponse(['success' => true, 'id' => $id]);
            break;
            
        case 'PUT':
            // Actualizar registro
            $input = json_decode(file_get_contents('php://input'), true);
            $id = $input['id'] ?? null;
            
            if (!$id) {
                sendResponse(['error' => 'ID requerido'], 400);
            }
            
            unset($input['id']);
            
            // Limpiar datos
            $cleanData = array_map('limpiarDatos', $input);
            
            // Actualizar registro
            $db->update($tableUpper, $cleanData, "ID{$tableUpper} = :id", ['id' => $id]);
            
            sendResponse(['success' => true]);
            break;
            
        case 'DELETE':
            // Eliminar registro
            $id = $_GET['id'] ?? null;
            
            if (!$id) {
                sendResponse(['error' => 'ID requerido'], 400);
            }
            
            // Eliminar registro
            $db->delete($tableUpper, "ID{$tableUpper} = :id", ['id' => $id]);
            
            sendResponse(['success' => true]);
            break;
            
        default:
            sendResponse(['error' => 'Método no permitido'], 405);
    }
    
} catch (Exception $e) {
    sendResponse(['error' => $e->getMessage()], 500);
}
?>










