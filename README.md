# Node.js Docker Application

Aplicação Node.js com Express que salva timestamps em formato JSON, demonstrando o uso de Docker, Docker Compose e volumes para persistência de dados.

## 📋 Objetivo da Aplicação

Esta aplicação web simples desenvolvida em Node.js:
- Recebe requisições HTTP GET na rota `/`
- Captura a data e hora atual no timezone de Brasília (UTC-3)
- Salva o timestamp em formato ISO 8601 em um arquivo JSON
- Persiste os dados usando Docker Volumes
- Retorna uma resposta JSON confirmando a operação

**Formato do timestamp gerado:** `2025-11-08T14:30:00-03:00`

## 🏗️ Estrutura do Projeto

```
node_docker_app/
├── docker/
│   ├── Dockerfile              # Instruções para construir a imagem
│   └── docker-compose.yml      # Orquestração de containers
├── data/                       # Dados persistentes (criado automaticamente)
│   └── data.json              # Arquivo JSON com timestamps
├── index.js                    # Código principal da aplicação
├── package.json                # Dependências do Node.js
├── package-lock.json
└── README.md                   # Este arquivo
```

## 🛠️ Pré-requisitos

- [Docker Desktop](https://www.docker.com/products/docker-desktop) instalado e em execução
- [Docker Compose](https://docs.docker.com/compose/install/) (geralmente já incluído no Docker Desktop)
- Porta `3000` disponível no host

## 🚀 Como Construir a Imagem Docker

### Opção 1: Usando Docker Compose (Recomendado)

```bash
# Navegar até a pasta docker
cd docker

# Construir a imagem
docker-compose build
```

### Opção 2: Usando Docker Build Manual

```bash
# A partir da raiz do projeto
docker build -f docker/Dockerfile -t node-docker-app .
```

## ▶️ Como Executar o Container

### Opção 1: Usando Docker Compose (Recomendado)

```bash
# Navegar até a pasta docker
cd docker

# Iniciar o container em modo detached (background)
docker-compose up -d

# Ou iniciar e ver logs em tempo real
docker-compose up
```

### Opção 2: Usando Docker Run Manual

**PowerShell:**
```powershell
# A partir da raiz do projeto
docker run -d -p 3000:3000 -v "${PWD}\data:/app/data" --name node-app node-docker-app
```

**CMD:**
```cmd
# A partir da raiz do projeto
docker run -d -p 3000:3000 -v "%cd%\data:/app/data" --name node-app node-docker-app
```

**Caminho Absoluto (qualquer terminal):**
```bash
# Substituir <caminho-do-projeto> pelo caminho real
docker run -d -p 3000:3000 -v "<caminho-do-projeto>\data:/app/data" --name node-app node-docker-app
```

## 🧪 Como Testar a Aplicação

### 1. Verificar se o Container está Rodando

```bash
# Listar containers ativos
docker ps

# Ver logs da aplicação
docker-compose logs -f app
```

**Saída esperada:**
```
app_1  | Servidor rodando na porta 3000
```

### 2. Fazer Requisição HTTP

**Opção A: Navegador**
- Acesse: http://localhost:3000


**Opção B: Insomnia/Postman**
- Method: `GET`
- URL: `http://localhost:3000`


### 4. Verificar o Arquivo JSON Gerado

**Conteúdo esperado do `data/data.json`:**
```json
{
  "timedate": "2025-11-08T14:30:00-03:00"
}
```
