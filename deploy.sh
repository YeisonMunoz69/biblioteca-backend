# Script de despliegue para Kubernetes con Kind
set -e

echo "🚀 Iniciando despliegue de Biblioteca en Kubernetes..."

# Verificar que Kind esté instalado
if ! command -v kind &> /dev/null; then
    echo "❌ Kind no está instalado. Instalando..."
    if [[ "$OSTYPE" == "darwin"* ]]; then
        brew install kind
    else
        echo "Por favor instala Kind manualmente: https://kind.sigs.k8s.io/docs/user/quick-start/"
        exit 1
    fi
fi

# Verificar que kubectl esté instalado
if ! command -v kubectl &> /dev/null; then
    echo "❌ kubectl no está instalado. Instalando..."
    if [[ "$OSTYPE" == "darwin"* ]]; then
        brew install kubectl
    else
        echo "Por favor instala kubectl manualmente"
        exit 1
    fi
fi

# Crear cluster de Kind si no existe
if ! kind get clusters | grep -q "biblioteca-cluster"; then
    echo "📦 Creando cluster Kind..."
    kind create cluster --name biblioteca-cluster --config - <<EOF
kind: Cluster
apiVersion: kind.x-k8s.io/v1alpha4
nodes:
- role: control-plane
  extraPortMappings:
  - containerPort: 30000
    hostPort: 3000
    protocol: TCP
EOF
else
    echo "✅ Cluster biblioteca-cluster ya existe"
fi

# CRÍTICO: Configurar kubectl para usar el cluster correcto
echo "🔧 Estableciendo contexto de kubectl a kind-biblioteca-cluster..."
kubectl config use-context kind-biblioteca-cluster

# Verificar que estamos en el contexto correcto
echo "🔧 Verificando contexto actual..."
CURRENT_CONTEXT=$(kubectl config current-context)
echo "📍 Contexto actual: $CURRENT_CONTEXT"

if [ "$CURRENT_CONTEXT" != "kind-biblioteca-cluster" ]; then
    echo "❌ Error: No se pudo establecer el contexto correcto"
    echo "Contextos disponibles:"
    kubectl config get-contexts
    exit 1
fi

kubectl cluster-info

# Construir imagen de la API
echo "🔨 Construyendo imagen de la API..."
docker build -t biblioteca-api:latest .

# Cargar imagen en Kind
echo "📤 Cargando imagen en Kind..."
kind load docker-image biblioteca-api:latest --name biblioteca-cluster

# Aplicar manifiestos de Kubernetes
echo "🎯 Aplicando manifiestos de Kubernetes..."

# Aplicar en orden específico
kubectl apply -f kubernetes/01-namespace.yaml
kubectl apply -f kubernetes/02-configmap.yaml
kubectl apply -f kubernetes/03-secrets.yaml

# Verificar si ya existe un StorageClass, si no, crear uno
echo "🗄️ Configurando StorageClass..."
if ! kubectl get storageclass local-storage &>/dev/null; then
    echo "📦 Creando StorageClass para Kind..."
    kubectl apply -f kubernetes/04-1-storageclass.yaml
else
    echo "✅ StorageClass ya existe"
fi

kubectl apply -f kubernetes/05-persistent-volumes.yaml
kubectl apply -f kubernetes/04-services.yaml

# Los PVCs en Kind no se "bind" hasta que un pod los use (WaitForFirstConsumer)
echo "📋 Verificando PVCs (estarán Pending hasta que los pods los usen)..."
kubectl get pvc -n biblioteca-system

# Aplicar deployments
kubectl apply -f kubernetes/06-deployments.yaml

echo "🔍 Verificando el estado del despliegue..."

# Función para verificar el estado de los pods
check_pods() {
    echo "📊 Estado de los pods:"
    kubectl get pods -n biblioteca-system -o wide
    
    echo -e "\n📋 Estado de los servicios:"
    kubectl get svc -n biblioteca-system
    
    echo -e "\n💾 Estado de los PVCs:"
    kubectl get pvc -n biblioteca-system
}

check_pods

echo -e "\n⏳ Esperando a que Oracle esté listo (esto puede tomar varios minutos)..."
kubectl wait --for=condition=Ready pod -l app=oracle-db -n biblioteca-system --timeout=600s || true

echo -e "\n⏳ Esperando a que MongoDB esté listo..."
kubectl wait --for=condition=Ready pod -l app=mongodb -n biblioteca-system --timeout=300s || true

echo -e "\n⏳ Esperando a que Redis esté listo..."
kubectl wait --for=condition=Ready pod -l app=redis -n biblioteca-system --timeout=120s || true

echo -e "\n⏳ Esperando a que la API esté lista (esto puede tomar varios minutos debido a la sincronización inicial)..."
kubectl wait --for=condition=Ready pod -l app=biblioteca-api -n biblioteca-system --timeout=900s || {
    echo "⚠️  La API tardó más de lo esperado. Verificando estado..."
    kubectl get pods -n biblioteca-system
    echo "Ver logs: kubectl logs -f deployment/biblioteca-api -n biblioteca-system"
}

# Verificar estado final
echo -e "\n🎉 Estado final del despliegue:"
check_pods

# Configurar port-forward para acceder a la API
echo -e "\n🌐 Configurando acceso a la API..."
echo "Para acceder a la API, ejecuta:"
echo "kubectl port-forward svc/api-service 3000:80 -n biblioteca-system"
echo ""
echo "Luego podrás acceder a: http://localhost:3000"

# Comandos útiles
echo -e "\n📝 Comandos útiles:"
echo "- Ver logs de la API: kubectl logs -f deployment/biblioteca-api -n biblioteca-system"
echo "- Ver logs de Oracle: kubectl logs -f statefulset/oracle-db -n biblioteca-system"
echo "- Ver todos los pods: kubectl get pods -n biblioteca-system"
echo "- Conectar a Oracle: kubectl exec -it oracle-db-0 -n biblioteca-system -- sqlplus system/oracle@XEPDB1"
echo "- Limpiar todo: kind delete cluster --name biblioteca-cluster"

echo -e "\n✅ Despliegue completado!"