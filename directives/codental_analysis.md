# Análise Completa do Sistema Codental
> Engenharia reversa para criação do clone SmileFlow
> Data: 27/03/2026

---

## 1. VISÃO GERAL DO SISTEMA

O Codental é um SaaS para gestão de clínicas odontológicas. É uma aplicação web single-page (SPA) com:
- **Top navbar** com: Logo, Menu (Agenda, Pacientes, Financeiro, Grid de Apps), Busca, Notificações, Chat, Tarefas, Configurações (⚙️), Conta
- **Sidebar esquerda** (apenas na Agenda): Calendário mini, Lista de profissionais, Links de comunidade

---

## 2. MÓDULOS / PÁGINAS DO SISTEMA

### 2.1 AGENDA (`/`)
**Funcionalidades:**
- Calendário semanal/diário com views: Semana | Dia
- Mini-calendário lateral para navegação por datas
- Lista de profissionais (agendas) com filtro por profissional
- Botão "+" flutuante azul para novo agendamento
- Eventos exibem: horário + nome do paciente/evento + valor (quando tem)
- Botão de impressão da agenda
- Navegação por períodos (< Hoje >)

**Modal de Novo Agendamento — Campos:**
- Tipo: `Consulta` | `Compromisso` | `Tarefa`
- Dentista responsável (dropdown)
- Busca de paciente (autocomplete por nome/CPF)
- Data (date picker)
- Horário de início (time picker)
- Duração (selector)
- Observações (textarea)
- Etiquetas/labels (tags coloridas)
- Opção de enviar lembrete via WhatsApp

---

### 2.2 PACIENTES (`/patients`)
**Listagem:**
- Abas: `Buscar` | `Aniversariantes` | `Retornos semestrais`
- Busca por: nome, telefone ou CPF
- Filtro por categoria/tag
- Colunas da tabela: Avatar, Nome, Data última consulta, CPF, Telefone (WhatsApp)
- Botão: `+ Cadastrar paciente`

**Formulário de Cadastro de Paciente — Campos:**
- **Dados Pessoais:**
  - Nome completo* (text)
  - Celular* (phone)
  - E-mail (email)
  - Telefone fixo (phone)
  - Como conheceu a clínica (select: indicação, Instagram, Google, etc.)
  - Profissão (text)
  - Gênero (select: Masculino, Feminino, Outro)
  - Estrangeiro (checkbox)
  - Data de nascimento (date)
  - CPF (text, formatado)
  - RG (text)
  - Foto (upload de imagem)
  - Observações (textarea)
- **Endereço:**
  - CEP (text, com busca automática)
  - Endereço/Logradouro (text)
  - Número (text)
  - Complemento (text)
  - Bairro (text)
  - Cidade (text)
  - Estado (select UF)

---

### 2.3 PRONTUÁRIO DO PACIENTE (`/patients/:id`)
**Header do prontuário:**
- Avatar/foto, Nome completo, Telefone (WhatsApp), CPF, Idade calculada, Tag "Categorizar"
- Botão "Editar"
- Código do paciente (ID interno)

**Informações laterais (Visão Geral):**
- Código do paciente
- Preferência de lembretes (WhatsApp, SMS, Email)
- Celular
- Data de nascimento + Idade
- Gênero
- Profissão

**Odontograma (lado direito da Visão Geral):**
- Switch: `Permanentes` | `Decíduos`
- Diagrama visual de todos os dentes numerados (padrão FDI/ISO)
- Dentes superiores: 18,17,16,15,14,13,12,11 | 21,22,23,24,25,26,27,28
- Dentes inferiores: 48,47,46,45,44,43,42,41 | 31,32,33,34,35,36,37,38

**Abas do Prontuário:**
1. `Visão Geral` — resumo + odontograma + tarefas + últimas evoluções
2. `Anamneses` — histórico de saúde
3. `Orçamentos` — planos de tratamento/orçamentos
4. `Tratamentos` — procedimentos aprovados e seu status
5. `Pagamentos` — controle financeiro do paciente
6. `Evoluções` — histórico clínico (anotações)
7. `Documentos` — atestados, receitas
8. `Arquivos` — exames, radiografias (upload)

