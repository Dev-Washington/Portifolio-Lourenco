# Washington Lourenço · Portfólio

Portfólio profissional de Washington Lourenço, CEO & Founder da Vem Comigo e da LRX TECNOLOGY e Diretor de Tecnologia no Grupo Roque.

**Site:** https://portifolio-lourenco.vercel.app/

## Desenvolvimento

Site estático em HTML, CSS e JavaScript, sem dependências de execução ou etapa de build.

```sh
npm run dev
npm run check
```

Requer Node.js 20 ou superior. A prévia abre em `http://127.0.0.1:4173`.

## Conteúdo

- `index.html`: apresentação, experiências, projetos em destaque, formação e contato.
- `style.css`: identidade visual, layouts responsivos, foco acessível e redução de movimento.
- `cosmos.css` e `js/cosmos.js`: tema espacial, estrelas em canvas, órbitas e efeitos com controle de pausa e respeito à preferência de movimento reduzido.
- `js/content.js`: traduções em português, inglês e espanhol e resumos públicos dos projetos.
- `js/app.js`: busca, filtros, detalhes dos projetos, idiomas e navegação móvel.
- `img/washington-lourenco.jpeg`: fotografia aprovada para o portfólio.
- `img/projects/` e `ASSETS.md`: logos, telas originais dos projetos e registro de sua origem.

Formações têm seção própria e acesso pelo menu. A graduação permanece em andamento e a Uniserv está identificada como projeto em desenvolvimento.

Os sistemas corporativos são apresentados por resumos; códigos e dados operacionais não estão neste repositório. Os estágios dos projetos devem ser atualizados com base nas entregas reais. Números do Catálogo LSK representam o inventário documentado, não métricas de produtividade.

## Publicação

A branch `main` mantém a integração existente com a Vercel. Antes de publicar, execute as verificações e confira navegação, busca, idiomas e detalhes dos projetos em telas de celular e desktop.

## Estatísticas de acesso

O código integra o Vercel Web Analytics pelo arquivo `js/analytics.js`. A coleta só é iniciada no domínio de produção; desenvolvimento local e URLs de prévia não enviam visitas. **Web Analytics foi habilitado em 10/12/2026 no plano Hobby**, com 50.000 eventos por mês e 30 dias de histórico disponíveis no momento da ativação. Uma nova publicação após a ativação disponibiliza as rotas de coleta. Se o recurso for desativado futuramente, habilite-o novamente no painel e publique o projeto outra vez.

**Painel privado:** https://vercel.com/dev-washingtons-projects/portifolio-lourenco/analytics

Selecione o período desejado e o ambiente **Production**. O painel mostra visitantes, visualizações de página e origens (**Referrers**). São medidas diferentes: uma pessoa pode abrir o site várias vezes. A contagem começa quando a integração estiver ativa; acessos anteriores não são recuperados por este código.

### Acessos do LinkedIn

Use este endereço exclusivamente nas divulgações do LinkedIn:

**https://portifolio-lourenco.vercel.app/linkedin**

Essa rota exibe o mesmo portfólio, sem redirecionar para a página inicial. Em **Pages**, filtre `/linkedin` para acompanhar os acessos ao link de divulgação, inclusive quando o navegador não enviar a origem. Se alguém copiar esse link para outro canal, esses acessos também aparecerão nessa página; portanto, ela mede o uso do link, não comprova a rede social de cada visita.

Para os links antigos da página inicial, consulte **Referrers** e as origens `linkedin.com` ou `lnkd.in`, quando informadas pelo navegador. Visitas sem essa informação aparecem sem origem identificada. Não some automaticamente os dois filtros: uma visita pode estar presente em ambos.

A integração usa as métricas de páginas e origens, sem depender de eventos personalizados ou do relatório pago de UTMs. As condições e limites são os do plano da conta na Vercel. Nenhuma credencial de acesso ao painel é incluída no site.

Referências: [configuração](https://vercel.com/docs/analytics/quickstart), [painel e filtros](https://vercel.com/docs/analytics/using-web-analytics), [planos](https://vercel.com/docs/analytics/limits-and-pricing).
