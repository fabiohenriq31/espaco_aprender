import React from 'react';
import DashboardLayout from '../../shared/DashboardLayout';
import { Card, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Textarea } from '../../components/ui/textarea';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { LayoutDashboard, Users, FileText, ListTodo, MessageCircle } from 'lucide-react';
import { toast } from 'sonner';

export default function TeacherTasks() {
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
      active: true,
    },
    {
      name: 'Mensagens',
      path: '/professor/mensagens',
      icon: <MessageCircle className="w-4 h-4" strokeWidth={1.5} />,
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Tarefa atribuída com sucesso!');
  };

  return (
    <DashboardLayout
      userType="teacher"
      userName="Prof. Ana Silva"
      userInitials="AS"
      navigation={navigation}
      notificationCount={5}
    >
      <div className="p-4 lg:p-8 max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-semibold mb-2">Atribuir Tarefa</h1>
          <p className="text-muted-foreground">Crie e atribua tarefas para seus alunos</p>
        </div>

        <Card className="border-0 shadow-soft">
          <CardContent className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="title">Título da Tarefa</Label>
                <Input
                  id="title"
                  placeholder="Ex: Exercícios de Matemática"
                  className="bg-input-background border-0"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="class">Turma</Label>
                <Select>
                  <SelectTrigger className="bg-input-background border-0">
                    <SelectValue placeholder="Selecione a turma" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="5a">5º Ano A</SelectItem>
                    <SelectItem value="5b">5º Ano B</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="subject">Matéria</Label>
                <Input
                  id="subject"
                  placeholder="Ex: Matemática"
                  className="bg-input-background border-0"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Descrição</Label>
                <Textarea
                  id="description"
                  placeholder="Descreva a tarefa em detalhes..."
                  className="bg-input-background border-0 min-h-[120px]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="dueDate">Data de Entrega</Label>
                  <Input
                    id="dueDate"
                    type="date"
                    className="bg-input-background border-0"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="dueTime">Horário</Label>
                  <Input
                    id="dueTime"
                    type="time"
                    className="bg-input-background border-0"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="reward">Recompensa (Aprendinhas)</Label>
                <Input
                  id="reward"
                  type="number"
                  min="0"
                  placeholder="Quantidade de Aprendinhas"
                  className="bg-input-background border-0"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button type="submit" className="flex-1">
                  Atribuir Tarefa
                </Button>
                <Button type="button" variant="outline" className="flex-1">
                  Cancelar
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