#### Aba: Anamneses
- Lista de anamneses preenchidas com data
- Botão "Preencher anamnese" → seleciona o modelo
- Envio de link para o paciente preencher sozinho
- Perguntas tipo: sim/não/não sei, texto livre
- Campo de observação por resposta

#### Aba: Orçamentos
- Lista de orçamentos com: nome, data, profissional, valor total, status (Aprovado/Pendente/Recusado)
- Botão "+ Novo orçamento"
- **Formulário de Orçamento:**
  - Nome do orçamento
  - Profissional responsável
  - Convênio (plano de saúde)
  - Procedimentos (vinculados ao odontograma: dente + face + procedimento + valor)
  - Desconto (% ou R$)
  - Plano de pagamento (parcelamento, entrada, etc.)
  - Status do orçamento

#### Aba: Tratamentos
- Lista de procedimentos com: nome, dente/face, status (Concluído/Pendente), valor, saldo devedor
- Vinculados ao orçamento aprovado

#### Aba: Pagamentos
- Histórico de pagamentos do paciente
- Total pago, total a pagar, saldo devedor
- Formas de pagamento registradas

#### Aba: Evoluções
- Timeline de registros clínicos
- Editor de texto rico (tipo Trix/Quill)
- Suporte a IA para transcrição e melhoria de texto
- Assinatura digital do profissional
- Timestamp (data e hora do atendimento)
- Botão "+ Adicionar"

#### Aba: Documentos
- Tipos: Atestado, Prescrição, Orientações pós-operatórias, Contratos
- Geração a partir de modelos pré-configurados
- Campos dinâmicos preenchidos automaticamente (nome do paciente, data, dentista, CRO)

#### Aba: Arquivos
- Upload de arquivos (PDF, imagens, DICOM)
- Categorização por tipo (Radiografia, Exame de sangue, etc.)
- Visualização em galeria

---

### 2.4 FINANCEIRO (`/financial`)

**Abas:**
1. `Painel` — visão geral do financeiro
2. `Fluxo de caixa` — transações detalhadas
3. `Boletos` — emissão e gestão de boletos
4. `Comissões` — cálculo de repasse para profissionais

#### Aba: Fluxo de Caixa
**Cards de resumo:**
- Receitas: valor recebido + a receber (verde)
- Despesas: valor pago + a pagar (vermelho)
- Saldo: receitas - despesas (azul)

**Filtros:**
- Período (hoje, semana, mês, período customizado)
- Filtrar (por tipo, status, profissional)

**Tabela de transações:**
- Ícone de tipo (entrada ↓ verde / saída ↑ vermelho)
- Descrição (nome paciente + plano de tratamento)
- Data
- Valor líquido
- Status (Recebido, A receber, Pago, A pagar)
- Menu de 3 pontos (editar, excluir)
- Exportar para Excel

**Botão: "Adicionar despesa"**
- Formulário de despesa:
  - Título/Descrição
  - Categoria (aluguel, material, salário, etc.)
  - Data de vencimento
  - Valor
  - Recorrência (única, mensal, etc.)
  - Anexo (comprovante)

**Botão: "Nova receita"**
- Formulário de receita manual:
  - Paciente (ligado ou desvinculado)
  - Descrição
  - Valor
  - Data
  - Forma de pagamento
  - Status (recebido/a receber)

#### Aba: Comissões
- Cálculo automático por profissional
- % de comissão configurável
- Geração de relatório de repasse

---

### 2.5 RELATÓRIOS (`/reports`)
**Tipos de relatórios:**
- Faturamento por período
- Análise de orçamentos (aprovados vs. recusados vs. pendentes)
- Novos pacientes por período
- Produtividade por profissional
- Tratamentos concluídos
- Inadimplência
- Retornos pendentes

---

### 2.6 CONFIGURAÇÕES (`/settings`)

