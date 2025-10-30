#!/bin/bash

# Journal Check - Script de Inicio Rápido
# Este script configura y ejecuta la aplicación Journal Check

echo "🚀 Iniciando Journal Check - Sistema de Evaluación de Revistas Científicas"
echo "=================================================================="

# Colores para output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m' # No Color

# Función para imprimir mensajes con color
print_status() {
    echo -e "${BLUE}[INFO]${NC} $1"
}

print_success() {
    echo -e "${GREEN}[SUCCESS]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Verificar si Node.js está instalado
check_node() {
    if ! command -v node &> /dev/null; then
        print_error "Node.js no está instalado. Por favor instala Node.js 16+ desde https://nodejs.org/"
        exit 1
    fi
    
    NODE_VERSION=$(node --version | cut -d'v' -f2 | cut -d'.' -f1)
    if [ "$NODE_VERSION" -lt 16 ]; then
        print_error "Node.js versión $NODE_VERSION detectada. Se requiere versión 16 o superior."
        exit 1
    fi
    
    print_success "Node.js $(node --version) detectado"
}

# Verificar si MongoDB está ejecutándose
check_mongodb() {
    if ! command -v mongod &> /dev/null; then
        print_warning "MongoDB no está instalado o no está en el PATH"
        print_warning "Por favor instala MongoDB 4.4+ desde https://www.mongodb.com/try/download/community"
        return 1
    fi
    
    # Verificar si MongoDB está ejecutándose
    if ! pgrep -x "mongod" > /dev/null; then
        print_warning "MongoDB no está ejecutándose. Intentando iniciar..."
        
        # Intentar iniciar MongoDB
        if command -v brew &> /dev/null; then
            # macOS con Homebrew
            brew services start mongodb-community
        elif command -v systemctl &> /dev/null; then
            # Linux con systemd
            sudo systemctl start mongod
        else
            print_warning "No se pudo iniciar MongoDB automáticamente. Por favor inicia MongoDB manualmente."
            return 1
        fi
        
        # Esperar un momento para que MongoDB inicie
        sleep 3
    fi
    
    print_success "MongoDB está ejecutándose"
    return 0
}

# Instalar dependencias
install_dependencies() {
    print_status "Instalando dependencias..."
    
    # Instalar dependencias del proyecto raíz
    if [ ! -d "node_modules" ]; then
        print_status "Instalando dependencias del proyecto raíz..."
        npm install
    fi
    
    # Instalar dependencias del backend
    if [ ! -d "backend/node_modules" ]; then
        print_status "Instalando dependencias del backend..."
        cd backend
        npm install
        cd ..
    fi
    
    # Instalar dependencias del frontend
    if [ ! -d "frontend/node_modules" ]; then
        print_status "Instalando dependencias del frontend..."
        cd frontend
        npm install
        cd ..
    fi
    
    print_success "Dependencias instaladas correctamente"
}

# Configurar variables de entorno
setup_environment() {
    print_status "Configurando variables de entorno..."
    
    if [ ! -f "backend/.env" ]; then
        if [ -f "backend/config.env.example" ]; then
            print_status "Creando archivo .env desde config.env.example..."
            cp backend/config.env.example backend/.env
            print_warning "Archivo .env creado. Por favor revisa y modifica las variables según sea necesario."
        else
            print_error "No se encontró config.env.example. Creando archivo .env básico..."
            cat > backend/.env << EOF
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/journal-check
JWT_SECRET=mi_clave_secreta_muy_larga_y_segura_123456789
FRONTEND_URL=http://localhost:3000
EOF
        fi
    else
        print_success "Archivo .env ya existe"
    fi
}

# Verificar puertos
check_ports() {
    print_status "Verificando puertos..."
    
    # Verificar puerto 5000 (backend)
    if lsof -Pi :5000 -sTCP:LISTEN -t >/dev/null 2>&1; then
        print_warning "Puerto 5000 está en uso. El backend podría no iniciarse correctamente."
    else
        print_success "Puerto 5000 disponible para el backend"
    fi
    
    # Verificar puerto 3000 (frontend)
    if lsof -Pi :3000 -sTCP:LISTEN -t >/dev/null 2>&1; then
        print_warning "Puerto 3000 está en uso. El frontend podría no iniciarse correctamente."
    else
        print_success "Puerto 3000 disponible para el frontend"
    fi
}

# Función principal
main() {
    echo ""
    print_status "Iniciando verificación del sistema..."
    
    # Verificaciones
    check_node
    check_mongodb
    install_dependencies
    setup_environment
    check_ports
    
    echo ""
    print_success "Sistema verificado correctamente"
    echo ""
    print_status "Iniciando Journal Check..."
    echo ""
    
    # Iniciar la aplicación
    if command -v concurrently &> /dev/null; then
        print_status "Ejecutando con concurrently..."
        npm run dev
    else
        print_warning "concurrently no está instalado. Instalando..."
        npm install -g concurrently
        print_status "Ejecutando con concurrently..."
        npm run dev
    fi
}

# Manejar señales de interrupción
trap 'echo ""; print_warning "Deteniendo Journal Check..."; exit 0' INT TERM

# Ejecutar función principal
main


