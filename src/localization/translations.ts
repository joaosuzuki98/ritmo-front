import type { AppLanguage } from './languages'

const portuguese: Record<string, string> = {
    Home: 'Início',
    Settings: 'Configurações',
    'Customize your experience': 'Personalize sua experiência',
    General: 'Geral',
    Language: 'Idioma',
    'Select language': 'Selecionar idioma',
    Theme: 'Tema',
    'Select theme': 'Selecionar tema',
    System: 'Sistema',
    Dark: 'Escuro',
    Light: 'Claro',
    Notifications: 'Notificações',
    'Notify me when a habit is about to start (15 minutes beforehand)':
        'Avise-me 15 minutos antes de um hábito começar',
    "Remind me about focus habits I haven't completed today":
        'Lembre-me dos hábitos prioritários que ainda não concluí hoje',
    "Notify me when a habit's success rate is low (less than 15% success rate)":
        'Avise-me quando a taxa de conclusão de um hábito estiver baixa (menos de 15%)',
    'Send me weekly habit load recommendations':
        'Envie recomendações semanais sobre minha carga de hábitos',
    "Remind me about priority habits I haven't completed":
        'Lembre-me dos hábitos prioritários que ainda não concluí',
    'Minimum priority': 'Prioridade mínima',
    'Select minimum priority': 'Selecionar prioridade mínima',
    'Select priority level': 'Selecione um nível de prioridade',
    Low: 'Baixa',
    Medium: 'Média',
    High: 'Alta',
    'Allow alarms and reminders in Android settings to schedule local notifications.':
        'Permita alarmes e lembretes nas configurações do Android para agendar notificações locais.',
    'Open notification settings': 'Abrir configurações de notificações',
    'Danger Zone': 'Zona de perigo',
    'Delete account': 'Excluir conta',
    Habits: 'Hábitos',
    Schedule: 'Agenda',
    Reminders: 'Lembretes',
    'To-do': 'Tarefas',
    Add: 'Adicionar',
    'Add item': 'Adicionar item',
    Profile: 'Perfil',
    'Close add friend': 'Fechar convite de amizade',
    'Friend identifier': 'Identificador do amigo',
    'Enter a valid identifier.': 'Informe um identificador válido.',
    'Send invitation': 'Enviar convite',
    'Invitation sent.': 'Convite enviado.',
    'User not found.': 'Usuário não encontrado.',
    'A friendship or invitation already exists.':
        'Já existe uma amizade ou convite entre vocês.',
    'You cannot invite yourself.':
        'Você não pode enviar um convite para si mesmo.',
    'Could not send invitation. Connect and try again.':
        'Não foi possível enviar o convite. Conecte-se e tente novamente.',
    'Loading friends...': 'Carregando amigos...',
    'Could not load friends. Connect and try again.':
        'Não foi possível carregar os amigos. Conecte-se e tente novamente.',
    'No friends yet.': 'Você ainda não tem amigos.',
    'Friend invitations': 'Convites de amizade',
    'Loading invitations...': 'Carregando convites...',
    'Could not load invitations. Connect and try again.':
        'Não foi possível carregar os convites. Conecte-se e tente novamente.',
    'No pending invitations.': 'Nenhum convite pendente.',
    'Accept invitation from': 'Aceitar convite de',
    'Decline invitation from': 'Recusar convite de',
    Accept: 'Aceitar',
    Decline: 'Recusar',
    'Could not answer invitation. Try again.':
        'Não foi possível responder ao convite. Tente novamente.',
    'Edit username': 'Editar nome de usuário',
    'Edit profile': 'Editar perfil',
    'Close edit profile': 'Fechar edição do perfil',
    Identifier: 'Identificador',
    'Identifier is unavailable.': 'Identificador indisponível.',
    'Please enter an identifier.': 'Informe um identificador.',
    'Name must contain at most 100 characters.':
        'O nome deve ter no máximo 100 caracteres.',
    'Could not save name. Please try again.':
        'Não foi possível salvar o nome. Tente novamente.',
    'Identifier saved, but name could not be saved. Try again.':
        'Identificador salvo, mas não foi possível salvar o nome. Tente novamente.',
    'Could not save identifier. Connect and try again.':
        'Não foi possível salvar o identificador. Conecte-se e tente novamente.',
    'Profile saved, but sync failed. Retry or close and sync later.':
        'Perfil salvo, mas a sincronização falhou. Tente novamente ou feche e sincronize depois.',
    'Close edit username': 'Fechar edição do nome de usuário',
    Username: 'Nome de usuário',
    'Username without @': 'Nome de usuário sem @',
    'Your username is unique and can be changed online.':
        'Seu nome de usuário é único e pode ser alterado com conexão à internet.',
    'Use 3 to 30 letters, numbers, dots or underscores.':
        'Use de 3 a 30 letras sem acento, números, pontos ou sublinhados.',
    'Username is available.': 'Nome de usuário disponível.',
    'Username is unavailable.': 'Nome de usuário indisponível.',
    'Could not check availability. Connect and try again.':
        'Não foi possível verificar a disponibilidade. Conecte-se e tente novamente.',
    'Could not save username. Connect and try again.':
        'Não foi possível salvar o nome de usuário. Conecte-se e tente novamente.',
    'Username saved, but sync failed. Retry or close and sync later.':
        'Nome de usuário salvo, mas a sincronização falhou. Tente novamente ou feche e sincronize depois.',
    'Check availability': 'Verificar disponibilidade',
    'Sync to load username': 'Sincronize para carregar o nome de usuário',
    'Your personal space': 'Seu espaço pessoal',
    TODOs: 'Tarefas',
    Events: 'Eventos',
    Tasks: 'Tarefas',
    'View statistics': 'Ver estatísticas',
    'Add a friend': 'Adicionar amigo',
    Overview: 'Visão geral',
    'Days streak': 'Dias seguidos',
    'Days with completed habits': 'Dias com hábitos concluídos',
    Troposphere: 'Troposfera',
    Diamond: 'Diamante',
    League: 'Liga',
    'Habits completed': 'Hábitos concluídos',
    'Total XP': 'XP total',
    'View all': 'Ver todos',
    Achievements: 'Conquistas',
    'Coming soon': 'Em breve',
    'Search friends': 'Buscar amigos',
    'No friends found': 'Nenhum amigo encontrado',
    'No friends to show.': 'Nenhum amigo para mostrar.',
    'Close friends': 'Fechar amigos',
    'Could not load profile. Connect and try again.':
        'Não foi possível carregar o perfil. Conecte-se e tente novamente.',
    'Profile information is not available yet.':
        'As informações deste perfil ainda não estão disponíveis.',
    'Send invite to become friend': 'Enviar convite de amizade',
    Leaderboard: 'Ranking',
    'Global leaderboard': 'Ranking global',
    'Ranked by total XP': 'Classificação por XP acumulado',
    'Loading leaderboard': 'Carregando ranking',
    'Syncing leaderboard': 'Sincronizando ranking...',
    'Could not load leaderboard. Connect and try again.':
        'Não foi possível carregar o ranking. Conecte-se e tente novamente.',
    'No ranking entries yet.': 'Ainda não há participantes no ranking.',
    'Your position': 'Sua posição',
    Previous: 'Anterior',
    'You are in the': 'Você está na',
    'Top 30 advance to the next stage':
        'Os 30 primeiros avançam para a próxima etapa',
    Friends: 'Amigos',
    'Ask the Stars': 'Consulte os astros',
    Statistics: 'Estatísticas',
    Shop: 'Loja',
    Mascots: 'Mascotes',
    Plans: 'Planos',
    'Redeem code': 'Resgatar código',
    'Enter a code': 'Digite um código',
    Redeem: 'Resgatar',
    'Buy now': 'Comprar agora',
    Owned: 'Adquirido',
    'Your mascots': 'Seus mascotes',
    'Equip mascot': 'Equipar mascote',
    'Edit mascot': 'Editar mascote',
    'Close edit mascot': 'Fechar edição do mascote',
    'Mascot name must contain at most 30 characters.':
        'O nome do mascote deve ter no máximo 30 caracteres.',
    'This mascot is no longer available.':
        'Este mascote não está mais disponível.',
    'Mascot saved locally. It will sync when you reconnect.':
        'Mascote salvo no aparelho. Ele será sincronizado quando você se reconectar.',
    'Could not save mascot. Please try again.':
        'Não foi possível salvar o mascote. Tente novamente.',
    'Mascot saved': 'Mascote salvo',
    'The mascot will sync when you reconnect.':
        'O mascote será sincronizado quando você se reconectar.',
    'Could not equip mascot.': 'Não foi possível equipar o mascote.',
    'Cosmic dust balance': 'Saldo de poeira cósmica',
    'Cosmic dust bundle': 'Pacote de poeira cósmica',
    'Ritmo Plus plan': 'Plano Ritmo Plus',
    'Select {{name}}': 'Selecionar {{name}}',
    'Shop preview': 'Prévia da loja',
    Success: 'Sucesso',
    'Shop operation completed.': 'Operação da loja concluída.',
    'Not enough cosmic dust.': 'Poeira cósmica insuficiente.',
    'You already own this mascot.': 'Você já possui este mascote.',
    'You have already redeemed this code.': 'Você já resgatou este código.',
    'This code is invalid or unavailable.':
        'Este código é inválido ou está indisponível.',
    'The operation succeeded, but the balance could not be synced. Retry the same action.':
        'A operação foi concluída, mas o saldo não pôde ser sincronizado. Repita a mesma ação.',
    'Retry your previous shop action before starting another.':
        'Repita a ação anterior da loja antes de iniciar outra.',
    'Could not complete the shop action. Check your connection and try again.':
        'Não foi possível concluir a ação. Verifique sua conexão e tente novamente.',
    'Purchases and code redemption are not available yet.':
        'Compras e resgate de códigos ainda não estão disponíveis.',
    'A graceful companion to brighten your journey.':
        'Uma companhia elegante para iluminar sua jornada.',
    'A bold companion to keep you moving forward.':
        'Uma companhia corajosa para seguir em frente.',
    'A radiant companion to bring sunshine to your day.':
        'Uma companhia radiante para iluminar seu dia.',
    Logout: 'Sair',
    'Open user profile': 'Abrir perfil do usuário',
    'Open menu': 'Abrir menu',
    'Start your day': 'Comece seu dia',
    'Day n° {{dayNumber}}': 'Dia nº {{dayNumber}}',
    'Your focus for today': 'Seu foco de hoje',
    'Add habits': 'Adicionar hábitos',
    'Try again': 'Tentar novamente',
    'Get started': 'Começar',
    'Search habits': 'Buscar hábitos',
    'Search habits by title': 'Buscar hábitos pelo nome',
    Clear: 'Limpar',
    'Clear search': 'Limpar busca',
    'Close search': 'Fechar busca',
    'Sort by priority': 'Ordenar por prioridade',
    'Open category distribution': 'Abrir distribuição por categoria',
    'Habit categories': 'Categorias de hábitos',
    'Add a habit': 'Adicionar um hábito',
    'Loading habits': 'Carregando hábitos',
    'Retry loading habits': 'Tentar carregar hábitos novamente',
    'Habit details': 'Detalhes do hábito',
    'Edit habit': 'Editar hábito',
    'Add habit': 'Adicionar hábito',
    'Habit name': 'Nome do hábito',
    'e.g. Study': 'Ex.: estudar',
    'Habit description': 'Descrição do hábito',
    'What does this habit mean to you?':
        'O que esse hábito significa para você?',
    'Choose habit category': 'Escolher categoria do hábito',
    'Choose a category': 'Escolha uma categoria',
    'Add a new category': 'Adicionar nova categoria',
    'Habit category': 'Categoria do hábito',
    'e.g. Personal growth': 'Ex.: crescimento pessoal',
    'Choose prerequisite habit': 'Escolher hábito pré-requisito',
    'No prerequisite': 'Sem pré-requisito',
    'Choose condition habit': 'Escolher hábito condicional',
    'No condition': 'Sem condição',
    'Save changes': 'Salvar alterações',
    'Save progress': 'Salvar progresso',
    'Progress time': 'Tempo de progresso',
    'Progress observation': 'Observação do progresso',
    'Add a note about today': 'Adicione uma observação sobre hoje',
    Completed: 'Concluído',
    'Partially completed': 'Parcialmente concluído',
    'Not completed': 'Não concluído',
    'Not done': 'Não realizado',
    Partial: 'Parcial',
    'Success rate': 'Taxa de conclusão',
    'Current streak': 'Sequência atual',
    Requirements: 'Requisitos',
    Days: 'Dias',
    Season: 'Período',
    Progress: 'Progresso',
    'Recent activity': 'Atividade recente',
    'Latest note': 'Observação mais recente',
    'Estimated duration': 'Duração estimada',
    'Preferred time': 'Horário preferido',
    'Not set': 'Não definido',
    'Schedule item name': 'Nome do item da agenda',
    'e.g. Team meeting': 'Ex.: reunião de equipe',
    'Event location': 'Local do evento',
    'e.g. Main office': 'Ex.: escritório principal',
    'Event description': 'Descrição do evento',
    'Add details': 'Adicione detalhes',
    'Delete schedule item?': 'Excluir item da agenda?',
    'This action cannot be undone.': 'Esta ação não pode ser desfeita.',
    'Edit schedule item': 'Editar item da agenda',
    'Add schedule item': 'Adicionar item à agenda',
    'Delete item': 'Excluir item',
    'Link a habit': 'Vincular um hábito',
    'Open calendar': 'Abrir calendário',
    'Previous day': 'Dia anterior',
    'Next day': 'Próximo dia',
    'Previous month': 'Mês anterior',
    'Next month': 'Próximo mês',
    'Choose month and year': 'Escolher mês e ano',
    'Close calendar': 'Fechar calendário',
    'Close month selector': 'Fechar seletor de mês',
    'Previous year': 'Ano anterior',
    'Next year': 'Próximo ano',
    'Organize your next steps': 'Organize seus próximos passos',
    'Your tasks': 'Suas tarefas',
    'Loading tasks…': 'Carregando tarefas…',
    'Choose task category': 'Escolher categoria da tarefa',
    'New category': 'Nova categoria',
    'Category name': 'Nome da categoria',
    'Ex.: Personal': 'Ex.: Pessoal',
    'Create category': 'Criar categoria',
    'Add task': 'Adicionar tarefa',
    'Task name': 'Nome da tarefa',
    'e.g. Review notes': 'Ex.: revisar anotações',
    'ADD TASK': 'ADICIONAR TAREFA',
    'Set a goal': 'Definir uma meta',
    'Goal description': 'Descrição da meta',
    'e.g. Build a consistent reading habit':
        'Ex.: criar o hábito de ler com frequência',
    'Save goal': 'Salvar meta',
    'Delete goal?': 'Excluir meta?',
    'This goal will be removed.': 'Esta meta será removida.',
    'Short term · 30 days': 'Curto prazo · 30 dias',
    'Medium term · 90 days': 'Médio prazo · 90 dias',
    'Long term · 365 days': 'Longo prazo · 365 dias',
    'Ask your star, available in a future update':
        'Pergunte à sua estrela, disponível em uma atualização futura',
    'Ask a question about your habits': 'Faça uma pergunta sobre seus hábitos',
    'Choose a habit': 'Escolha um hábito',
    Cancel: 'Cancelar',
    Back: 'Voltar',
    Continue: 'Continuar',
    'Back to previous screen': 'Voltar à tela anterior',
    Save: 'Salvar',
    Delete: 'Excluir',
    Edit: 'Editar',
    Close: 'Fechar',
    'Loading…': 'Carregando…',
    'Unable to load today. Tap to retry.':
        'Não foi possível carregar o dia de hoje. Toque para tentar novamente.',
    'Unable to load notification settings.':
        'Não foi possível carregar as configurações de notificações.',
    'Unable to request notification permission.':
        'Não foi possível solicitar permissão para notificações.',
    'Unable to save notification settings.':
        'Não foi possível salvar as configurações de notificações.',
    'Unable to open notification settings.':
        'Não foi possível abrir as configurações de notificações.',
    'Unable to save this suggested schedule.':
        'Não foi possível salvar esta sugestão de agenda.',
    'Delete habit?': 'Excluir hábito?',
    '“{{habitTitle}}” will be removed from your habits.':
        '“{{habitTitle}}” será removido dos seus hábitos.',
    'Unable to delete habit': 'Não foi possível excluir o hábito',
    'Please try again.': 'Tente novamente.',
    'Cannot complete habit': 'Não é possível concluir o hábito',
    'You can only complete a habit for today.':
        'Só é possível concluir um hábito de hoje.',
    'Unable to load habits.': 'Não foi possível carregar os hábitos.',
    Retry: 'Tentar novamente',
    'No habits for this day.': 'Nenhum hábito para este dia.',
    'No habits yet. Create your first habit to get started.':
        'Você ainda não tem hábitos. Crie seu primeiro hábito para começar.',
    'No habits match your search.': 'Nenhum hábito corresponde à sua busca.',
    'Keep track of important dates': 'Acompanhe datas importantes',
    'Upcoming events': 'Próximos eventos',
    'Upcoming holidays': 'Próximos feriados',
    'Upcoming important days': 'Próximas datas importantes',
    'No events yet.': 'Você ainda não tem eventos.',
    'No events for this day.': 'Nenhum evento para este dia.',
    'No upcoming holidays.': 'Nenhum feriado próximo.',
    'No important days yet.': 'Você ainda não tem datas importantes.',
    'Select day {{day}}': 'Selecionar dia {{day}}',
    '{{count}} left to do': '{{count}} pendente(s)',
    'Loading categories…': 'Carregando categorias…',
    'Create a category to get started': 'Crie uma categoria para começar',
    'Choose a category first.': 'Escolha uma categoria primeiro.',
    'No category selected': 'Nenhuma categoria selecionada',
    '{{completedCount}} of {{totalCount}} tasks completed':
        '{{completedCount}} de {{totalCount}} tarefas concluídas',
    'No tasks yet': 'Nenhuma tarefa ainda',
    'Add your first task to get started.':
        'Adicione sua primeira tarefa para começar.',
    'No category yet': 'Nenhuma categoria ainda',
    '{{count}} tasks': '{{count}} tarefas',
    'No categories yet. Create one to organize your tasks.':
        'Você ainda não tem categorias. Crie uma para organizar suas tarefas.',
    '+ Add category': '+ Adicionar categoria',
    'Close category picker': 'Fechar seletor de categoria',
    'Create a category to organize your tasks.':
        'Crie uma categoria para organizar suas tarefas.',
    'No tasks in this category': 'Nenhuma tarefa nesta categoria',
    'Start by adding a task.': 'Comece adicionando uma tarefa.',
    'Habits to focus today': 'Hábitos para priorizar hoje',
    'Choose habits to focus today': 'Escolha hábitos para priorizar hoje',
    'Saving…': 'Salvando…',
    'Close add habits modal': 'Fechar janela de adicionar hábitos',
    'Unable to load habits. Please try again.':
        'Não foi possível carregar os hábitos. Tente novamente.',
    'Create a habit in Habits to choose your focus for today.':
        'Crie um hábito em Hábitos para escolher seu foco de hoje.',
    'Depends on {{parentLabel}}': 'Depende de {{parentLabel}}',
    'Open weekly habit load recommendations':
        'Abrir recomendações semanais de carga de hábitos',
    'Edit event': 'Editar evento',
    'Add event': 'Adicionar evento',
    'Save event': 'Salvar evento',
    'Select day': 'Selecionar dia',
    'Schedule timeline': 'Linha do tempo da agenda',
    'Link {{habitTitle}}': 'Vincular {{habitTitle}}',
    'Record today’s progress for {{habitTitle}}':
        'Registrar o progresso de hoje de {{habitTitle}}',
    'Focus of the day': 'Foco do dia',
    Search: 'Buscar',
    'Focus habits': 'Hábitos prioritários',
    'Habit starting soon': 'Hábito começando em breve',
    'Priority habits to complete': 'Hábitos prioritários para concluir',
    'Still to complete: {{habitNames}}': 'Ainda falta concluir: {{habitNames}}',
    'A habit could use a new schedule':
        'Um hábito pode precisar de uma nova agenda',
    met: 'atendido',
    'not met': 'não atendido',
    'Search open': 'Busca aberta',
    'Open search': 'Abrir busca',
    'Close category distribution': 'Fechar distribuição por categoria',
    'No habits to group.': 'Nenhum hábito para agrupar.',
    habit: 'hábito',
    habits: 'hábitos',
    '{{count}} habit': '{{count}} hábito(s)',
    '{{count}} habits': '{{count}} hábitos',
    '{{percentage}} percent, {{count}} habits':
        '{{percentage}}%, {{count}} hábitos',
    '{{percentage}}% of habits': '{{percentage}}% dos hábitos',
    'Close category form': 'Fechar formulário de categoria',
    'Unable to save category. Please try again.':
        'Não foi possível salvar a categoria. Tente novamente.',
    'What do you need to do?': 'O que você precisa fazer?',
    'Close task modal': 'Fechar janela de tarefa',
    'Unable to save the task. Please try again.':
        'Não foi possível salvar a tarefa. Tente novamente.',
    'Choose a day': 'Escolha um dia',
    'Choose a month': 'Escolha um mês',
    'Select {{month}} {{day}}': 'Selecionar {{day}} de {{month}}',
    'Select {{month}} {{year}}': 'Selecionar {{month}} de {{year}}',
    'Close add habit modal': 'Fechar janela de hábito',
    Name: 'Nome',
    Description: 'Descrição',
    Category: 'Categoria',
    'Choose an existing category': 'Escolher uma categoria existente',
    Frequency: 'Frequência',
    'Every day': 'Todos os dias',
    'Selected days': 'Dias selecionados',
    'Complete after': 'Concluir após',
    'Create another habit first to add a prerequisite.':
        'Crie outro hábito primeiro para adicionar um pré-requisito.',
    'Only when another habit is': 'Somente quando outro hábito estiver',
    'Must be marked as': 'Deve estar marcado como',
    Partially: 'Parcialmente concluído',
    Unfinished: 'Não concluído',
    Priority: 'Prioridade',
    Duration: 'Duração',
    '{{minutes}} min': '{{minutes}} min',
    '{{hours}} hr': '{{hours}} h',
    'Choose preferred time': 'Escolher horário preferido',
    'Choose a time': 'Escolha um horário',
    'Clear preferred time': 'Limpar horário preferido',
    'Unable to save this habit. Please try again.':
        'Não foi possível salvar este hábito. Tente novamente.',
    'Save habit changes': 'Salvar alterações do hábito',
    'Create habit': 'Criar hábito',
    'Give your habit a name.': 'Dê um nome ao seu hábito.',
    'Choose at least one day.': 'Escolha pelo menos um dia.',
    'Use minutes as a whole number.':
        'Informe os minutos como um número inteiro.',
    'Choose one of the available duration options.':
        'Escolha uma das opções de duração disponíveis.',
    'Choose a valid time.': 'Escolha um horário válido.',
    'Select a habit and its required status.':
        'Selecione um hábito e o status exigido.',
    'Choose different habits for each requirement.':
        'Escolha hábitos diferentes para cada requisito.',
    'Close progress form': 'Fechar formulário de progresso',
    'Record today’s progress': 'Registrar o progresso de hoje',
    'How did it go?': 'Como foi?',
    'What got in the way?': 'O que atrapalhou?',
    Time: 'Horário',
    Observation: 'Observação',
    'Unable to save progress. Please try again.':
        'Não foi possível salvar o progresso. Tente novamente.',
    'Not enough time': 'Sem tempo suficiente',
    'Low energy': 'Pouca energia',
    'I forgot': 'Esqueci',
    'Lack of motivation': 'Falta de motivação',
    'Unexpected event': 'Imprevisto',
    Other: 'Outro',
    'Close habit details': 'Fechar detalhes do hábito',
    'Edit {{habitTitle}}': 'Editar {{habitTitle}}',
    'Delete {{habitTitle}}': 'Excluir {{habitTitle}}',
    'Distraction lock used': 'Bloqueio de distrações ativado',
    Pending: 'Pendente',
    Skipped: 'Ignorado',
    Paused: 'Pausado',
    Unknown: 'Desconhecido',
    'No description given': 'Nenhuma descrição informada',
    'Open details for {{habitTitle}}': 'Abrir detalhes de {{habitTitle}}',
    'Requirement not met: {{habitTitles}}.':
        'Requisito não atendido: {{habitTitles}}.',
    'Resume {{habitTitle}}': 'Retomar {{habitTitle}}',
    'Pause {{habitTitle}}': 'Pausar {{habitTitle}}',
    'Required for another habit': 'Obrigatório para outro hábito',
    'Requirement not met: {{habitTitles}}':
        'Requisito não atendido: {{habitTitles}}',
    'Streak {{count}} for {{habitTitle}}':
        'Sequência de {{count}} para {{habitTitle}}',
    'Complete requirements first': 'Conclua os requisitos primeiro',
    'Ask the Stars to analyze this habit':
        'Consulte os astros para analisar este hábito',
    'Complete “{{habitTitle}}” first today.':
        'Conclua “{{habitTitle}}” primeiro hoje.',
    '“{{habitTitle}}” must be marked as {{status}}.':
        '“{{habitTitle}}” deve estar marcado como {{status}}.',
    'the required status': 'o status exigido',
    '{{count}} days': '{{count}} dias',
    'Longest streak: {{count}} days': 'Maior sequência: {{count}} dias',
    'Reason: {{reason}}': 'Motivo: {{reason}}',
    'No activity recorded yet.': 'Nenhuma atividade registrada ainda.',
    'Created {{date}}': 'Criado em {{date}}',
    'Close schedule item modal': 'Fechar janela do item da agenda',
    'Item name': 'Nome do item',
    Location: 'Local',
    'Reminder type': 'Tipo de lembrete',
    Normal: 'Normal',
    Holiday: 'Feriado',
    'Important day': 'Data importante',
    'Starts at': 'Começa às',
    'Ends at': 'Termina às',
    'Delete schedule item': 'Excluir item da agenda',
    'Save schedule item changes': 'Salvar alterações do item da agenda',
    'Unable to save this schedule item. Please retry.':
        'Não foi possível salvar este item da agenda. Tente novamente.',
    'Unable to delete this schedule item. Please retry.':
        'Não foi possível excluir este item da agenda. Tente novamente.',
    'Missing schedule item update handler.':
        'Manipulador de atualização do item da agenda ausente.',
    'Enter an hour from 00 to 12.': 'Informe uma hora entre 00 e 12.',
    'Enter a valid minute.': 'Informe minutos válidos.',
    'Give this item a name.': 'Dê um nome a este item.',
    'End time must be after start time.':
        'O horário de término deve ser posterior ao horário de início.',
    'This time overlaps with “{{eventTitle}}”.':
        'Este horário conflita com “{{eventTitle}}”.',
    'Coming soon! Ask the stars for guidance with your habits.':
        'Em breve! Peça orientação às estrelas sobre seus hábitos.',
    'Tell me what you would like to change or add to your habit routine.':
        'Conte o que você gostaria de mudar ou adicionar à sua rotina de hábitos.',
    'Send message': 'Enviar mensagem',
    'AI is responding': 'A IA está respondendo',
    'Thinking…': 'Pensando…',
    'An internet connection is required for a new AI response.':
        'É necessária uma conexão com a internet para receber uma nova resposta da IA.',
    'Unable to get an AI response. Please try again.':
        'Não foi possível obter uma resposta da IA. Tente novamente.',
    'Unable to prepare the AI request. Check the chat data.':
        'Não foi possível preparar a solicitação à IA. Verifique os dados do chat.',
    'The AI response does not match the expected format.':
        'A resposta da IA não corresponde ao formato esperado.',
    'Unable to authenticate the AI request. Please sign in again.':
        'Não foi possível autenticar a solicitação à IA. Entre novamente.',
    'The server rejected the AI request. Check the chat API contract.':
        'O servidor rejeitou a solicitação à IA. Verifique o contrato da API de chat.',
    'The AI chat endpoint was not found on the server.':
        'A rota de chat da IA não foi encontrada no servidor.',
    'Too many AI requests. Please try again later.':
        'Muitas solicitações à IA. Tente novamente mais tarde.',
    'The AI service failed on the server. Please try again later.':
        'O serviço de IA falhou no servidor. Tente novamente mais tarde.',
    'Unable to save this change. Please try again.':
        'Não foi possível salvar esta alteração. Tente novamente.',
    'Suggested habit': 'Hábito sugerido',
    'Suggested change': 'Alteração sugerida',
    'Habit ID': 'ID do hábito',
    'Will be cleared': 'Será removido',
    'Choose days in form': 'Escolha os dias no formulário',
    Daily: 'Todos os dias',
    Weekly: 'Semanal',
    minutes: 'minutos',
    'Cancel proposal': 'Cancelar proposta',
    'Proposal cancelled.': 'Proposta cancelada.',
    'Confirm proposal': 'Confirmar proposta',
    'Retry sync': 'Tentar sincronizar novamente',
    'Saved and synchronized.': 'Salvo e sincronizado.',
    'Saved on the server. Sync is pending.':
        'Salvo no servidor. A sincronização está pendente.',
    'The change was saved on the server but could not be synced. Please retry syncing.':
        'A alteração foi salva no servidor, mas não foi sincronizada. Tente sincronizar novamente.',
    'This proposal expired or cannot be applied. Please ask again.':
        'Esta proposta expirou ou não pode ser aplicada. Faça o pedido novamente.',
    'The server could not apply this proposal. Please ask again.':
        'O servidor não conseguiu aplicar esta proposta. Faça o pedido novamente.',
    'Clear chat': 'Limpar conversa',
    Date: 'Data',
    'Completion time': 'Horário de conclusão',
    Note: 'Observação',
    Target: 'Meta',
    Deadline: 'Prazo',
    Starts: 'Início',
    Ends: 'Término',
    'Habit is no longer available.': 'Este hábito não está mais disponível.',
    'Task ID': 'ID da tarefa',
    'Event ID': 'ID do evento',
    'Goal ID': 'ID da meta',
    'Task is no longer available.': 'Esta tarefa não está mais disponível.',
    'Event is no longer available.': 'Este evento não está mais disponível.',
    'Goal is no longer available.': 'Esta meta não está mais disponível.',
    'The proposed event time is invalid.':
        'O horário proposto para o evento é inválido.',
    'I’m reviewing your weekly routine and completion history.':
        'Estou analisando sua rotina semanal e seu histórico de conclusão.',
    'I need at least 5 active habits and 10 planned sessions per week, with enough history across three full weeks, before I can recommend changing your total load. You currently have {{activeHabitCount}} active habits and {{occurrenceCount}} planned sessions in the last full week.':
        'Para recomendar mudanças na sua carga total, preciso de pelo menos 5 hábitos ativos e 10 sessões planejadas por semana, com histórico suficiente de três semanas completas. Você tem {{activeHabitCount}} hábitos ativos e {{occurrenceCount}} sessões planejadas na última semana completa.',
    'Your weekly completion is mixed, so I recommend keeping your current routine steady and checking again after a little more tracking.':
        'Sua conclusão semanal está variando. Recomendo manter sua rotina atual e conferir novamente após registrar mais alguns dias.',
    'Your completion rate across the last weeks is {{completionRate}}%. A lighter routine may be more sustainable. Here are up to three habits with the lowest completion for you to review; nothing will change unless you decide to change it.':
        'Sua taxa de conclusão nas últimas semanas foi de {{completionRate}}%. Uma rotina mais leve pode ser mais sustentável. Confira até três hábitos com menor conclusão; nada mudará sem a sua decisão.',
    'You completed about {{completionRate}}% of planned sessions across the last weeks. Your consistency is high; these are the three lightest weekdays to consider if you decide to add a habit.':
        'Você concluiu cerca de {{completionRate}}% das sessões planejadas nas últimas semanas. Sua consistência está alta; estes são os três dias mais leves para considerar caso decida adicionar um hábito.',
    'Choose a habit and I will look for a time that fits your routine.':
        'Escolha um hábito e vou procurar um horário que combine com sua rotina.',
    'I need a little more history with {{habitName}} before I can find a reliable pattern. Keep tracking it and ask me again soon.':
        'Preciso de mais histórico de {{habitName}} para encontrar um padrão confiável. Continue registrando e pergunte novamente em breve.',
    '{{habitName}} has a {{successRate}}% success rate. Your stronger habits point to free alternative times below; choose one to keep the same weekly frequency.':
        '{{habitName}} tem uma taxa de conclusão de {{successRate}}%. Seus hábitos mais consistentes indicam horários alternativos disponíveis; escolha um para manter a mesma frequência semanal.',
    '{{habitName}} has a {{successRate}}% success rate, but I couldn’t find a free alternative time that keeps the same weekly frequency.':
        '{{habitName}} tem uma taxa de conclusão de {{successRate}}%, mas não encontrei um horário alternativo disponível que mantenha a mesma frequência semanal.',
    '{{habitName}} is completed {{successRate}}% of the time. There is room to build a steadier routine; keep tracking your progress.':
        '{{habitName}} é concluído em {{successRate}}% das vezes. Há espaço para criar uma rotina mais consistente; continue registrando seu progresso.',
    '{{habitName}} is completed {{successRate}}% of the time. You’re making progress—small, consistent steps can help strengthen this habit.':
        '{{habitName}} é concluído em {{successRate}}% das vezes. Você está progredindo — pequenos passos consistentes podem fortalecer esse hábito.',
    '{{habitName}} is completed {{successRate}}% of the time. That’s strong consistency; keep up the great work!':
        '{{habitName}} é concluído em {{successRate}}% das vezes. Essa consistência é ótima; continue assim!',
    '{{successRate}}% success across {{sampleCount}} similar scheduled occurrences':
        '{{successRate}}% de conclusão em {{sampleCount}} ocorrências de agenda semelhantes',
    'Suggested schedules': 'Agendas sugeridas',
    'Suggested schedule': 'Agenda sugerida',
    'Habits to review': 'Hábitos para revisar',
    'Lighter days to consider': 'Dias mais tranquilos para considerar',
    '{{scheduledHabitCount}} scheduled habits':
        '{{scheduledHabitCount}} hábitos agendados',
    '{{estimatedMinutes}} estimated minutes':
        '{{estimatedMinutes}} minutos estimados',
    '{{eventCount}} calendar events': '{{eventCount}} eventos no calendário',
    '{{rate}}% completed across {{occurrenceCount}} planned sessions':
        '{{rate}}% concluído em {{occurrenceCount}} sessões planejadas',
    'Selected habit: {{habitName}}. Choose another habit':
        'Hábito selecionado: {{habitName}}. Escolha outro hábito',
    'Choose a habit to analyze': 'Escolha um hábito para analisar',
    'Reading your habit history…': 'Lendo seu histórico de hábitos…',
    'Unable to load your weekly habit history.':
        'Não foi possível carregar seu histórico semanal de hábitos.',
    'Loading habit analysis': 'Carregando análise do hábito',
    'Accept schedule': 'Aceitar agenda',
    'Close habit selection': 'Fechar seleção de hábito',
    'No active habits are available to analyze yet.':
        'Ainda não há hábitos ativos disponíveis para analisar.',
    Goals: 'Metas',
    'Track progress for one habit or a group.':
        'Acompanhe o progresso de um hábito ou grupo.',
    'Add goal': 'Adicionar meta',
    'Delete {{goalTitle}} goal': 'Excluir meta {{goalTitle}}',
    Overdue: 'Atrasada',
    'In progress': 'Em andamento',
    'Unable to delete goal': 'Não foi possível excluir a meta',
    'One habit': 'Um hábito',
    'Habit group': 'Grupo de hábitos',
    'Choose at least two habits': 'Escolha pelo menos dois hábitos',
    'Choose at least two habits for a group goal.':
        'Escolha pelo menos dois hábitos para uma meta em grupo.',
    'Create a habit before setting a goal.':
        'Crie um hábito antes de definir uma meta.',
    'Time frame': 'Período',
    'Completed sessions to reach': 'Sessões concluídas para alcançar',
    'Consistency target (%)': 'Meta de consistência (%)',
    'Target completed sessions': 'Sessões concluídas desejadas',
    'Target consistency percentage': 'Porcentagem de consistência desejada',
    'No goals yet': 'Você ainda não tem metas',
    'Set a target and follow your habit progress over time.':
        'Defina um objetivo e acompanhe o progresso dos seus hábitos.',
    'Due {{date}}': 'Prazo: {{date}}',
    '{{currentValue}} of {{targetValue}} sessions':
        '{{currentValue}} de {{targetValue}} sessões',
    '{{actualPercentage}}% consistency · {{targetPercentage}}% target':
        '{{actualPercentage}}% de consistência · meta de {{targetPercentage}}%',
    '{{progress}}% of goal reached': '{{progress}}% da meta alcançada',
    'Goal type': 'Tipo de meta',
    'Choose a habit for this goal.': 'Escolha um hábito para esta meta.',
    'Add a goal description.': 'Adicione uma descrição para a meta.',
    'Enter a whole number.': 'Digite um número inteiro.',
    'Target must be greater than zero.': 'O objetivo deve ser maior que zero.',
    'Enter a whole percentage.': 'Digite uma porcentagem inteira.',
    'Choose a percentage from 1 to 100.':
        'Escolha uma porcentagem entre 1 e 100.',
    'Close goal form': 'Fechar formulário de meta',
    'Unable to save this goal. Please try again.':
        'Não foi possível salvar esta meta. Tente novamente.',
    'Habit goal': 'Meta de hábito',
    Habit: 'Hábito',
    'One habit goal': 'Meta de um hábito',
    "Record today's progress for {{habitTitle}}":
        'Registrar o progresso de hoje de {{habitTitle}}',
    'Analyze the schedule for {{habitTitle}} with Ask the Stars':
        'Consultar os astros para analisar a agenda de {{habitTitle}}',
    'Create your account': 'Crie sua conta',
    Email: 'E-mail',
    Password: 'Senha',
    'you@example.com': 'voce@exemplo.com',
    'At least 8 characters': 'Pelo menos 8 caracteres',
    'At least one number': 'Pelo menos um número',
    'At least one special character': 'Pelo menos um caractere especial',
    'Password requirements': 'Requisitos da senha',
    'Sign in': 'Entrar',
    'Welcome back': 'Que bom ter você de volta',
    'Sign in to keep building a routine that works for you.':
        'Entre para continuar criando uma rotina que funcione para você.',
    'Don’t have an account?': 'Ainda não tem uma conta?',
    'Sign up': 'Cadastrar-se',
    'Your password': 'Sua senha',
    'Hide password': 'Ocultar senha',
    'Show password': 'Mostrar senha',
    'Signing in…': 'Entrando…',
    'Incorrect login details.': 'Dados de acesso incorretos.',
    'Unable to sign in. Please try again.':
        'Não foi possível entrar. Tente novamente.',
    'Start building a routine that works for you.':
        'Comece a criar uma rotina que funcione para você.',
    'Already have an account?': 'Já tem uma conta?',
    'Unable to create your account. Please try again.':
        'Não foi possível criar sua conta. Tente novamente.',
    'Creating account…': 'Criando conta…',
    'Create account': 'Criar conta',
    'Recover password': 'Recuperar senha',
    'We’ll send a code to the email on your account.':
        'Enviaremos um código para o e-mail da sua conta.',
    'Enter the code sent to {{email}} and choose a new password.':
        'Digite o código enviado para {{email}} e escolha uma nova senha.',
    'Your password has been updated. Sign in again to continue.':
        'Sua senha foi atualizada. Entre novamente para continuar.',
    'Could not request the code. Please try again.':
        'Não foi possível solicitar o código. Tente novamente.',
    'Could not reset the password. Please try again.':
        'Não foi possível redefinir a senha. Tente novamente.',
    'Confirm the new password': 'Confirme a nova senha',
    "Hello, I'll be your assistant on this journey. What would you like to call me?":
        'Olá! Vou acompanhar você nesta jornada. Como gostaria de me chamar?',
    'And what about you? What should I call you?':
        'E você? Como devo chamar você?',
    'Great! Now let me show you how Ritmo works.':
        'Ótimo! Agora vou mostrar como o Ritmo funciona.',
    'Build habits, organize them into groups, choose the most important ones as your daily focus, and set conditional habits that unlock only after another habit is completed.':
        'Crie hábitos, organize-os em grupos, escolha os mais importantes para o foco diário e defina hábitos condicionais que só são liberados após a conclusão de outro hábito.',
    'Plan your day on a timeline. Add habits and other commitments to the same schedule and see everything in one place.':
        'Planeje seu dia em uma linha do tempo. Adicione hábitos e outros compromissos à mesma agenda e veja tudo em um só lugar.',
    'And it is not just about habits! Create reminders for important dates and tasks for things you need to get done. And much more, all in one place.':
        'E não é só sobre hábitos! Crie lembretes para datas importantes e tarefas que precisa concluir. E muito mais, tudo em um só lugar.',
    'Back to previous onboarding page': 'Voltar à etapa anterior',
    'Turn on presentation audio': 'Ativar áudio da apresentação',
    'Mute presentation audio': 'Silenciar áudio da apresentação',
    'Build new habits, plan your schedule, set reminders, and organize your tasks—all in one place, in an environment designed to bring calm to your everyday life.':
        'Crie hábitos, planeje sua agenda, configure lembretes e organize suas tarefas — tudo em um só lugar, em um ambiente feito para trazer tranquilidade ao seu dia a dia.',
    'Mascot name': 'Nome do mascote',
    'Your name': 'Seu nome',
    'My name': 'Meu nome',
    'Mascot name error': 'Erro no nome do mascote',
    'Your name error': 'Erro no seu nome',
    'Continue onboarding': 'Continuar apresentação',
    'Next onboarding page': 'Próxima etapa da apresentação',
    Next: 'Próximo',
    'Onboarding progress, page {{currentStep}} of {{totalSteps}}':
        'Etapa {{currentStep}} de {{totalSteps}} da apresentação',
    'Go to onboarding page {{page}}':
        'Ir para a etapa {{page}} da apresentação',
    'Illustration for onboarding page {{page}}':
        'Ilustração da etapa {{page}} da apresentação',
    'Please enter a name for your mascot.': 'Digite um nome para seu mascote.',
    'Please enter your name using at least 2 characters.':
        'Digite seu nome com pelo menos 2 caracteres.',
    'Onboarding welcome': 'Boas-vindas à apresentação',
    'Onboarding page {{page}} of 7': 'Etapa {{page}} de 7 da apresentação',
    'Onboarding copy page {{page}}': 'Texto da etapa {{page}} da apresentação',
    'Forgot password?': 'Esqueceu a senha?',
    Welcome: 'Boas-vindas',
    'Forgot password': 'Recuperar senha',
    'Recover your password': 'Recupere sua senha',
    '8-digit code': 'Código de 8 dígitos',
    'New password': 'Nova senha',
    'Confirm new password': 'Confirme a nova senha',
    'Enter your password again': 'Digite sua senha novamente',
    'Send code': 'Enviar código',
    'Reset password': 'Redefinir senha',
    'Back to sign in': 'Voltar para entrar',
    Week: 'Semana',
    Today: 'Hoje',
    Monday: 'Segunda-feira',
    Tuesday: 'Terça-feira',
    Wednesday: 'Quarta-feira',
    Thursday: 'Quinta-feira',
    Friday: 'Sexta-feira',
    Saturday: 'Sábado',
    Sunday: 'Domingo',
    January: 'janeiro',
    February: 'fevereiro',
    March: 'março',
    April: 'abril',
    May: 'maio',
    June: 'junho',
    July: 'julho',
    August: 'agosto',
    September: 'setembro',
    October: 'outubro',
    November: 'novembro',
    December: 'dezembro',
}

export const translate = (
    text: string,
    language: AppLanguage,
    values?: Record<string, string | number>,
): string => {
    const translated = language === 'pt' ? portuguese[text] ?? text : text

    if (!values) return translated

    return Object.entries(values).reduce(
        (result, [key, value]) =>
            result.replaceAll(`{{${key}}}`, String(value)),
        translated,
    )
}
