import React from 'react';
import DashboardLayout from '../../shared/DashboardLayout';
import { Card, CardContent } from '../../components/ui/card';
import { Input } from '../../components/ui/input';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Avatar, AvatarFallback } from '../../components/ui/avatar';
import { LayoutDashboard, Users, FileText, ListTodo, MessageCircle, Search, Eye } from 'lucide-react';

export default function TeacherStudents() {
  const navigation = [
    {
      name: 'Dashboard',
      path: '/professor/dashboard',
      icon: <LayoutDashboard className="w-4 h-4" strokeWidth={1.5} />,
    },
    {
      name: 'Alunos',
      path: '/professor/alunos',
      icon: <Users className="w-4 h-4" strokeWidth={1.5} />,
      active: true,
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
  ];

  const students = [
    {
      id: 1,
      name: 'João Silva',
      class: '5º Ano A',
      performance: 'Excelente',
      attendance: '98%',
      lastReport: '15 Nov 2025',
      aprendinhas: 850,
    },
    {
      id: 2,
      name: 'Maria Santos',
      class: '5º Ano A',
      performance: 'Muito Bom',
      attendance: '96%',
      lastReport: '14 Nov 2025',
      aprendinhas: 720,
    },
    {
      id: 3,
      name: 'Pedro Costa',
      class: '5º Ano B',
      performance: 'Bom',
      attendance: '94%',
      lastReport: '13 Nov 2025',
      aprendinhas: 650,
    },
    {
      id: 4,
      name: 'Ana Oliveira',
      class: '5º Ano A',
      performance: 'Excelente',
      attendance: '100%',
      lastReport: '12 Nov 2025',
      aprendinhas: 920,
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
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-semibold mb-2">Meus Alunos</h1>
          <p className="text-muted-foreground">Gerencie e acompanhe seus alunos</p>
        </div>

        {/* Search */}
        <div className="mb-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Buscar aluno..."
              className="pl-10 bg-input-background border-0"
            />
          </div>
        </div>

        {/* Students List */}
        <div className="space-y-4">
          {students.map((student) => (
            <Card key={student.id} className="border-0 shadow-soft hover:shadow-soft-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-center gap-6">
                  <div className="flex items-center gap-4 flex-1">
                    <Avatar className="h-12 w-12">
                      <AvatarFallback className="bg-primary text-primary-foreground">
                        {student.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <h3 className="font-semibold mb-1">{student.name}</h3>
                      <p className="text-sm text-muted-foreground">{student.class}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 flex-1">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Desempenho</p>
                      <Badge variant="outline">{student.performance}</Badge>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Frequência</p>
                      <p className="font-medium">{student.attendance}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Aprendinhas</p>
                      <p className="font-medium">{student.aprendinhas}</p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">Último Relatório</p>
                      <p className="text-sm">{student.lastReport}</p>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button size="sm" variant="outline">
                      <Eye className="w-4 h-4 mr-2" strokeWidth={1.5} />
                      Ver Perfil
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}
