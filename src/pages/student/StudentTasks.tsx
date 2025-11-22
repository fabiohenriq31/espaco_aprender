import React, { useState } from 'react';
import DashboardLayout from '../../shared/DashboardLayout';
import { Card, CardContent } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { Checkbox } from '../../components/ui/checkbox';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../../components/ui/tabs';
import { LayoutDashboard, FileText, ListTodo, ShoppingBag, Calendar, Clock, CheckCircle2 } from 'lucide-react';

export default function StudentTasks() {
  const navigation = [
    {
      name: 'Dashboard',
      path: '/aluno/dashboard',
      icon: <LayoutDashboard className="w-4 h-4" strokeWidth={1.5} />,
    },
    {
      name: 'Relatórios',
      path: '/aluno/relatorios',
      icon: <FileText className="w-4 h-4" strokeWidth={1.5} />,
    },
    {
      name: 'Tarefas',
      path: '/aluno/tarefas',
      icon: <ListTodo className="w-4 h-4" strokeWidth={1.5} />,
      active: true,
    },
    {
      name: 'Loja',
      path: '/aluno/loja',
      icon: <ShoppingBag className="w-4 h-4" strokeWidth={1.5} />,
    },
  ];

  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: 'Exercícios de Matemática - Capítulo 5',
      subject: 'Matemática',
      dueDate: '25 Nov 2025',
      dueTime: '23:59',
      priority: 'high',
      reward: 50,
      description: 'Resolver exercícios 1 ao 15 do livro didático',
      completed: false,
      status: 'pending',
    },
    {
      id: 2,
      title: 'Redação sobre Meio Ambiente',
      subject: 'Português',
      dueDate: '26 Nov 2025',
      dueTime: '17:00',
      priority: 'medium',
      reward: 75,
      description: 'Texto dissertativo com mínimo de 20 linhas',
      completed: false,
      status: 'pending',
    },
    {
      id: 3,
      title: 'Pesquisa sobre Sistema Solar',
      subject: 'Ciências',
      dueDate: '28 Nov 2025',
      dueTime: '14:00',
      priority: 'low',
      reward: 40,
      description: 'Pesquisar e apresentar informações sobre os planetas',
      completed: false,
      status: 'pending',
    },
    {
      id: 4,
      title: 'Lista de Verbos Irregulares',
      subject: 'Inglês',
      dueDate: '20 Nov 2025',
      dueTime: '10:00',
      priority: 'high',
      reward: 30,
      description: 'Estudar e memorizar 20 verbos irregulares',
      completed: true,
      status: 'completed',
    },
    {
      id: 5,
      title: 'Mapa Mental - Revolução Francesa',
      subject: 'História',
      dueDate: '18 Nov 2025',
      dueTime: '16:00',
      priority: 'medium',
      reward: 60,
      description: 'Criar mapa mental com principais eventos',
      completed: true,
      status: 'completed',
    },
  ]);

  const pendingTasks = tasks.filter((t) => !t.completed);
  const completedTasks = tasks.filter((t) => t.completed);

  const getPriorityColor = (priority: string) => {
    const colors = {
      high: 'text-red-600 bg-red-50',
      medium: 'text-yellow-600 bg-yellow-50',
      low: 'text-green-600 bg-green-50',
    };
    return colors[priority as keyof typeof colors] || colors.medium;
  };

  const getPriorityLabel = (priority: string) => {
    const labels = {
      high: 'Alta',
      medium: 'Média',
      low: 'Baixa',
    };
    return labels[priority as keyof typeof labels] || 'Média';
  };

  const TaskCard = ({ task, showCheckbox = true }: { task: any; showCheckbox?: boolean }) => (
    <Card className="border-0 shadow-soft hover:shadow-soft-lg transition-shadow">
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          {showCheckbox && (
            <Checkbox
              checked={task.completed}
              onCheckedChange={(checked) => {
                setTasks(
                  tasks.map((t) =>
                    t.id === task.id ? { ...t, completed: checked as boolean } : t
                  )
                );
              }}
              className="mt-1"
            />
          )}
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-4 mb-2">
              <h3 className={`font-medium ${task.completed ? 'line-through text-muted-foreground' : ''}`}>
                {task.title}
              </h3>
              <Badge variant="outline" className="flex-shrink-0">
                {task.subject}
              </Badge>
            </div>
            <p className="text-sm text-muted-foreground mb-3">{task.description}</p>
            <div className="flex flex-wrap items-center gap-4 text-sm">
              <div className="flex items-center gap-1 text-muted-foreground">
                <Calendar className="w-4 h-4" />
                <span>{task.dueDate}</span>
              </div>
              <div className="flex items-center gap-1 text-muted-foreground">
                <Clock className="w-4 h-4" />
                <span>{task.dueTime}</span>
              </div>
              <Badge className={getPriorityColor(task.priority)} variant="outline">
                Prioridade {getPriorityLabel(task.priority)}
              </Badge>
              <Badge className="bg-accent/20 text-accent" variant="outline">
                +{task.reward} Aprendinhas
              </Badge>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );

  return (
    <DashboardLayout
      userType="student"
      userName="João Silva"
      userInitials="JS"
      navigation={navigation}
      notificationCount={3}
    >
      <div className="p-4 lg:p-8 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-semibold mb-2">Minhas Tarefas</h1>
          <p className="text-muted-foreground">Organize e acompanhe suas atividades</p>
        </div>

        {/* Summary */}
        <div className="grid sm:grid-cols-3 gap-6 mb-8">
          <Card className="border-0 shadow-soft">
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-semibold mb-1">{pendingTasks.length}</div>
              <p className="text-sm text-muted-foreground">Pendentes</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-soft">
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-semibold mb-1">{completedTasks.length}</div>
              <p className="text-sm text-muted-foreground">Concluídas</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-soft">
            <CardContent className="p-6 text-center">
              <div className="text-3xl font-semibold mb-1">
                {tasks.reduce((sum, t) => (!t.completed ? sum + t.reward : sum), 0)}
              </div>
              <p className="text-sm text-muted-foreground">Aprendinhas Disponíveis</p>
            </CardContent>
          </Card>
        </div>

        {/* Tasks Tabs */}
        <Tabs defaultValue="pending" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="pending" className="gap-2">
              <ListTodo className="w-4 h-4" />
              Pendentes ({pendingTasks.length})
            </TabsTrigger>
            <TabsTrigger value="completed" className="gap-2">
              <CheckCircle2 className="w-4 h-4" />
              Concluídas ({completedTasks.length})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="pending" className="space-y-4">
            {pendingTasks.length > 0 ? (
              pendingTasks.map((task) => <TaskCard key={task.id} task={task} />)
            ) : (
              <Card className="border-0 shadow-soft">
                <CardContent className="p-12 text-center">
                  <CheckCircle2 className="w-12 h-12 text-muted-foreground mx-auto mb-4" strokeWidth={1} />
                  <h3 className="text-xl font-medium mb-2">Nenhuma tarefa pendente</h3>
                  <p className="text-muted-foreground">Você está em dia com suas atividades!</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="completed" className="space-y-4">
            {completedTasks.length > 0 ? (
              completedTasks.map((task) => <TaskCard key={task.id} task={task} showCheckbox={false} />)
            ) : (
              <Card className="border-0 shadow-soft">
                <CardContent className="p-12 text-center">
                  <ListTodo className="w-12 h-12 text-muted-foreground mx-auto mb-4" strokeWidth={1} />
                  <h3 className="text-xl font-medium mb-2">Nenhuma tarefa concluída</h3>
                  <p className="text-muted-foreground">Complete suas tarefas para vê-las aqui</p>
                </CardContent>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </DashboardLayout>
  );
}
