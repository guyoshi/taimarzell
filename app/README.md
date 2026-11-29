# Tai Marzell — painel privado

Aplicativo pessoal da Tainara para organizar tiragens, clientes, histórico e arquivos. O catálogo e os dados de clientes ficam no armazenamento privado do Site, nunca neste repositório público.

## Desenvolvimento

O projeto usa JavaScript, CSS e um Cloudflare Worker sem dependências npm. `node scripts/build-lite.mjs` gera `dist/server/index.js`. O manifesto em `.openai/hosting.json` declara o bucket R2 e as ferramentas MCP. Abrir `index.html` diretamente no computador não inicia o servidor nem o armazenamento.

## Funcionalidades

- Tiragens editáveis, categorias, etiquetas, preços, duração e entrega.
- Clientes com histórico por pergunta e cartas, leitura da Tai e interpretação da IA separadas.
- Preço individual e cortesia; registros pagos por padrão.
- Biblioteca de arquivos e links com prévia dentro do aplicativo.
- Relatórios simples, exportação JSON, dois temas rosa e imagem comercial em PNG via canvas.
- Ferramentas MCP do Site para consultar e registrar dados pelo ChatGPT.

O acesso depende das permissões privadas da hospedagem. Não coloque dados reais de clientes nem chaves neste repositório.
