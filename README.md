<div align="center">

<img src="assets/img/logo.png" alt="Lumiar Energia Solar" width="280">

### Landing page one page para uma empresa de energia solar em Goiânia

*"Sua conta de luz no tempo certo do sol"*

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/Vanilla_JS-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Sem dependências](https://img.shields.io/badge/depend%C3%AAncias-0-0B3D2E?style=flat-square)
![LGPD](https://img.shields.io/badge/LGPD-banner_de_cookies-F5A623?style=flat-square)

**[🌐 luminarenergiasolar.offstagealen.com](https://luminarenergiasolar.offstagealen.com)**

</div>

> **Projeto de portfólio.** A Lumiar Energia Solar é uma empresa fictícia. Os números, depoimentos e contatos do site são ilustrativos.

<br>

<p align="center">
  <img src=".github/desktop.jpg" alt="Primeira dobra do site no desktop" width="72%">
  &nbsp;
  <img src=".github/mobile.jpg" alt="Primeira dobra do site no celular" width="22%">
</p>

## Sobre o projeto

Site estático de uma página para uma empresa que projeta, instala e homologa sistemas de energia solar. Toda a conversão acontece pelo WhatsApp, sem formulários de contato. Cada botão já abre a conversa com uma mensagem pronta, que indica de qual parte do site o visitante veio.

O site foi pensado para três coisas:

- **Converter:** CTAs de WhatsApp ao longo da página, botão flutuante e um simulador de economia que já envia o resultado na mensagem.
- **Aparecer no Google local:** headings construídos sobre a palavra-chave "energia solar em Goiânia", dados estruturados (LocalBusiness e FAQPage) e nome, endereço e telefone idênticos em todo o site.
- **Carregar rápido:** nenhum framework, nenhuma requisição externa e imagens otimizadas.

<p align="center">
  <img src=".github/servicos.jpg" alt="Seção de serviços com quatro cards" width="90%">
</p>

## Seções

| # | Seção | O que tem |
|---|---|---|
| 1 | **Hero** | Título principal (H1), CTA para o WhatsApp e atalho para o simulador |
| 2 | **Credibilidade** | Nota no Google, avaliações, engenheiro com CREA e garantia |
| 3 | **Simulador** | Calcula economia, tamanho do sistema, investimento e retorno a partir da conta de luz |
| 4 | **Quem somos** | História da empresa, com selo "Desde 2019" sobre a foto |
| 5 | **Serviços** | 4 cards: residencial, empresas, rural e manutenção |
| 6 | **Por que a Lumiar** | 5 diferenciais |
| 7 | **Como funciona** | 5 passos, da simulação ao monitoramento |
| 8 | **Depoimentos** | 3 avaliações e link para o perfil no Google |
| 9 | **Área de atuação** | Bairros atendidos, contato e mapa (carrega só com consentimento) |
| 10 | **FAQ** | 10 perguntas em acordeão nativo (`<details>`) |
| 11 | **Contato** | CTA final com WhatsApp, telefone, endereço e horário |

## Destaques técnicos

**Performance**
- Zero requisições externas: fontes, ícones e imagens ficam todos no próprio domínio.
- O CSS da primeira dobra vem direto no `<head>`; o resto carrega em um arquivo só.
- Imagens em WebP com `srcset`: o celular baixa a versão menor. A foto do hero tem prioridade alta e as demais carregam conforme a rolagem.
- `width` e `height` declarados em todas as imagens, para a página não "pular" enquanto carrega.
- Peso total de cerca de 330KB no celular e 600KB no desktop.

**Acessibilidade**
- Contraste mínimo de 4.5:1, foco visível em todos os elementos interativos e áreas de toque de pelo menos 44px.
- Funciona sem JavaScript: menu, FAQ e navegação são HTML e CSS puros. O JS só aprimora a experiência.
- Navegação completa por teclado, com link "Pular para o conteúdo".

**LGPD**
- Banner de cookies em dois níveis: aceitar, rejeitar ou personalizar por categoria. Todas começam desmarcadas.
- O Google Maps só é carregado depois do consentimento. Antes disso, nenhum recurso do Google é baixado.
- Página de [Política de Privacidade e Cookies](privacidade.html) com o controlador, as finalidades, os direitos do titular (art. 18) e a tabela de cookies.

**Design system**
- Tokens no `:root`: paleta de 5 cores, espaçamento em múltiplos de 8px, escala tipográfica, 2 raios e 2 sombras.
- Fonte [Outfit](https://fonts.google.com/specimen/Outfit) (400, 500 e 600), hospedada localmente.

## Estrutura

```
.
├── index.html            # página única com as 11 seções
├── privacidade.html      # política de privacidade e cookies
├── 404.html              # página de erro
├── assets/
│   ├── css/style.css     # estilos abaixo da primeira dobra
│   ├── js/script.js      # menu, banner de cookies, mapa e simulador
│   ├── fonts/            # Outfit em .woff2
│   └── img/              # logos, favicons, og-image e fotos em WebP
├── robots.txt
├── sitemap.xml
├── llms.txt              # resumo do negócio para assistentes de IA
└── .htaccess             # HTTPS, cache, compressão, segurança e 404
```

## Rodando localmente

Não há build nem dependências. Basta servir a pasta:

```bash
python -m http.server 8080
```

Depois abra **http://localhost:8080**. Os caminhos começam com `/`, então abrir o `index.html` direto pelo explorador de arquivos não funciona; use um servidor.

## Deploy

Pensado para a **Hostinger** (Apache): todo o conteúdo do repositório vai para a `public_html`. O `.htaccess` já cuida de:

- redirecionar para HTTPS e para o domínio sem `www`;
- comprimir e fazer cache de longo prazo das imagens e fontes;
- enviar cabeçalhos de segurança, incluindo uma Content-Security-Policy que só libera o Google Maps;
- mostrar a página 404 personalizada;
- bloquear o acesso a arquivos ocultos e a este README.

## Créditos

- **Fotos:** [Pexels](https://www.pexels.com) (Gustavo Fring, Anna Shvets, Markus Spiske e Quang Nguyen Vinh)
- **Fonte:** Outfit, licença SIL Open Font License
- **Desenvolvimento:** Duplo A Studio
