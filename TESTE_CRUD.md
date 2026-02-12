# 🧪 Guia de Teste - CRUD de EPIs Unificado

## ✅ Alterações Realizadas

### 1. **Sincronização Corrigida** 
- Removido `carregarDoNoBanco()` repetido em `carregarTudo()`
- Sincronização única na inicialização do admin
- Dados subsequentes carregam da memória (JavaScript)

### 2. **Logs Adicionados para Debug**
Agora você pode abrir o Console (F12) e ver:
```
✅ EPIs salvos no localStorage: 15 EPIs
📡 Mensagem enviada via BroadcastChannel
📡 Evento 'epis-alterado' disparado
```

### 3. **Tratamento de Erros Melhorado**
- Try-catch em todas as funções CRUD
- Validações mais robustas
- Mensagens de erro específicas

---

## 🧪 Como Testar

### Teste 1: Criar um Novo EPI via Admin
1. Abra `admin.html` e faça login (admin / 1234)
2. Clique em **"Adicionar Novo EPI"**
3. Preencha os campos:
   - Nome: "Teste EPI"
   - Descrição: "EPI de teste"
   - Categoria: escolher qualquer uma
   - Risco: "Teste"
   - Norma: NR6
   - Preço: 99.99
   - Estoque: 10
   - URL da imagem: qualquer URL válida

4. Clique em **"Salvar EPI"**
5. **Abra o Console (F12)** e procure por:
   ```
   ✅ EPI criado na memória: {id: 15, nome: "Teste EPI", ...}
   ✅ EPIs salvos no localStorage: 15 EPIs
   ```

### Teste 2: Verificar Sincronização em Tempo Real
1. Abra duas abas do navegador
2. Na primeira aba: abra `admin.html`
3. Na segunda aba: abra `index.html` (página principal)
4. Crie um novo EPI no admin
5. **Verifique se aparece imediatamente na página principal**

### Teste 3: Usar Funções de Teste via Console
1. Abra o Console (F12) no admin.html
2. Execute: 
```javascript
testarCriacao()
```
3. Você verá output como:
```
🧪 TESTE DE CRIAÇÃO DE EPI
EPIs antes: 14
✅ EPI criado: {id: 15, nome: "Teste EPI", ...}
EPIs agora: 15
localStorage: [{"id":1,...},{"id":2,...},...,{"id":15,...}]
```

### Teste 4: Verificar Sincronização
Execute no Console:
```javascript
verificarSincronizacao()
```

Resultado esperado:
```
🔍 VERIFICAÇÃO DE SINCRONIZAÇÃO
EPIs em memória: 15
EPIs no localStorage: 15
Estão sincronizados: true ✅
```

### Teste 5: Deletar um EPI
1. Na tabela do admin, clique **"Deletar"** em um EPI
2. Confirme a exclusão
3. **Verifique no console:**
```
✅ EPI deletado: {id: ..., nome: "...", ...}
Total de EPIs agora: 14
✅ EPIs salvos no localStorage: 14 EPIs
```

4. **Verifique na página principal** - o cartão do EPI deletado deve desaparecer

---

## 🔧 Casos de Teste Específicos

### ✅ Esperado Funcionar:
- [x] Criar novo EPI → aparece na tabela admin
- [x] Criar novo EPI → aparece imediatamente na página principal
- [x] Editar um EPI → mudanças sincronizam
- [x] Deletar um EPI → desaparece de ambas as páginas
- [x] Fechar admin e reabrir → dados persistem
- [x] Abrir em duas abas → mudanças sincronizam automaticamente

### ⚠️ Se Não Funcionar:
1. **Abra o Console (F12)** procure por erros vermelhos
2. Execute: `verificarSincronizacao()`
3. Verifique se hay dados no localStorage:
   ```javascript
   localStorage.getItem("epis")
   ```
4. Procure por mensagens de erro como:
   - ❌ Erro ao criar EPI
   - ❌ Erro ao salvar EPIs no localStorage

---

## 📊 Informações de Debugging

### Verificar Dados em Tempo Real
```javascript
// Ver todos os EPIs em memória
console.table(epis)

// Ver EPIs no localStorage
console.table(JSON.parse(localStorage.getItem("epis")))

// Comparar
epis.length === JSON.parse(localStorage.getItem("epis") || "[]").length
```

### Limpar localStorage (Se Necessário)
```javascript
localStorage.clear()
location.reload()
```

### Monitorar Eventos
```javascript
window.addEventListener("epis-alterado", () => {
    console.log("🔔 EPIs foram alterados!");
});
```

---

## 📱 Teste em Opera GX (Conforme Solicitado)
1. Abra o admin em Opera GX
2. Crie um novo EPI
3. Verifique se:
   - ✅ A mensagem de sucesso aparece
   - ✅ O EPI aparece na tabela
   - ✅ O localStorage foi atualizado
   - ✅ Abrir em nova aba mostra o novo EPI

---

## ✅ Checklist Final

- [ ] Criar EPI funciona
- [ ] Sincronização entre admin e página principal funciona
- [ ] Deletar EPI funciona  
- [ ] Editar EPI funciona
- [ ] localStorage está sendo atualizado
- [ ] Console mostra logs corretos (✅ messages)
- [ ] Funciona mesmo em Opera GX
- [ ] Funciona em duas abas simultâneas

**Se todos os testes passarem: ✅ CRUD Unificado Funcionando Perfeitamente!**
