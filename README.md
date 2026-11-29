# Tai Marzell - estudo visual

Pr�via responsiva do painel privado de Tainara, inspirada na refer�ncia bot�nica verde e dourada. O seletor em **Configura��es** compara `#FF007F` e `#E30B5D` como cores de destaque.

Os n�meros, nomes e relat�rios s�o ilustrativos. Os bot�es de cria��o indicam que o fluxo de dados ainda n�o est� implementado; a �nica prefer�ncia guardada no navegador � o tema de cor. N�o introduzir dados reais de clientes nesta pr�via.

## Assets

- `dist/assets/botanical-corner.svg`: ornamento vetorial leve, espelhado com CSS.
- `dist/assets/card-back.svg`: carta ilustrativa provis�ria, tamb�m usada como favicon tempor�rio. O logo e �cone final ser�o definidos separadamente.

Sem fontes externas, bibliotecas de interface, imagens raster no fundo ou anima��es cont�nuas. A p�gina respeita `prefers-reduced-motion`.

Para pr�-visualizar, servir a pasta `dist` por HTTP. Exemplo: `python -m http.server 8765 --directory dist`.

