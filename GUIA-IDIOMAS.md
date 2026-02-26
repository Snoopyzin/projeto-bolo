# 🌍 Guia Rápido - Sistema de Idiomas

## Como Funciona

### 🎯 Troca de Idioma

No canto superior direito do site, você verá **3 botões com bandeiras**:

- 🇧🇷 **Português Brasileiro**
- 🇪🇸 **Español**  
- 🇺🇸 **English (United States)**

**Basta clicar** em qualquer bandeira para mudar o idioma instantaneamente!

---

## 📝 Exemplos de Tradução

### Título Principal

| 🇧🇷 Português | 🇪🇸 Español | 🇺🇸 English |
|--------------|------------|------------|
| Bolos Deliciosos | Pasteles Deliciosos | Delicious Cakes |

### Produtos

| 🇧🇷 Português | 🇪🇸 Español | 🇺🇸 English |
|--------------|------------|------------|
| Pão de Mel | Pan de Miel | Honey Cake |
| Bolo de Coco | Pastel de Coco | Coconut Cake |
| Bolo de Morango | Pastel de Fresa | Strawberry Cake |

### Categorias

| 🇧🇷 Português | 🇪🇸 Español | 🇺🇸 English |
|--------------|------------|------------|
| RECHEADOS | RELLENOS | FILLED |
| ESPECIAIS | ESPECIALES | SPECIAL |

### Moeda

| 🇧🇷 Português | 🇪🇸 Español | 🇺🇸 English |
|--------------|------------|------------|
| R$ 65,00 | R$ 65,00 | $65.00 |

---

## ⚙️ Recursos Técnicos

### ✅ Detecção Automática
- O site detecta automaticamente o idioma do seu navegador
- Na primeira visita, o idioma é configurado baseado nas preferências do navegador

### ✅ Preferência Salva
- Sua escolha de idioma é salva localmente
- Nas próximas visitas, o site abrirá no idioma que você escolheu
- Funciona mesmo fechando e abrindo o navegador

### ✅ Atualização Instantânea
- Toda a página é traduzida em tempo real
- Não há reload da página
- Transição suave entre idiomas

---

## 🎨 Indicadores Visuais

### Botão Ativo
O botão do idioma atual terá:
- ✨ Borda branca brilhante
- 🌟 Fundo mais claro
- 💫 Efeito de destaque (glow)

### Exemplo Visual

```
Idioma Inativo:  [🇧🇷]  (fundo transparente)
Idioma Ativo:    [🇧🇷]  (fundo branco, borda destacada)
```

---

## 📱 Mobile

No celular, os botões de idioma ficam:
- **Centralizados** no topo
- **Fáceis de clicar** (40x40px cada)
- **Bem espaçados** para evitar cliques errados

---

## 🔧 Para Desenvolvedores

### Adicionar Nova Tradução

1. Abra `translations.js`
2. Adicione a chave no objeto de cada idioma:

```javascript
'pt-BR': {
    'nova.chave': 'Texto em Português'
},
'es': {
    'nova.chave': 'Texto en Español'  
},
'en-US': {
    'nova.chave': 'Text in English'
}
```

3. No HTML, adicione o atributo:

```html
<elemento data-i18n="nova.chave">Texto em Português</elemento>
```

### Adicionar Novo Idioma

1. Em `translations.js`, adicione um novo objeto:

```javascript
'fr': {  // Francês
    'hero.title': 'Gâteaux Délicieux',
    // ... outras traduções
}
```

2. No HTML, adicione o botão:

```html
<button class="lang-btn" data-lang="fr" 
        onclick="languageManager.setLanguage('fr')" 
        title="Français">🇫🇷</button>
```

---

## ❓ Perguntas Frequentes

**Q: O idioma muda automaticamente?**  
A: Sim, na primeira visita o site detecta o idioma do navegador. Depois disso, usa sua preferência salva.

**Q: Posso mudar quantas vezes quiser?**  
A: Sim! Sem limites. Cada clique aplica a mudança instantaneamente.

**Q: Funciona offline?**  
A: Sim! As traduções estão embutidas no código, não dependem de internet.

**Q: Todos os preços mudam?**  
A: Os **símbolos de moeda** mudam (R$ ↔ $), mas os **valores** permanecem os mesmos.

---

## 🎯 Testes

Para testar o sistema:

1. ✅ Clique em cada bandeira
2. ✅ Verifique se todo o texto muda
3. ✅ Recarregue a página (F5)
4. ✅ Confirme que o idioma permanece
5. ✅ Feche e abra o navegador
6. ✅ Verifique persistência

---

## 🌟 Benefícios

- 🌎 **Alcance Global** - Atender clientes internacionais
- 🎯 **Melhor UX** - Usuários lêem em seu idioma nativo
- 📈 **SEO Friendly** - Melhor rankeamento em buscas
- 💼 **Profissional** - Imagem moderna e inclusiva
- 🚀 **Escalável** - Fácil adicionar novos idiomas

---

**Desenvolvido com 💙 para Bolos Paula**
