# Vertex Engenharia & Vertex Academy

Portal completo da **Vertex Engenharia** e da escola virtual **Vertex Academy**, estruturado para uso em computadores e celulares (responsivo) e pronto para publicação no **GitHub Pages**.

## Estrutura dos Arquivos

- `index.html`: Site público com **Início**, **Especialidades**, **Planos**, **Orçamento**, **Vagas** e **Vertex Academy** (com sala de aula virtual e fluxo de inscrição via InfinitePay).
- `admin.html`: Área administrativa protegida por senha para gerenciar orçamentos/pós-obra no WhatsApp, amostras de trabalhos do Instagram, links da InfinitePay e configuração do Supabase.
- `estilos.css`: Estilos globais, tema claro arquitetônico, tema chumbo escuro da Vertex Academy e alinhamento responsivo.
- `script.js`: Lógica de navegação, formulários, sala de aula virtual, checkout, administração e integração com Supabase.

## Como Publicar no GitHub Pages Sem Erro de Imagens

1. A logo principal e os ícones visuais são renderizados em **SVG** diretamente no código, evitando links externos que quebrem ou erros de letras maiúsculas/minúsculas em arquivos de imagem.
2. Crie um repositório no GitHub e envie os arquivos (`index.html`, `admin.html`, `estilos.css`, `script.js` e `README.md`) na raiz do repositório.
3. No GitHub, acesse **Settings > Pages**, selecione a branch principal (`main`) e a pasta `/ (root)` e salve.
4. Acesse a URL gerada pelo GitHub Pages e teste tanto no celular quanto no computador.

## Como Configurar o Supabase

1. Crie uma conta gratuita em [supabase.com](https://supabase.com) e crie um novo projeto.
2. No menu lateral do Supabase, abra **SQL Editor** e execute o script abaixo para criar as tabelas:

```sql
create table if not exists public.orcamentos (
  id text primary key,
  nome text not null,
  telefone text not null,
  endereco text not null,
  tipo_trabalho text not null,
  valor_disponivel text not null,
  mensagem text,
  fotos_enviadas integer default 0,
  criado_em text
);

create table if not exists public.candidatos (
  id text primary key,
  nome text not null,
  telefone text not null,
  bairro_cidade text not null,
  experiencia text not null,
  especialidades text[] not null,
  observacoes text,
  criado_em text
);

alter table public.orcamentos enable row level security;
alter table public.candidatos enable row level security;

create policy "Permitir insercao publica orcamentos"
  on public.orcamentos for insert to anon with check (true);

create policy "Permitir insercao publica candidatos"
  on public.candidatos for insert to anon with check (true);
```

3. Em **Project Settings > API**, copie a **Project URL** e a **anon public** key.
4. Abra `admin.html`, faça login, vá na aba **Senha & Supabase**, cole a URL e a chave e clique em **Salvar Configuração Supabase**.


senha de acesso a área administrativa: vertex2026
