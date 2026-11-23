# Act Sistemas — Web Application (`actsis-web`)

Frontend corporativo da **Act Sistemas**, construído com **Next.js 16**, **React 19**, **TypeScript** e **Tailwind CSS v4**.

Para a documentação completa de arquitetura, padrões e roadmap do projeto como um todo, consulte o [README principal da raiz](../README.md).

---

## 🚀 Guia Rápido de Execução

### 1. Instalar dependências
```bash
npm install
```

### 2. Rodar o servidor de desenvolvimento
```bash
npm run dev
```

Acesse [http://localhost:3000](http://localhost:3000) no seu navegador.

### 3. Build de Produção
```bash
npm run build
npm run start
```

### 4. Verificação de Código e Lint
```bash
npm run lint
```

---

## 📁 Estrutura deste Módulo

- `src/app/`: Layouts, fontes, metadados corporativos e páginas do App Router.
- `src/components/`: Componentes atômicos e reutilizáveis (Hero, Sobre, Header, Background Parallax, etc.).
- `src/lib/`: Utilitários (ex: helper `cn` para classes dinâmicas).
- `public/`: Assets estáticos (logos da Act Sistemas, imagens da equipe, favicons).
