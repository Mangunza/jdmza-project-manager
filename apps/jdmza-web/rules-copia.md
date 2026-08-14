# React Project Rules

## Estrutura

- Cada pasta deve ter apenas uma responsabilidade.
- Cada feature deve ser independente.
- Nunca misturar lógica de negócio com a interface.
- Componentes apenas apresentam dados.
- Hooks tratam da lógica reutilizável.
- Services comunicam com a API.
- Utils contêm funções auxiliares.

## Components

- Um componente por ficheiro.
- Componentes reutilizáveis ficam em /components.
- Não fazer chamadas fetch() dentro dos componentes.

## Pages

- Cada página representa uma rota.
- As páginas apenas organizam componentes.

## Services

- Toda comunicação HTTP deve ficar em /services.
- Um ficheiro pode conter vários métodos relacionados.

Exemplo:

auth.js

- login()
- logout()
- register()
- resetPassword()

project.js

- getProjects()
- getProject()
- createProject()
- updateProject()
- deleteProject()

## Hooks

- Toda lógica reutilizável deve ficar em hooks.
- Hooks começam sempre por use.

Exemplos:

useAuth()
useProjects()
usePagination()

## Utils

Funções auxiliares.

Exemplos:

formatCurrency()
formatDate()
capitalize()

## Convenções

Componentes → .jsx

Páginas → .jsx

Hooks → .js

Services → .js

Utils → .js

Constantes → .js

## Imports

Usar sempre imports organizados:

1. React
2. Bibliotecas
3. Components
4. Hooks
5. Services
6. Utils
7. CSS

## Estado

- Preferir estado local quando possível.
- Context apenas para estado global.
- Evitar prop drilling.

## API

Nunca chamar fetch() diretamente numa página.

Correto:

Page
 ↓
Hook
 ↓
Service
 ↓
API