**Seções na página inicial de configurações:**
1. **Configurações da clínica** — Dados da clínica, logo, CNPJ, horário de funcionamento, recursos habilitados
2. **Taxas de maquininhas** — Cadastro de máquinas de cartão e suas taxas (%, prazo de recebimento)
3. **Configurações de mensagens** — Mensagens automáticas de confirmação de consulta (WhatsApp/SMS/Email)
4. **Gestão de convênios** — Cadastro de planos odontológicos e tabela de procedimentos
5. **Modelos de anamnese** — 4 modelos padrão (Padrão, Ortodôntica, Infantil, Cirurgia/Implante) + criação de novos

#### Subseção: Gestão de Profissionais (`/settings/professionals`)
- Tabela: Nome, E-mail, CRO, Tipo (Dentista/Secretária/Admin)
- Botão: "Convidar profissional" → envio de e-mail com link

**Formulário de Convite/Profissional:**
- Nome
- E-mail
- CRO (registro profissional)
- Tipo de conta: Dentista | Secretária | Administrador

**Permissões por tipo (abas):**
- `Prontuário` — o que pode ver/editar no prontuário
- `Agenda` — visualizar, criar, editar, cancelar agendamentos
- `Financeiro` — ver receitas, despesas, relatórios
- `Configurações` — acessar e modificar configurações

#### Subseção: Gestão de Convênios
- Lista de convênios cadastrados (ex: "Particular")
- Para cada convênio: tabela de procedimentos com código + nome + valor

#### Subseção: Modelos de Anamnese
- Modelos disponíveis: Anamnese Padrão, Infantil, Ortodôntica, Cirurgia e Implante
- Editor do modelo:
  - Pesquisa de perguntas
  - Drag-and-drop para reordenar perguntas
  - Toggle "Ativo/Inativo" por pergunta
  - Botão "Editar" e "Remover" por pergunta
  - Botão "+ Adicionar pergunta"

**Perguntas da Anamnese Padrão (exemplos observados):**
- Queixa principal
- Tem pressão alta?
- Possui alguma alergia? (penicilinas, AAS, etc.)
- Possui alguma alteração sanguínea?
- (+ mais perguntas...)

---

## 3. ESTRUTURA DE BANCO DE DADOS (INFERIDA)

### Tabelas Principais

