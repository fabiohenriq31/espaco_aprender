import React from 'react';
import DashboardLayout from '../../shared/DashboardLayout';
import StatCard from '../../shared/StatCard';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import {
  LayoutDashboard,
  Users,
  FileText,
  AlertCircle,
  ListTodo,
  MessageCircle,
  Calendar,
  TrendingUp,
  CheckCircle2,
} from 'lucide-react';

export default function TeacherDashboard() {
  const navigation = [
    {
      name: 'Dashboard',
      path: '/professor/dashboard',
      icon: <LayoutDashboard className="w-4 h-4" strokeWidth={1.5} />,
      active: true,
    },
    {
      name: 'Alunos',
      path: '/professor/alunos',
      icon: <Users className="w-4 h-4" strokeWidth={1.5} />,
    },
    {
      name: 'Relatórios',
      path: '/professor/relatorios',
      icon: <FileText className="w-4 h-4" strokeWidth={1.5} />,
    },
    {
      name: 'Tarefas',
      path: '/professor/tarefas',
      icon: <ListTodo className="w-4 h-4" strokeWidth={1.5} />,
    },
    {
      name: 'Mensagens',
      path: '/professor/mensagens',
      icon: <MessageCircle className="w-4 h-4" strokeWidth={1.5} />,
    },
      {
      name: 'Dificuldades',
      path: '/professor/dificuldades',
      icon: <MessageCircle className="w-4 h-4" strokeWidth={1.5} />,
    },
  ];

  const recentStudents = [
    { name: 'João Silva', class: '5º Ano A', status: 'Excelente', lastReport: '15 Nov' },
    { name: 'Maria Santos', class: '5º Ano A', status: 'Muito Bom', lastReport: '14 Nov' },
    { name: 'Pedro Costa', class: '5º Ano B', status: 'Bom', lastReport: '13 Nov' },
    { name: 'Ana Oliveira', class: '5º Ano A', status: 'Excelente', lastReport: '12 Nov' },
  ];

  const pendingTasks = [
    {
      title: 'Criar relatório - João Silva',
      dueDate: '25 Nov',
      priority: 'Alta',
    },
    {
      title: 'Avaliar tarefas - Turma 5º A',
      dueDate: '26 Nov',
      priority: 'Média',
    },
    {
      title: 'Reunião com responsáveis',
      dueDate: '28 Nov',
      priority: 'Alta',
    },
  ];

  return (
    <DashboardLayout
      userType="teacher"
      userName="Prof. Ana Silva"
      userInitials="AS"
      navigation={navigation}
      notificationCount={5}
    >
      <div className="p-4 lg:p-8 max-w-7xl mx-auto">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-semibold mb-2">Olá, Professora Ana! 👋</h1>
          <p className="text-muted-foreground">
            Bem-vinda de volta. Aqui está o resumo das suas turmas.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Total de Alunos"
            value="48"
            icon={<Users className="w-6 h-6" strokeWidth={1.5} />}
            description="Em 2 turmas"
            color="primary"
          />
          <StatCard
            title="Relatórios Pendentes"
            value="5"
            icon={<FileText className="w-6 h-6" strokeWidth={1.5} />}
            description="Para esta semana"
            color="secondary"
          />
          <StatCard
            title="Dificuldades Registradas"
            value="8"
            icon={<AlertCircle className="w-6 h-6" strokeWidth={1.5} />}
            description="Requer atenção"
            color="accent"
          />
          <StatCard
            title="Taxa de Aproveitamento"
            value="92%"
            icon={<TrendingUp className="w-6 h-6" strokeWidth={1.5} />}
            description="Média das turmas"
            trend={{ value: '5%', isPositive: true }}
            color="primary"
          />
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Recent Students */}
          <Card className="border-0 shadow-soft">
            <CardHeader>
              <CardTitle className="text-xl">Alunos Recentes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentStudents.map((student, index) => (
                <div key={index} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                  <div>
                    <p className="font-medium">{student.name}</p>
                    <p className="text-sm text-muted-foreground">{student.class}</p>
                  </div>
                  <div className="text-right">
                    <Badge variant="outline">{student.status}</Badge>
                    <p className="text-xs text-muted-foreground mt-1">
                      Último relatório: {student.lastReport}
                    </p>
                  </div>
                </div>
              ))}
              <Button variant="outline" className="w-full">
                Ver Todos os Alunos
              </Button>
            </CardContent>
          </Card>

          {/* Pending Tasks */}
          <Card className="border-0 shadow-soft">
            <CardHeader>
              <CardTitle className="text-xl">Tarefas Pendentes</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {pendingTasks.map((task, index) => (
                <div key={index} className="flex items-start justify-between py-3 border-b border-border last:border-0">
                  <div className="flex-1">
                    <p className="font-medium mb-1">{task.title}</p>
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3 h-3 text-muted-foreground" />
                      <span className="text-xs text-muted-foreground">{task.dueDate}</span>
                    </div>
                  </div>
                  <Badge
                    variant="outline"
                    className={task.priority === 'Alta' ? 'text-red-600 bg-red-50' : ''}
                  >
                    {task.priority}
                  </Badge>
                </div>
              ))}
              <Button variant="outline" className="w-full">
                <CheckCircle2 className="w-4 h-4 mr-2" strokeWidth={1.5} />
                Ver Todas as Tarefas
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
