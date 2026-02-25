# Guia de Configuração e Execução
Este guia aborda como rodar o Gateway HTTP-NDN utilizando Docker para simular múltiplos nós.

## Execução com Docker (Multi-Nó)

### Execução do Back-End

Ideal para simular a rede NDN e testar a comunicação entre containers.

#### Build da Imagem

Gere a imagem base do projeto (certifique-se de estar na raiz do repo):

```Bash
docker build -t http-ndn-app .
```
#### Configuração da Rede

Para que os containers se comuniquem pelo nome (DNS interno), crie uma rede Docker:

```Bash
docker network create ndn-net
```
#### Iniciar os Containers

Execute cada nó em um terminal diferente (ou use -d para rodar em background):

##### Nó 1 (Gateway):

```Bash
docker run -e PYTHONUNBUFFERED=1 -e NODE_ID=1 \
  --name ndn-node-1 --network ndn-net \
  -p 8080:8080 http-ndn-app
```

##### Nó 2 (Target/Producer):

```Bash
docker run -e PYTHONUNBUFFERED=1 -e NODE_ID=2 \
  --name ndn-node-2 --network ndn-net \
  -p 8081:8080 http-ndn-app
```

#### Estabelecer Adjacência NDN (Peering)

Com os containers rodando, conecte os NFDs internos. No Nó 1, registre a rota para o prefixo do Nó 2:

``` Bash
docker exec -it ndn-node-1 nfdc face create remote udp://ndn-node-2

docker exec -it ndn-node-1 nfdc route add /br/ba/ssa/iota/second udp://ndn-node-2
```

#### Testando a API
Você pode testar se o Gateway está convertendo requisições HTTP para Interests NDN enviando um JSON-RPC via curl:

``` Bash
curl -X POST 'http://localhost:8080/node/1' 
```

Nota: Se estiver usando o Nó 2, altere a URL para http://localhost:8081/node/2.

### Execução do Front-End
Ideal para interagir com a rede NDN através de uma interface visual.

#### Build da Imagem do Front-End

Navegue até a pasta do front-end (aph-ndn) e gere a imagem:

```Bash
docker build -t aph-frontend .
```

#### Iniciar o Container do Front-End

Execute o container conectando-o à mesma rede dos nós NDN. Note que o Vite costuma subir na porta 3000 ou 5173 dentro do container, então mapeamos para a 3000 no host:

```Bash
docker run -it --rm \
  -p 3000:3000 \
  --name frontend-app \
  --network ndn-net \
  aph-frontend
```