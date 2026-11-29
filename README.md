# Tai Marzell — estudo visual

Prévia responsiva do painel privado de Tainara, inspirada nas formas botânicas da referência. Toda a interface, incluindo as folhas, usa rosa e vinho, com creme e dourado nos detalhes. O tema padrão usa `#FF007F`; o alternativo usa `#E30B5D`.

Os números, nomes e relatórios são ilustrativos. Os botões de criação indicam que o fluxo de dados ainda não está implementado; a única preferência guardada no navegador é o tema de cor. Não introduzir dados reais de clientes nesta prévia.

## Assets

- `dist/assets/botanical-corner.svg`: ornamento vetorial leve, espelhado com CSS.
- `dist/assets/card-back.svg`: carta ilustrativa provisória, também usada como favicon temporário. O logo e ícone final serão definidos separadamente.

Sem fontes externas, bibliotecas de interface, imagens raster no fundo ou animações contínuas. A página respeita `prefers-reduced-motion`.

Para pré-visualizar, servir a pasta `dist` por HTTP. Exemplo: `python -m http.server 8765 --directory dist`.
