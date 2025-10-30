#!/bin/bash

# Script para iniciar el servidor con MongoDB Atlas
echo "🚀 Iniciando Journal Check con MongoDB Atlas..."

# Verificar si existe el archivo .env
if [ ! -f "backend/.env" ]; then
    echo "📝 Configurando archivo .env para MongoDB Atlas..."
    cp backend/mongodb-atlas.env backend/.env
    echo "✅ Archivo .env creado. Por favor, edita el archivo y reemplaza <db_password> con tu contraseña real."
    echo "📁 Archivo: backend/.env"
    echo ""
    echo "🔧 Para editar el archivo:"
    echo "   nano backend/.env"
    echo ""
    echo "⚠️  IMPORTANTE: Reemplaza <db_password> con tu contraseña real de MongoDB Atlas"
    echo ""
    read -p "¿Has configurado la contraseña? (y/n): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        echo "❌ Configura primero la contraseña en backend/.env"
        exit 1
    fi
fi

# Verificar que la contraseña esté configurada
if grep -q "<db_password>" backend/.env; then
    echo "❌ ERROR: Debes reemplazar <db_password> con tu contraseña real en backend/.env"
    echo "📁 Edita el archivo: backend/.env"
    exit 1
fi

echo "✅ Configuración verificada"
echo ""

# Instalar dependencias del backend
echo "📦 Instalando dependencias del backend..."
cd backend
npm install

# Instalar dependencias del frontend
echo "📦 Instalando dependencias del frontend..."
cd ../frontend
npm install

# Volver al directorio raíz
cd ..

echo ""
echo "🎯 Configuración completada:"
echo "   • MongoDB Atlas: ta-test.aiagfht.mongodb.net"
echo "   • Base de datos: journal-check"
echo "   • Usuario: robigarci"
echo ""
echo "🚀 Para iniciar el servidor:"
echo "   npm run dev"
echo ""
echo "🌐 El frontend estará disponible en: http://localhost:3000"
echo "🔧 El backend estará disponible en: http://localhost:5000"