```sql
-- Clínicas / Tenants
clinics (
  id UUID PK,
  name VARCHAR,
  cnpj VARCHAR,
  logo_url VARCHAR,
  phone VARCHAR,
  email VARCHAR,
  address_street VARCHAR,
  address_number VARCHAR,
  address_complement VARCHAR,
  address_neighborhood VARCHAR,
  address_city VARCHAR,
  address_state CHAR(2),
  address_zip VARCHAR,
  working_hours JSONB, -- {monday: {start: '08:00', end: '18:00'}, ...}
  created_at TIMESTAMP,
  updated_at TIMESTAMP
)

-- Usuários / Profissionais
users (
  id UUID PK,
  clinic_id UUID FK -> clinics,
  name VARCHAR,
  email VARCHAR UNIQUE,
  password_hash VARCHAR,
  role ENUM('admin', 'dentist', 'secretary'),
  cro VARCHAR, -- registro no Conselho Regional de Odontologia
  avatar_url VARCHAR,
  commission_rate DECIMAL(5,2), -- % de comissão
  permissions JSONB, -- {prontuario: {view: true, edit: true}, agenda: {...}, ...}
  created_at TIMESTAMP,
  updated_at TIMESTAMP
)

-- Pacientes
patients (
  id UUID PK,
  clinic_id UUID FK -> clinics,
  code INTEGER, -- código sequencial interno
  name VARCHAR,
  phone VARCHAR, -- celular (WhatsApp)
  phone_landline VARCHAR,
  email VARCHAR,
  cpf VARCHAR,
  rg VARCHAR,
  birth_date DATE,
  gender ENUM('male', 'female', 'other'),
  profession VARCHAR,
  how_found VARCHAR, -- como conheceu a clínica
  is_foreign BOOLEAN DEFAULT FALSE,
  photo_url VARCHAR,
  notes TEXT,
  reminder_preference ENUM('whatsapp', 'sms', 'email'),
  category_tags TEXT[], -- categorias/etiquetas
  address_zip VARCHAR,
  address_street VARCHAR,
  address_number VARCHAR,
  address_complement VARCHAR,
  address_neighborhood VARCHAR,
  address_city VARCHAR,
  address_state CHAR(2),
  last_appointment_at TIMESTAMP,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
)

-- Agendamentos
appointments (
  id UUID PK,
  clinic_id UUID FK -> clinics,
  patient_id UUID FK -> patients (nullable para compromissos),
  user_id UUID FK -> users, -- dentista/profissional responsável
  type ENUM('consultation', 'commitment', 'task'),
  start_at TIMESTAMP,
  end_at TIMESTAMP,
  duration_minutes INTEGER,
  notes TEXT,
  status ENUM('scheduled', 'confirmed', 'completed', 'cancelled', 'no_show'),
  labels TEXT[], -- etiquetas coloridas
  send_reminder BOOLEAN DEFAULT TRUE,
  reminder_sent_at TIMESTAMP,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
)

-- Convênios / Planos de Saúde
health_insurances (
  id UUID PK,
  clinic_id UUID FK -> clinics,
  name VARCHAR, -- ex: "Particular", "Unimed", "Bradesco Dental"
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
)

-- Procedimentos / Tipos (tabela do convênio)
procedures (
  id UUID PK,
  health_insurance_id UUID FK -> health_insurances,
  code VARCHAR, -- código do procedimento (padrão TUSS ou próprio)
  name VARCHAR,
  default_price DECIMAL(10,2),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
)

-- Orçamentos
quotes (
  id UUID PK,
  clinic_id UUID FK -> clinics,
  patient_id UUID FK -> patients,
  user_id UUID FK -> users, -- dentista responsável
  health_insurance_id UUID FK -> health_insurances,
  name VARCHAR, -- nome do plano de tratamento
  status ENUM('pending', 'approved', 'rejected', 'partial'),
  discount_type ENUM('percent', 'fixed'),
  discount_value DECIMAL(10,2),
  total_value DECIMAL(10,2),
  payment_plan JSONB, -- parcelamento acordado
  notes TEXT,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
)

-- Itens do Orçamento (procedimentos no dente)
quote_items (
  id UUID PK,
  quote_id UUID FK -> quotes,
  procedure_id UUID FK -> procedures,
  tooth_number VARCHAR, -- número do dente (ex: "11", "36")
  tooth_face VARCHAR[], -- face(s) do dente: mesial, distal, oclusal, vestibular, lingual
  quantity INTEGER DEFAULT 1,
  unit_price DECIMAL(10,2),
  total_price DECIMAL(10,2),
  status ENUM('pending', 'in_progress', 'completed'),
  completed_at TIMESTAMP,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
)

-- Modelos de Anamnese
anamnesis_templates (
  id UUID PK,
  clinic_id UUID FK -> clinics,
  name VARCHAR, -- ex: "Anamnese Padrão", "Anamnese Infantil"
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
)

-- Perguntas da Anamnese
anamnesis_questions (
  id UUID PK,
  template_id UUID FK -> anamnesis_templates,
  question TEXT,
  question_type ENUM('yes_no_dk', 'text', 'multiple_choice', 'checkbox'),
  options JSONB, -- para multiple_choice
  order_index INTEGER,
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
)

-- Anamneses Preenchidas
patient_anamneses (
  id UUID PK,
  patient_id UUID FK -> patients,
  template_id UUID FK -> anamnesis_templates,
  filled_by ENUM('patient', 'professional'),
  filled_at TIMESTAMP,
  created_at TIMESTAMP
)

-- Respostas da Anamnese
anamnesis_answers (
  id UUID PK,
  patient_anamnesis_id UUID FK -> patient_anamneses,
  question_id UUID FK -> anamnesis_questions,
  answer VARCHAR, -- 'sim', 'nao', 'nao_sei', ou texto livre
  observation TEXT,
  created_at TIMESTAMP
)

-- Evoluções / Prontuário Clínico
evolutions (
  id UUID PK,
  patient_id UUID FK -> patients,
  user_id UUID FK -> users, -- profissional que registrou
  appointment_id UUID FK -> appointments (nullable),
  content TEXT, -- HTML do editor rich text
  signed_at TIMESTAMP, -- assinatura digital
  signature_hash VARCHAR,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
)

-- Documentos Gerados
documents (
  id UUID PK,
  patient_id UUID FK -> patients,
  user_id UUID FK -> users,
  type ENUM('certificate', 'prescription', 'post_op', 'contract'),
  content TEXT, -- HTML gerado
  template_id UUID,
  created_at TIMESTAMP
)

-- Arquivos do Paciente
patient_files (
  id UUID PK,
  patient_id UUID FK -> patients,
  user_id UUID FK -> users, -- quem fez upload
  file_url VARCHAR,
  file_name VARCHAR,
  file_type VARCHAR, -- MIME type
  category VARCHAR, -- radiografia, exame_sangue, etc.
  created_at TIMESTAMP
)

-- Transações Financeiras
transactions (
  id UUID PK,
  clinic_id UUID FK -> clinics,
  patient_id UUID FK -> patients (nullable para despesas gerais),
  quote_id UUID FK -> quotes (nullable),
  quote_item_id UUID FK -> quote_items (nullable),
  user_id UUID FK -> users, -- profissional vinculado
  type ENUM('income', 'expense'),
  description VARCHAR,
  category VARCHAR, -- aluguel, material, salário, tratamento, etc.
  amount DECIMAL(10,2),
  net_amount DECIMAL(10,2), -- após taxas
  due_date DATE,
  paid_at TIMESTAMP,
  status ENUM('pending', 'received', 'paid', 'overdue'),
  payment_method ENUM('cash', 'pix', 'credit_card', 'debit_card', 'bank_slip', 'transfer'),
  installments INTEGER DEFAULT 1,
  installment_number INTEGER,
  parent_transaction_id UUID FK -> transactions (para parcelamentos),
  is_recurring BOOLEAN DEFAULT FALSE,
  recurrence_type ENUM('monthly', 'weekly', 'yearly'),
  receipt_url VARCHAR,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
)

-- Máquinas de Cartão / Taxas
card_machines (
  id UUID PK,
  clinic_id UUID FK -> clinics,
  name VARCHAR, -- ex: "Cielo", "Stone", "PagSeguro"
  brand VARCHAR,
  tax_debit DECIMAL(5,2), -- taxa débito %
  tax_credit_1x DECIMAL(5,2),
  tax_credit_2_6x DECIMAL(5,2),
  tax_credit_7_12x DECIMAL(5,2),
  days_to_receive INTEGER, -- prazo de recebimento
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
)

-- Configurações de Mensagens
message_configs (
  id UUID PK,
  clinic_id UUID FK -> clinics,
  channel ENUM('whatsapp', 'sms', 'email'),
  trigger ENUM('appointment_created', 'appointment_reminder_24h', 'appointment_reminder_2h', 'appointment_cancelled'),
  is_enabled BOOLEAN DEFAULT TRUE,
  template TEXT, -- template da mensagem com variáveis {nome}, {data}, {hora}
  created_at TIMESTAMP,
  updated_at TIMESTAMP
)

-- Tarefas
tasks (
  id UUID PK,
  clinic_id UUID FK -> clinics,
  patient_id UUID FK -> patients (nullable),
  user_id UUID FK -> users, -- responsável
  title VARCHAR,
  description TEXT,
  due_date DATE,
  is_completed BOOLEAN DEFAULT FALSE,
  completed_at TIMESTAMP,
  created_at TIMESTAMP,
  updated_at TIMESTAMP
)

-- Notificações
notifications (
  id UUID PK,
  user_id UUID FK -> users,
  title VARCHAR,
  body TEXT,
  type VARCHAR,
  read_at TIMESTAMP,
  created_at TIMESTAMP
)
```

