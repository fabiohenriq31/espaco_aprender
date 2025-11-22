import React from 'react';
import DashboardLayout from '../../shared/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { LayoutDashboard, FileText, ListTodo, ShoppingBag, AlertCircle } from 'lucide-react';

export default function StudentDifficulties() {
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
    },
    {
      name: 'Loja',
      path: '/aluno/loja',
      icon: <ShoppingBag className="w-4 h-4" strokeWidth={1.5} />,
    },
  ];

  const difficulties = [
    {
      id: 1,
      subject: 'Matemática',
      topic: 'Frações',
      description: 'Dificuldade em operações com frações',
      reportedBy: 'Prof. Ana Silva',
      date: '15 Nov 2025',
      status: 'Em acompanhamento',
      actions: 'Aulas de reforço agendadas',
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
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-semibold mb-2">Áreas de Atenção</h1>
          <p className="text-muted-foreground">
            Pontos identificados para melhorar seu aprendizado
          </p>
        </div>

        {difficulties.length > 0 ? (
          <div className="space-y-4">
            {difficulties.map((item) => (
              <Card key={item.id} className="border-0 shadow-soft">
                <CardContent className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-xl font-semibold mb-1">{item.subject} - {item.topic}</h3>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                    <Badge variant="secondary">{item.status}</Badge>
                  </div>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p>Identificado por: {item.reportedBy}</p>
                    <p>Data: {item.date}</p>
                    <p>Ações: {item.actions}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <Card className="border-0 shadow-soft">
            <CardContent className="p-12 text-center">
              <AlertCircle className="w-12 h-12 text-muted-foreground mx-auto mb-4" strokeWidth={1} />
              <h3 className="text-xl font-medium mb-2">Nenhuma dificuldade registrada</h3>
              <p className="text-muted-foreground">Continue com o bom trabalho!</p>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}
