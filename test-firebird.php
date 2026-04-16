<?php
// Script de prueba para verificar conexión a Firebird
echo "=== PRUEBA DE CONEXIÓN FIREBIRD ===\n";

// Verificar si PDO está disponible
if (!extension_loaded('pdo')) {
    echo "❌ PDO no está disponible\n";
    exit(1);
}
echo "✅ PDO está disponible\n";

// Verificar drivers PDO disponibles
$drivers = PDO::getAvailableDrivers();
echo "📋 Drivers PDO disponibles: " . implode(', ', $drivers) . "\n";

// Verificar si Firebird está disponible
if (in_array('firebird', $drivers)) {
    echo "✅ Driver Firebird está disponible\n";
    
    // Intentar conectar
    try {
        $host = 'localhost';
        $database = '/tmp/exa_feliz_OJC.fdb';
        $username = 'SYSDBA';
        $password = 'masterkey';
        $charset = 'UTF8';
        
        $dsn = "firebird:dbname={$host}:{$database};charset={$charset}";
        $pdo = new PDO($dsn, $username, $password);
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        
        echo "✅ Conexión a Firebird exitosa\n";
        
        // Probar consulta
        $stmt = $pdo->query("SELECT COUNT(*) FROM CANCIONES");
        $count = $stmt->fetchColumn();
        echo "📊 Canciones en la BD: $count\n";
        
        $stmt = $pdo->query("SELECT COUNT(*) FROM GENEROS");
        $count = $stmt->fetchColumn();
        echo "📊 Géneros en la BD: $count\n";
        
        $stmt = $pdo->query("SELECT COUNT(*) FROM INTERPRETES");
        $count = $stmt->fetchColumn();
        echo "📊 Intérpretes en la BD: $count\n";
        
        $stmt = $pdo->query("SELECT COUNT(*) FROM USUARIOS");
        $count = $stmt->fetchColumn();
        echo "📊 Usuarios en la BD: $count\n";
        
        echo "\n🎉 ¡CONEXIÓN A FIREBIRD FUNCIONANDO PERFECTAMENTE!\n";
        
    } catch (PDOException $e) {
        echo "❌ Error de conexión: " . $e->getMessage() . "\n";
    }
} else {
    echo "❌ Driver Firebird NO está disponible\n";
    echo "💡 Necesitas instalar el driver primero\n";
}
?>










