# 🍰 Doce Nobre - Website Multilíngue

Site moderno e responsivo para confeitaria artesanal especializada em bolos, com suporte para 3 idiomas.

## 🌟 Sobre o Projeto

**Doce Nobre** é uma confeitaria artesanal dedicada a criar momentos especiais através de bolos feitos com ingredientes selecionados e muito carinho. Este site apresenta nosso catálogo de produtos com uma experiência multilíngue completa.

## 🌍 Idiomas Disponíveis

- 🇧🇷 **Português Brasileiro** (Padrão)
- 🇪🇸 **Español**  
- 🇺🇸 **English (US)**

O site detecta automaticamente o idioma do navegador e salva a preferência do usuário.

## 📋 Características

### ✨ Design & UX
- Interface moderna e atrativa
- Design totalmente responsivo
- Animações suaves e profissionais
- Paleta de cores personalizada
- Efeitos visuais interativos
- **Sistema de troca de idiomas em tempo real**

### 🎨 Estilização CSS
- Gradientes modernos
- Animações CSS3 avançadas
- Transições suaves
- Sistema de grid responsivo
- Componentes reutilizáveis
- Scrollbar customizada
- Efeitos hover sofisticados
- **Botões de idioma animados**

### ⚡ Funcionalidades JavaScript
- **Sistema multilíngue completo**
- **Detecção automática de idioma**
- **Persistência de preferência (LocalStorage)**
- Scroll suave para seções
- Header fixo com efeito de scroll
- Modal de visualização de imagens
- Botão "voltar ao topo"
- Sistema de notificações
- Botões de favoritos nos produtos
- Lazy loading de imagens
- Efeitos parallax nos cards
- Intersection Observer para animações

### 🍰 Foco em Bolos
- Conteúdo 100% dedicado a bolos artesanais
- Categorias: Recheados, Especiais, Clássicos
- Variedade de sabores
- Apresentação profissional dos produtos

### 📱 Responsividade
- Mobile First
- Navegação simplificada (removido menu hambúrguer)
- Breakpoints otimizados
- Imagens responsivas
- Grid flexível
- Seletor de idiomas adaptativo

## 📁 Estrutura do Projeto

```
projeto-bolos-paula/
├── index.html          # Página principal com atributos i18n
├── styles.css          # Estilos adicionais e utilitários
├── script.js           # JavaScript avançado
├── translations.js     # 🆕 Sistema de traduções multilíngue
├── images/             # Pasta de imagens
│   ├── logo principal.jpeg
│   ├── logo com bege.jpeg
│   ├── logo teste.jpeg
│   ├── logo.jpeg
│   └── cartão de visita.jpeg
└── README.md           # Documentação
```

## 🎯 Seções do Site

1. **Header** - Menu de navegação fixo com logo e seletor de idiomas
2. **Hero** - Seção de apresentação principal com foco em bolos
3. **Produtos** - Grade de bolos com preços e categorias
4. **Quem Somos** - Informações sobre a confeitaria
5. **Contato** - Formas de contato
6. **Footer** - Rodapé com informações

## 🚀 Tecnologias Utilizadas

- HTML5 (com atributos `data-i18n`)
- CSS3 (Flexbox, Grid, Animations)
- JavaScript (ES6+)
- **Sistema de Internacionalização (i18n)**
- SVG para decorações
- Intersection Observer API
- LocalStorage para preferências

## 🌐 Como Funciona o Sistema de Idiomas

### Estrutura de Traduções

```javascript
translations = {
    'pt-BR': { 'hero.title': 'Bolos Deliciosos', ... },
    'es': { 'hero.title': 'Pasteles Deliciosos', ... },
    'en-US': { 'hero.title': 'Delicious Cakes', ... }
}
```

### Uso no HTML

```html
<h1 data-i18n="hero.title">Bolos Deliciosos</h1>
<span data-i18n="currency">R$</span>
```

### Troca de Idioma

Clique nos botões de bandeira no header:
- 🇧🇷 Português
- 🇪🇸 Español
- 🇺🇸 English

