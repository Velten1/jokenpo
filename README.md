# 🪨📄✂️ Jokenpô (Pedra, Papel, Tesoura)

Um jogo simples de Pedra, Papel, Tesoura implementado em JavaScript que roda no terminal.

## 📋 Descrição

Este é um jogo clássico de Jokenpô onde você pode jogar contra o computador. O jogo permite que você escolha entre Pedra, Papel ou Tesoura, e o computador fará uma escolha aleatória. As regras são as tradicionais:

- 🪨 **Pedra** vence ✂️ **Tesoura**
- 📄 **Papel** vence 🪨 **Pedra**  
- ✂️ **Tesoura** vence 📄 **Papel**

## 🚀 Como Executar

### Pré-requisitos
- Node.js instalado no seu sistema

### Executando o jogo
```bash
node jokenpo.js
```

## 🎮 Como Jogar

1. Execute o comando acima
2. Quando solicitado, digite sua escolha: `Pedra`, `Papel` ou `Tesoura`
3. O computador fará sua escolha aleatória
4. Veja o resultado da rodada
5. Escolha se quer jogar novamente digitando `s` (sim) ou `n` (não)

## ✨ Funcionalidades

- ✅ Validação de entrada (aceita variações de maiúsculas/minúsculas)
- ✅ Interface amigável com emojis
- ✅ Sistema de pontuação visual
- ✅ Opção de jogar múltiplas rodadas
- ✅ Tratamento de erros para entradas inválidas
- ✅ Lógica matemática elegante para determinar o vencedor

## 🔧 Estrutura do Código

### Componentes Principais

- **`options`**: Array com as três opções do jogo
- **`readline`**: Interface para capturar entrada do usuário
- **`play()`**: Função principal que gerencia o fluxo do jogo
- **Lógica de vitória**: Usa aritmética modular para determinar o resultado

### Algoritmo de Vitória

O código usa uma abordagem matemática inteligente para determinar o vencedor:

```javascript
const diff = (userIndex - computerIndex + options.length) % options.length;
```

- `diff === 0`: Empate
- `diff === 1`: Usuário vence
- `diff === 2`: Computador vence

## 🎯 Exemplo de Uso

```
Escolha: Pedra, Papel ou Tesoura? papel
👉 Você escolheu: Papel
🤖 Computador escolheu: Pedra
🎉 Você venceu!
Jogar novamente? (s/n): s

Escolha: Pedra, Papel ou Tesoura? tesoura
👉 Você escolheu: Tesoura
🤖 Computador escolheu: Tesoura
😐 Empate!
Jogar novamente? (s/n): n
👋 Até a próxima!
```

## 🛠️ Tecnologias Utilizadas

- **Node.js**: Runtime JavaScript
- **readline**: Módulo nativo para interface de linha de comando

## 📝 Notas de Desenvolvimento

- O código é case-insensitive para melhor experiência do usuário
- Implementa validação robusta de entrada
- Usa emojis para tornar a interface mais visual e divertida
- Código limpo e bem comentado para fácil manutenção

## 🤝 Contribuições

Sinta-se à vontade para sugerir melhorias ou reportar bugs!

---

**Divirta-se jogando! 🎮**
