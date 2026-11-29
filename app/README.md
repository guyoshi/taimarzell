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

## Teste funcional no computador e celular

Instale Node.js 20 ou superior e execute `node scripts/build-lite.mjs` e depois `node local-server.mjs --lan` nesta pasta. O terminal mostra uma senha temporária. Abra `http://IP-DO-COMPUTADOR:8000` no celular na mesma rede e entre com usuário `tai` e essa senha. Os dados ficam em `.local-data/` no computador e permanecem após encerrar o servidor. Este modo local usa HTTP na rede doméstica; use dados fictícios nos testes. O acesso pelo ChatGPT e a instalação como aplicativo exigem a publicação privada por HTTPS.
