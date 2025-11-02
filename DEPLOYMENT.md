# Guia de Deploy - PROTEVE

Este documento contém instruções detalhadas para publicar o site PROTEVE em diferentes plataformas.

---

## 1. Deploy na Manus (Recomendado)

A Manus oferece hospedagem gerenciada com deploy automático.

### Passo 1: Acessar o Painel de Controle

1. Acesse a interface de gerenciamento do projeto Manus
2. Localize o projeto "proteve-site"
3. Clique no botão **"Publish"** no canto superior direito

### Passo 2: Configurar Domínio

1. Vá para **Settings → Domains**
2. Clique em "Add Custom Domain"
3. Digite: `proteve.com.br`
4. Siga as instruções para configurar os registros DNS

### Passo 3: Verificar Deploy

1. Após alguns minutos, o site estará online
2. Acesse https://proteve.com.br para verificar
3. Verifique o certificado SSL (deve estar ativo automaticamente)

### Vantagens da Manus

- Deploy automático com cada push
- SSL/HTTPS gratuito
- CDN global incluído
- Suporte técnico
- Monitoramento de uptime
- Analytics integrado

---

## 2. Deploy no Vercel

Vercel é ideal para projetos Vite com deploy contínuo via GitHub.

### Pré-requisito: Criar Repositório no GitHub

```bash
# No diretório do projeto
git init
git add .
git commit -m "Initial commit: PROTEVE website"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/proteve-site.git
git push -u origin main
```

### Passo 1: Conectar Vercel ao GitHub