---

## 4. LÓGICA DE NEGÓCIO OBSERVADA

### 4.1 Fluxo Principal de Atendimento
```
1. Paciente é cadastrado
2. Agendamento é criado (vinculado ao paciente + dentista)
3. Lembrete automático é enviado (WhatsApp/SMS/Email)
4. Na consulta: dentista registra evolução + preenche anamnese
5. Orçamento é gerado (com procedimentos por dente)
6. Paciente aprova o orçamento
7. Tratamentos são executados (um a um) e marcados como concluídos
8. Cada procedimento concluído gera uma transação financeira
9. Paciente efetua pagamentos (parcelados ou à vista)
10. Sistema registra recebimentos e atualiza saldo devedor
```

### 4.2 Cálculo de Comissões
- % configurável por profissional
- Base de cálculo: valor dos tratamentos realizados pelo profissional
- Geração de relatório mensal de repasses

### 4.3 Status dos Agendamentos
- `scheduled` → confirmado pelo sistema
- `confirmed` → confirmado pelo paciente (via resposta ao WhatsApp)
- `completed` → dentista marcou como atendido
- `cancelled` → cancelado
- `no_show` → paciente não compareceu

### 4.4 Sistema de Retornos Semestrais
- Sistema monitora pacientes sem agendamento há 6 meses
- Exibe lista de "Retornos semestrais" para follow-up

