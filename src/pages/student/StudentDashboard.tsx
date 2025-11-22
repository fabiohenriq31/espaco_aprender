import React from 'react';
import { useNavigate } from 'react-router-dom';
import DashboardLayout from '../../shared/DashboardLayout';
import StatCard from '../../shared/StatCard';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import {
  LayoutDashboard,
  FileText,
  ListTodo,
  AlertCircle,
  DollarSign,
  ShoppingBag,
  TrendingUp,
  Award,
  Calendar,
  Clock,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';

export default function StudentDashboard() {
  const navigate = useNavigate();

  const navigation = [
    {
      name: 'Dashboard',
      path: '/aluno/dashboard',
      icon: <LayoutDashboard className="w-4 h-4" strokeWidth={1.5} />,
      active: true,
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
    },
    {
      name: 'Loja',
      path: '/aluno/loja',
      icon: <ShoppingBag className="w-4 h-4" strokeWidth={1.5} />,
    },
  ];

  const recentActivities = [
    {
      type: 'report',
      title: 'Novo relatório disponível',
      description: 'Relatório de Matemática - Novembro 2025',
      time: 'Há 2 horas',
      icon: FileText,
    },
    {
      type: 'task',
      title: 'Tarefa concluída',
      description: 'Exercícios de Português',
      time: 'Há 5 horas',
      icon: CheckCircle2,
    },
    {
      type: 'reward',
      title: 'Aprendinhas recebidas',
      description: '+50 Aprendinhas por bom desempenho',
      time: 'Ontem',
      icon: Award,
    },
  ];

  const upcomingEvents = [
    {
      title: 'Prova de Ciências',
      date: '25 Nov',
      time: '09:00',
      type: 'Avaliação',
    },
    {
      title: 'Entrega de Projeto',
      date: '28 Nov',
      time: '17:00',
      type: 'Tarefa',
    },
    {
      title: 'Consulta Psicopedagógica',
      date: '30 Nov',
      time: '14:00',
      type: 'Consulta',
    },
  ];

  const quickAccess = [
    {
      title: 'Meus Relatórios',
      description: 'Ver todos os relatórios',
      icon: FileText,
      color: 'primary',
      path: '/aluno/relatorios',
    },
    {
      title: 'Minhas Tarefas',
      description: '3 tarefas pendentes',
      icon: ListTodo,
      color: 'secondary',
      path: '/aluno/tarefas',
    },
    {
      title: 'Marketplace',
      description: 'Trocar Aprendinhas',
      icon: ShoppingBag,
      color: 'accent',
      path: '/aluno/loja',
    },
  ];

  return (
    <DashboardLayout
      userType="student"
      userName="João Silva"
      userInitials="JS"
      navigation={navigation}
      notificationCount={3}
    >
      <div className="p-4 lg:p-8 max-w-7xl mx-auto">
        {/* Welcome Header */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-semibold mb-2">Olá, João! 👋</h1>
          <p className="text-muted-foreground">
            Bem-vindo de volta. Aqui está o resumo do seu progresso.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatCard
            title="Relatórios"
            value="12"
            icon={<FileText className="w-6 h-6" strokeWidth={1.5} />}
            description="Este ano"
            color="primary"
          />
          <StatCard
            title="Tarefas Concluídas"
            value="48"
            icon={<CheckCircle2 className="w-6 h-6" strokeWidth={1.5} />}
            description="Este mês"
            trend={{ value: '12%', isPositive: true }}
            color="secondary"
          />
          <StatCard
            title="Aprendinhas"
            value="850"
            icon={<Award className="w-6 h-6" strokeWidth={1.5} />}
            description="Saldo disponível"
            color="accent"
          />
          <StatCard
            title="Frequência"
            value="96%"
            icon={<TrendingUp className="w-6 h-6" strokeWidth={1.5} />}
            description="Este mês"
            trend={{ value: '2%', isPositive: true }}
            color="primary"
          />
        </div>

        {/* Quick Access Cards */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold mb-4">Acesso Rápido</h2>
          <div className="grid md:grid-cols-3 gap-4">
            {quickAccess.map((item, index) => (
              <Card
                key={index}
                className="border-0 shadow-soft hover:shadow-soft-lg transition-all cursor-pointer"
                onClick={() => navigate(item.path)}
              >
                <CardContent className="p-6">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${
                      item.color === 'primary'
                        ? 'bg-primary/10 text-primary'
                        : item.color === 'secondary'
                        ? 'bg-secondary/20 text-secondary'
                        : 'bg-accent/20 text-accent'
                    }`}
                  >
                    <item.icon className="w-6 h-6" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-medium mb-1">{item.title}</h3>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          {/* Recent Activity */}
          <Card className="border-0 shadow-soft">
            <CardHeader>
              <CardTitle className="text-xl">Atividade Recente</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentActivities.map((activity, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                    <activity.icon className="w-5 h-5 text-muted-foreground" strokeWidth={1.5} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium mb-1">{activity.title}</p>
                    <p className="text-sm text-muted-foreground">{activity.description}</p>
                    <p className="text-xs text-muted-foreground mt-1">{activity.time}</p>
                  </div>
                </div>
              ))}
              <Button variant="outline" className="w-full">
                Ver Todas
              </Button>
            </CardContent>
          </Card>

          {/* Upcoming Events */}
          <Card className="border-0 shadow-soft">
            <CardHeader>
              <CardTitle className="text-xl">Próximos Eventos</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {upcomingEvents.map((event, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="text-center flex-shrink-0">
                    <div className="w-12 h-12 rounded-lg bg-primary/10 flex flex-col items-center justify-center">
                      <span className="text-xs text-primary font-medium">{event.date}</span>
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-medium">{event.title}</p>
                      <Badge variant="secondary" className="text-xs">
                        {event.type}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <Clock className="w-3 h-3" />
                      <span>{event.time}</span>
                    </div>
                  </div>
                </div>
              ))}
              <Button variant="outline" className="w-full">
                <Calendar className="w-4 h-4 mr-2" strokeWidth={1.5} />
                Ver Calendário
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}