1. Acesse [vercel.com](https://vercel.com)
2. Clique em "New Project"
3. Selecione "Import Git Repository"
4. Busque por "proteve-site"
5. Clique em "Import"

### Passo 2: Configurar Projeto

1. **Project Name**: `proteve-site`
2. **Framework**: Vite (será detectado automaticamente)
3. **Root Directory**: `./` (padrão)
4. **Build Command**: `pnpm build` (padrão)
5. **Output Directory**: `dist` (padrão)

### Passo 3: Variáveis de Ambiente (Opcional)

Se necessário adicionar no futuro:

1. Vá para **Settings → Environment Variables**
2. Adicione as variáveis necessárias

### Passo 4: Configurar Domínio

1. Após o deploy inicial, vá para **Settings → Domains**
2. Clique em "Add Domain"
3. Digite: `proteve.com.br`
4. Escolha entre:
   - **Nameservers** (recomendado): Configure em registro.br
   - **CNAME**: Aponte para `cname.vercel.com`

### Passo 5: Configurar DNS em Registro.br

1. Acesse [registro.br](https://registro.br)
2. Faça login com suas credenciais
3. Vá para **Meus Domínios → proteve.com.br**
4. Clique em **Editar Domínio**

#### Opção A: Usar Nameservers Vercel

```
ns1.vercel.com
ns2.vercel.com
```

#### Opção B: Usar CNAME (se já tem nameservers)

```
www.proteve.com.br CNAME cname.vercel.com
```

### Passo 6: Verificar Deploy

1. Aguarde 5-10 minutos para propagação DNS
2. Acesse https://proteve.com.br
3. Verifique se o site carrega corretamente

### Deploy Contínuo

Após configurar, cada push para `main` no GitHub acionará um novo deploy automaticamente:

```bash
# Fazer mudanças locais
git add .
git commit -m "Update: descrição das mudanças"
git push origin main

# Vercel detectará e fará deploy automaticamente
```

---

## 3. Deploy no GitHub Pages

Alternativa gratuita usando GitHub Pages (sem domínio customizado).

### Passo 1: Criar Repositório

```bash
git init
git add .
git commit -m "Initial commit: PROTEVE website"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/proteve-site.git
git push -u origin main
```

### Passo 2: Configurar GitHub Pages

1. Acesse o repositório no GitHub
2. Vá para **Settings → Pages**
3. Em "Source", selecione "GitHub Actions"
4. Clique em "Configure" para Vite

### Passo 3: Criar Workflow

Crie o arquivo `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: pnpm/action-setup@v2
        with:
          version: 8
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'pnpm'
      - run: pnpm install
      - run: pnpm build
      - uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

### Passo 4: Acessar Site

O site estará disponível em:
```
https://seu-usuario.github.io/proteve-site
```

### Passo 5: Configurar Domínio Customizado (Opcional)

1. Vá para **Settings → Pages**
2. Em "Custom domain", digite: `proteve.com.br`
3. Configure os registros DNS em registro.br

---

## 4. Configuração de DNS em Registro.br

### Acesso ao Painel

1. Acesse [registro.br](https://registro.br)
2. Faça login com suas credenciais
3. Vá para **Meus Domínios**
4. Clique em **proteve.com.br**
5. Clique em **Editar Domínio**

### Opção 1: Nameservers (Recomendado para Vercel)

```
Nameserver 1: ns1.vercel.com
Nameserver 2: ns2.vercel.com
```

### Opção 2: Registros A/CNAME (Manus ou outro)

```
Tipo: A
Nome: @
Valor: [IP fornecido pela plataforma]

Tipo: CNAME
Nome: www
Valor: [CNAME fornecido pela plataforma]
```

### Propagação DNS

- Pode levar de 5 minutos a 48 horas
- Verifique em: [whatsmydns.net](https://whatsmydns.net)
- Digite: `proteve.com.br`

---

## 5. Checklist de Deploy

### Antes de Publicar

- [ ] Verificar se o site funciona localmente (`pnpm dev`)
- [ ] Testar build local (`pnpm build && pnpm preview`)
- [ ] Revisar todas as seções e links
- [ ] Testar links de WhatsApp e Email
- [ ] Testar em mobile (responsividade)
- [ ] Verificar performance (Lighthouse)
- [ ] Revisar SEO (meta tags, título, descrição)

### Deploy

- [ ] Fazer commit final com mensagem clara
- [ ] Fazer push para o repositório
- [ ] Iniciar deploy na plataforma escolhida
- [ ] Aguardar conclusão do build

### Após Deploy

- [ ] Acessar o site em produção
- [ ] Verificar se todas as páginas carregam
- [ ] Testar todos os botões e links
- [ ] Verificar certificado SSL (cadeado verde)
- [ ] Testar em diferentes navegadores
- [ ] Verificar performance em produção
- [ ] Monitorar logs de erro

---

## 6. Troubleshooting

### Erro: "Domain not found"

**Solução**: Aguarde propagação DNS (pode levar até 48 horas)

```bash
# Verificar propagação
nslookup proteve.com.br
```

### Erro: "Build failed"

**Solução**: Verifique logs do build

```bash
# Testar build localmente
pnpm build

# Verificar erros TypeScript
pnpm tsc --noEmit
```

### Site mostra versão antiga

**Solução**: Limpar cache do navegador

```
Ctrl+Shift+Delete (Windows/Linux)
Cmd+Shift+Delete (Mac)
```

### SSL Certificate Error

**Solução**: Aguarde certificado ser emitido (geralmente automático)

- Manus: Automático em minutos
- Vercel: Automático em minutos
- GitHub Pages: Automático em horas

---

## 7. Monitoramento e Manutenção

### Verificar Status

- **Manus**: Dashboard → Status
- **Vercel**: Deployments → Status
- **GitHub Pages**: Actions → Workflow runs

### Logs

- **Manus**: Dashboard → Logs
- **Vercel**: Deployments → Logs
- **GitHub Pages**: Actions → Workflow logs

### Analytics

- **Manus**: Dashboard → Analytics
- **Vercel**: Analytics (plano pago)
- **GitHub Pages**: Não incluído

---

## 8. Próximos Passos

Após deploy bem-sucedido:

1. **Compartilhar URL**: Divulgue `https://proteve.com.br`
2. **SEO**: Submeta sitemap aos buscadores
3. **Monitoramento**: Configure alertas de uptime
4. **Backup**: Mantenha repositório GitHub atualizado
5. **Atualizações**: Planeje melhorias futuras

---

## Suporte

Para dúvidas sobre deployment:

- **Manus Support**: https://help.manus.im
- **Vercel Docs**: https://vercel.com/docs
- **GitHub Pages Docs**: https://pages.github.com
- **Registro.br**: https://registro.br/suporte

---

**Última atualização**: Novembro de 2025

**Desenvolvido por**: Manus AI