### 4.5 Aniversariantes
- Sistema exibe pacientes que fazem aniversário no mês atual/próximo
- Pode ser usado para envio de mensagens de relacionamento

### 4.6 Sistema de Permissões
- 3 tipos de conta: Dentista, Secretária, Administrador
- Permissões granulares por módulo:
  - Prontuário (visualizar, editar)
  - Agenda (visualizar, criar, editar, cancelar)
  - Financeiro (visualizar, editar, relatórios)
  - Configurações (visualizar, editar)

---

## 5. FUNCIONALIDADES ESPECIAIS IDENTIFICADAS

1. **IA de texto nas Evoluções** — transcrição de áudio e melhoria de texto com IA
2. **Assinatura digital** — nas evoluções clínicas para validade jurídica
3. **Odontograma interativo** — clicável, mostra status por dente
4. **Link de anamnese** — paciente pode preencher sozinho antes da consulta
5. **Integração WhatsApp** — lembretes automáticos de consulta
6. **Emissão de boletos** — baixa automática de pagamento
7. **Exportação Excel** — no financeiro
8. **Busca global** — lupa no topo para buscar em tudo
9. **Sugestões** — botão lateral "Sugestões" (feedback dos usuários)
10. **Multi-profissional** — múltiplos dentistas na mesma clínica com agendas separadas

---

## 6. URLS MAPEADAS

| URL | Página |
|-----|--------|
| `/` | Agenda (calendário) |
| `/patients` | Lista de pacientes |
| `/patients/:id` | Prontuário do paciente |
| `/patients/:id/anamneses` | Anamneses do paciente |
| `/patients/:id/quotes` | Orçamentos do paciente |
| `/patients/:id/treatments` | Tratamentos do paciente |
| `/patients/:id/payments` | Pagamentos do paciente |
| `/patients/:id/evolutions` | Evoluções clínicas |
| `/patients/:id/documents` | Documentos gerados |
| `/patients/:id/files` | Arquivos/exames |
| `/financial` | Financeiro (Painel) |
| `/financial/cashflow` | Fluxo de caixa |
| `/financial/boletos` | Gestão de boletos |
| `/financial/commissions` | Comissões |
| `/reports` | Relatórios |
| `/settings` | Configurações (hub) |
| `/settings/clinic` | Config. da clínica |
| `/settings/professionals` | Gestão de profissionais |
| `/settings/messages` | Config. de mensagens |
| `/settings/insurances` | Gestão de convênios |
| `/settings/anamneses` | Modelos de anamnese |
| `/settings/card-machines` | Taxas de maquininhas |