O idioma é salvo automaticamente e aplicado em todas as visitas futuras.

## 💡 Funcionalidades Futuras

- [ ] Integração com WhatsApp Business
- [ ] Formulário de pedidos multilíngue
- [ ] Galeria de fotos expandida
- [ ] Sistema de carrinho de compras
- [ ] Più idiomas (Francês, Italiano)
- [ ] Blog/Receitas traduzidas
- [ ] Sistema de avaliações
- [ ] PWA (Progressive Web App)

## 📞 Contato

**Telefone:** (11) 4251 9369  
**Localização:** São Paulo - SP  
**Horário:** Segunda a Sábado, 9h às 18h

## 🎨 Paleta de Cores

- **Azul Principal:** #5BC0DE
- **Azul Claro:** #D4EEF7
- **Marrom Principal:** #6B4423
- **Rosa Accent:** #F5A9B8
- **Bege:** #F5D5C8

## 📝 Notas de Desenvolvimento

### Sistema de Traduções
- Classe `LanguageManager` gerencia todo o sistema
- Detecção automática de idioma do navegador
- Fallback para português se idioma não suportado
- Event listener customizado `languageChanged`
- Suporte para tradução de texto, placeholders e atributos

### Animações CSS
- `fadeInUp` - Entrada de elementos
- `float` - Flutuação suave (logo)
- `pulse` - Pulsação (botões CTA)
- `slideInRight` - Notificações

### JavaScript Features
- Gerenciamento de estado da aplicação
- Event listeners otimizados
- Debounce e throttle para performance
- Modularização de funções
- Código limpo e comentado

## 🔧 Como Usar

1. Clone ou baixe os arquivos
2. Certifique-se de que as imagens estão na pasta `images/`
3. Abra o `index.html` em um navegador moderno
4. Use os botões de bandeira para trocar o idioma
5. Aproveite o site multilíngue!

## 📱 Compatibilidade

- ✅ Chrome (últimas 2 versões)
- ✅ Firefox (últimas 2 versões)
- ✅ Safari (últimas 2 versões)
- ✅ Edge (últimas 2 versões)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🚀 Deploy

### GitHub Pages

1. **Configurar Repositório:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit - Doce Nobre Website"
   git branch -M main
   git remote add origin https://github.com/seu-usuario/doce-nobre.git
   git push -u origin main
   ```

2. **Ativar GitHub Pages:**
   - Vá em `Settings` > `Pages`
   - Em `Source`, selecione `main` branch
   - Clique em `Save`
   - Seu site estará disponível em: `https://seu-usuario.github.io/doce-nobre/`

### Netlify (Alternativa)

1. Arraste a pasta do projeto para [netlify.com/drop](https://app.netlify.com/drop)
2. Ou conecte seu repositório GitHub para deploy automático

## 🌟 Destaques da Atualização

### ✅ Removido
- Menu hambúrguer (navegação simplificada)
- Referências a produtos não relacionados a bolos
- Carrossel de destaques (design mais limpo)

### ✅ Adicionado
- Sistema completo de 3 idiomas
- Botões de seleção de idioma com bandeiras
- Detecção automática de idioma
- Persistência de preferência
- Traduções completas de todo o conteúdo
- Foco 100% em bolos artesanais
- Arquivo .gitignore configurado

### ✅ Melhorado
- Responsividade sem menu móvel
- Performance geral
- Experiência do usuário
- Acessibilidade internacional
- Imagens dos produtos otimizadas

## 📞 Contato

- 📱 **Telefone:** +1 (530) 806-8154
- 📍 **Localização:** El Sobrante, California
- 📷 **Instagram:** [@docenobre](https://instagram.com/docenobre)

## 👨‍💻 Créditos

Desenvolvido com ❤️ e muito açúcar!  
**Doce Nobre** - Criando momentos especiais desde 2026 🍰

---

**© 2026 Doce Nobre. Todos os direitos reservados.**

**© 2026 Bolos Paula - Todos os direitos reservados**  
**© 2026 Bolos Paula - Todos los derechos reservados**  
**© 2026 Bolos Paula - All rights reserved**
