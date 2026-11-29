# Tai Marzell — painel privado

## Publicação web

A interface estática em `docs/` é publicada no GitHub Pages em
`https://guyoshi.github.io/taimarzell/`. Ela não contém fichas ou arquivos de
clientes. A função privada `tai-marzell` no Supabase do Porto Peace Haven
valida, a cada pedido, a sessão confirmada da única conta autorizada.
Os arquivos ficam no bucket privado `tai-marzell`, isolados dos demais dados
do projeto. A autorização é configurada como segredo `TAI_ALLOWED_EMAIL` no
Supabase, sem constar deste repositório.

Para atualizar a interface, execute `node scripts/build-pages.mjs` e publique
o conteúdo de `dist/pages/` em `docs/`. Para atualizar a função, execute
`node scripts/build-supabase.mjs` e publique `dist/supabase-edge.js` como
`index.ts` na função de mesmo nome. O endereço do Pages só mostra a tela
de entrada até que a Tai confirme o e-mail e faça login.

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

## Gestão pelo ChatGPT

O catálogo de modelos (sem dados de clientes) está em `docs/catalogo-tiragens.json` e `dist/catalogo-tiragens.json`. Mantenha os dois ficheiros iguais. A versão 2 contém 88 modelos; a importação autenticada no painel acrescenta nomes ausentes e preserva os registos existentes. Use a versão do catálogo para novas expansões; não remova entradas do JSON esperando apagar registos privados. A importação manual pode repor modelos removidos. Alterações ou exclusões de tiragens já importadas, clientes e sessões exigem as operações autenticadas do backend; não grave dados pessoais, comandos com dados pessoais ou tokens neste repositório público. A integração GitHub não autentica automaticamente no Supabase. Fotos são carregadas/trocadas/removidas pelo painel, em armazenamento privado; remover a associação não apaga o arquivo da biblioteca.

Ao trabalhar pelo GPT, use a integração GitHub para alterações de código/modelos e a integração autorizada do backend para operações privadas. Não use credenciais públicas para contornar a autorização.
