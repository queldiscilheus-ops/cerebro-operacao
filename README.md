# 🧠 Cérebro de Operação

Painel central estilo interface de IA para organizar links, documentação de restauração e checklists de backup dos projetos da pasta `BRAIN`.

## 🔒 Segurança
- O acesso ao painel é protegido por uma tela de bloqueio usando **SHA-256** (`crypto.subtle.digest`) com sessão armazenada apenas em `sessionStorage`.
- **Nenhuma senha em texto puro, token de API ou chave privada** é armazenada neste repositório.
- **Senha inicial configurada:** `Cerebro@2026`

### Como trocar a senha depois
1. Gere o hash SHA-256 da nova senha usando o Console do navegador (F12):
   ```js
   const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode("SUA_NOVA_SENHA"));
   console.log(Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, "0")).join(""));
   ```
   Ou no PowerShell:
   ```powershell
   $b = [Text.Encoding]::UTF8.GetBytes("SUA_NOVA_SENHA")
   ([Security.Cryptography.SHA256]::Create().ComputeHash($b) | ForEach-Object { $_.ToString("x2") }) -join ""
   ```
2. Substitua o valor da constante `AUTH_HASH` no topo de `script.js`.

## 🚀 Publicação no GitHub Pages
```bash
cd cerebro-operacao
git init
git add .
git commit -m "chore: inicializa cerebro-operacao"
git branch -M main
git remote add origin https://github.com/SEU-USUARIO/cerebro-operacao.git
git push -u origin main
```
Depois, no GitHub: **Settings → Pages → Deploy from a branch → `main` / `(root)`**.
