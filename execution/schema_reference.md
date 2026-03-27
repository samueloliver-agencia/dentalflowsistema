# Schema do Banco de Dados — DentalFlow
> Projeto Supabase: ddnwijifcpduwwcvitec (SaaS Sistemas IA)
> Aplicado em: 27/03/2026
> Referência: directives/codental_analysis.md

## Migrations Aplicadas

| Versão | Nome |
|--------|------|
| 20260327210538 | create_clinics_and_users |
| 20260327210554 | create_patients |
| 20260327210611 | create_appointments_and_health_insurances |
| 20260327210623 | create_quotes_and_treatments |
| 20260327210638 | create_anamnesis_and_evolutions |
| 20260327210657 | create_documents_files_financial |
| 20260327210711 | create_tasks_notifications_messages |
| 20260327210729 | create_crm_module |
| 20260327210753 | create_rls_policies |
| 20260327210815 | seed_initial_data_for_layssa |
| 20260327210839 | create_crm_automation_function |
| 20260327210921 | fix_security_advisors |

## Tabelas Criadas

### Core
- `clinics` — Multi-tenant, dados da clínica
- `users` — Profissionais (admin/dentist/secretary), vinculado a auth.users
- `patients` — Cadastro completo com endereço, tags, preferência de lembrete

### Agenda
- `appointments` — Agendamentos (consulta/compromisso/tarefa)

### Prontuário
- `evolutions` — Evoluções clínicas com suporte a assinatura digital
- `anamnesis_templates` — Modelos: Padrão, Infantil, Ortodôntica, Cirurgia
- `anamnesis_questions` — Perguntas com drag-and-drop (order_index)
- `patient_anamneses` — Anamneses preenchidas
- `anamnesis_answers` — Respostas individuais

### Tratamentos
- `health_insurances` — Convênios (Particular, Unimed, etc.)
- `procedures` — Procedimentos por convênio com código e preço
- `quotes` — Orçamentos com status e desconto
- `quote_items` — Itens do orçamento por dente/face

### Documentos e Arquivos
- `documents` — Atestados, receitas, contratos
- `patient_files` — Upload de exames e radiografias

### Financeiro
- `transactions` — Receitas e despesas (parcelamento, recorrência)
- `card_machines` — Maquininhas com taxas por modalidade

### Comunicação
- `message_configs` — Templates de WhatsApp/SMS/Email
- `tasks` — Tarefas internas
- `notifications` — Notificações por usuário

### CRC (Diferencial do DentalFlow)
- `patient_crm` — Pipeline: lead → active → in_treatment → maintenance → inactive → lost
- `crm_interactions` — Histórico de contatos (whatsapp, ligação, etc.)
- `crm_alerts` — Alertas automáticos (aniversário, inativo, inadimplente, etc.)

## Views Criadas
- `v_birthday_patients` — Aniversariantes do mês atual
- `v_semester_return_patients` — Pacientes sem visita há 6+ meses
- `v_financial_summary` — Resumo financeiro do mês corrente

## Funções e Triggers
- `update_updated_at_column()` — Atualiza updated_at em todas as tabelas
- `get_my_clinic_id()` — Retorna clinic_id do usuário autenticado (usado no RLS)
- `create_patient_crm_on_insert()` — Cria registro CRC automaticamente ao cadastrar paciente
- `update_patient_last_appointment()` — Atualiza last_appointment_at e stage CRC após consulta
- `generate_birthday_alerts()` — Gera alertas de aniversário diariamente (via cron)

## Segurança
- RLS habilitado em TODAS as tabelas
- Isolamento por clinic_id (multi-tenant)
- Views com security_invoker = true
- Funções com SET search_path = '' para evitar SQL injection via path
