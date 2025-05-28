echo "Eliminando recursos existentes..."
kubectl delete -f kubernetes/06-deployments.yaml
kubectl delete -f kubernetes/05-persistent-volumes.yaml
kubectl delete -f kubernetes/04-services.yaml
kubectl delete -f kubernetes/03-secrets.yaml
kubectl delete -f kubernetes/02-configmap.yaml
kubectl delete -f kubernetes/01-namespace.yaml

echo "Recreando la imagen Docker..."
docker rmi biblioteca-api:latest
docker build -t biblioteca-api:latest .

echo "Aplicando manifiestos de Kubernetes en orden correcto..."
kubectl apply -f kubernetes/01-namespace.yaml
echo "Namespace creado. Esperando 2 segundos..."
sleep 2

kubectl apply -f kubernetes/02-configmap.yaml
echo "ConfigMap creado. Esperando 2 segundos..."
sleep 2

kubectl apply -f kubernetes/03-secrets.yaml
echo "Secrets creados. Esperando 2 segundos..."
sleep 2

kubectl apply -f kubernetes/04-services.yaml
echo "Servicios creados. Esperando 2 segundos..."
sleep 2

kubectl apply -f kubernetes/05-persistent-volumes.yaml
echo "Volúmenes persistentes creados. Esperando 5 segundos..."
sleep 5

kubectl apply -f kubernetes/06-deployments.yaml
echo "Deployments creados."

echo "Monitoreo del despliegue:"
kubectl get pods -n biblioteca-system -w