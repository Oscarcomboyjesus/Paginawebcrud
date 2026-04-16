#!/bin/bash

echo "🔥 INSTALANDO DRIVERS FIREBIRD PARA PHP"
echo "========================================"

# Actualizar sistema
echo "📦 Actualizando sistema..."
sudo apt update

# Instalar dependencias
echo "📦 Instalando dependencias de Firebird..."
sudo apt install -y firebird-dev libfbclient2-dev

# Instalar herramientas PHP
echo "📦 Instalando herramientas PHP..."
sudo apt install -y php-dev php-pear

# Instalar extensión PHP
echo "📦 Instalando extensión PHP para Firebird..."
sudo pecl install interbase

# Habilitar extensión
echo "📦 Habilitando extensión..."
echo "extension=interbase.so" | sudo tee -a /etc/php/8.3/cli/php.ini
echo "extension=interbase.so" | sudo tee -a /etc/php/8.3/apache2/php.ini

# Reiniciar servicios
echo "📦 Reiniciando servicios..."
sudo systemctl restart apache2

# Verificar instalación
echo "🔍 Verificando instalación..."
php -m | grep -i interbase
php -r "print_r(PDO::getAvailableDrivers());"

echo "✅ Instalación completada!"
echo "🚀 Ahora ejecuta: php test-firebird.php"