---

## 7. MÓDULO CRC — Controle de Relacionamento com o Cliente

> Este módulo é **exclusivo do SmileFlow** e representa o diferencial em relação ao Codental.
> Cada paciente é acompanhado **individualmente** com um pipeline de relacionamento.

### 7.1 O que é o CRC Odontológico
O CRC no contexto odontológico é um sistema de acompanhamento individual de cada paciente que:
- Monitora o status de relacionamento com a clínica
- Gera alertas proativos para a dentista/secretária agir
- Registra o histórico de todos os contatos realizados
- Evita que pacientes "esqueçam" da clínica ou abandonem o tratamento

### 7.2 Pipeline de Status do Paciente (CRM Stages)
Cada paciente fica em exatamente um status do pipeline:

```
[LEAD] → [ATIVO] → [EM TRATAMENTO] → [MANUTENÇÃO] → [INATIVO] → [PERDIDO]
```

| Status | Descrição | Gatilho |
|--------|-----------|---------|
| `lead` | Novo contato, ainda não é paciente | Cadastro sem consulta |
| `active` | Paciente com consultas recentes | Última consulta < 3 meses |
| `in_treatment` | Tratamento em andamento | Tem orçamento aprovado com itens pendentes |
| `maintenance` | Tratamento concluído, em retorno | Todos os itens concluídos |
| `inactive` | Sem visita há > 6 meses | Sistema calcula automaticamente |
| `lost` | Marcado manualmente ou > 12 meses sem visita | Manual ou automático |

### 7.3 Tabela de CRC no Banco de Dados

```sql
-- CRC: Status e pipeline de cada paciente
patient_crm (
  id UUID PK,
  clinic_id UUID FK -> clinics,
  patient_id UUID FK -> patients UNIQUE,
  stage ENUM('lead', 'active', 'in_treatment', 'maintenance', 'inactive', 'lost'),
  last_contact_at TIMESTAMP, -- último contato registrado
  next_action_at DATE, -- data agendada para próxima ação
  next_action_type VARCHAR, -- tipo da próxima ação planejada
  assigned_to UUID FK -> users, -- quem é responsável pelo acompanhamento
  notes TEXT, -- observações gerais do relacionamento
  priority ENUM('low', 'medium', 'high', 'urgent'),
  tags TEXT[], -- etiquetas: 'aniversário', 'inadimplente', 'em_risco', etc.
  updated_at TIMESTAMP,
  created_at TIMESTAMP
)

-- Histórico de contatos/interações
crm_interactions (
  id UUID PK,
  patient_crm_id UUID FK -> patient_crm,
  user_id UUID FK -> users, -- quem registrou
  type ENUM(
    'whatsapp', 'phone_call', 'email', 
    'in_person', 'appointment', 'system_alert', 'note'
  ),
  direction ENUM('outbound', 'inbound'), -- clínica→paciente ou paciente→clínica
  subject VARCHAR, -- assunto/título do contato
  content TEXT, -- conteúdo do que foi dito/escrito
  outcome ENUM(
    'scheduled', 'rescheduled', 'no_answer', 
    'callback_requested', 'not_interested', 'resolved'
  ),
  scheduled_at TIMESTAMP, -- quando foi o evento (pode ser passado)
  created_at TIMESTAMP
)

-- Alertas e tarefas CRC
crm_alerts (
  id UUID PK,
  clinic_id UUID FK -> clinics,
  patient_id UUID FK -> patients,
  type ENUM(
    'inactive_6months',    -- paciente inativo há 6 meses
    'birthday',            -- aniversário do paciente
    'abandoned_treatment', -- tratamento aprovado sem evolução
    'overdue_payment',     -- pagamento em atraso
    'semester_return',     -- retorno semestral de limpeza
    'annual_return',       -- retorno anual
    'unsigned_evolution',  -- evolução sem assinatura
    'custom'              -- alerta manual
  ),
  title VARCHAR,
  message TEXT,
  action_url VARCHAR,
  is_read BOOLEAN DEFAULT FALSE,
  is_resolved BOOLEAN DEFAULT FALSE,
  resolved_at TIMESTAMP,
  resolved_by UUID FK -> users,
  due_date DATE,
  created_at TIMESTAMP
)
```

### 7.4 Funcionalidades da Tela CRC

**Visão Kanban por Stage:**
```
| LEADS | ATIVOS | EM TRATAMENTO | MANUTENÇÃO | INATIVOS | PERDIDOS |
|-------|--------|---------------|------------|----------|---------- |
| card  | card   | card          | card       | card     | card      |
```

**Card do Paciente no CRC:**
- Foto/Avatar + Nome
- Idade + Última visita (há X dias/meses)
- Status do tratamento (% concluído se aplicável)
- Próxima ação agendada
- Indicadores: 💰 saldo devedor, 🎂 aniversário, ⚠️ alerta

**Filtros e Ordenação:**
- Por stage (pipeline)
- Por prioridade
- Por data de última visita
- Por valor em aberto
- Por profissional responsável
- Por etiqueta/tag

**Tela Individual de CRC do Paciente:**
- Timeline de todos os contatos realizados
- Botões rápidos: 📱 WhatsApp | 📞 Ligar | 📧 Email | ✏️ Anotação
- Campo de registro rápido do contato (o que foi dito, resultado)
- Próxima ação: data + tipo + lembrete para a equipe
- Histórico de agendamentos vinculado
- Resumo financeiro (valor em tratamento, pago, em aberto)

### 7.5 Alertas Automáticos do CRC

O sistema deve gerar alertas automáticos diariamente:

| Alerta | Condição | Prioridade |
|--------|----------|------------|
| 🎂 Aniversário | `birth_date` do mês/semana | Média |
| 💤 Paciente inativo | Sem consulta há 6 meses | Alta |
| ⚠️ Tratamento abandonado | Orçamento aprovado + sem evolução há 30 dias | Alta |
| 💸 Inadimplente | Transação vencida há > 7 dias | Urgente |
| 🔄 Retorno semestral | Última limpeza há > 6 meses | Média |
| 📋 Evolução não assinada | Evolução registrada sem assinatura digital | Baixa |
| 🔴 Risco de perda | Inativo há > 10 meses | Urgente |

### 7.6 Dashboard CRC (Painel de Relacionamento)
**Métricas principais:**
- Total de pacientes por stage (funil visual)
- Alertas pendentes (agrupados por tipo)
- Pacientes para contatar hoje
- Taxa de retorno mensal
- Pacientes recuperados no mês

---

## 8. PRIORIDADES PARA O CLONE (SmileFlow)

### MVP (Fase 1) — Core obrigatório:
- [ ] Auth (login/logout, multi-tenant)
- [ ] Cadastro de pacientes
- [ ] Agenda com calendário
- [ ] Prontuário básico (evoluções + odontograma)
- [ ] Orçamentos e tratamentos
- [ ] Financeiro básico (fluxo de caixa)

### Fase 2 — Expansão:
- [ ] Anamneses customizáveis
- [ ] Documentos (atestados, receitas)
- [ ] Upload de arquivos
- [ ] Relatórios
- [ ] Gestão de convênios

### Fase 3 — Diferenciais:
- [ ] WhatsApp automático
- [ ] IA nas evoluções
- [ ] Assinatura digital
- [ ] Boletos integrados
- [ ] App mobile e desktop (CRC da Dra.)

---

## 8. NOTAS ESPECÍFICAS PARA O CLONE DA DRA. LAYSSA

- **CRC (Controle de Retorno/Relacionamento com Clientes)**: funcionalidade de acompanhar pacientes inativos, aniversariantes e retornos pendentes
- O nome da dentista é **Layssa Faria de Oliveira**, CRO **20451**
- Clínica aparentemente pequena (só 1 profissional cadastrada)
- Foco em cuidado personalizado — Follow-up usando CRC deve ser destaque no app
