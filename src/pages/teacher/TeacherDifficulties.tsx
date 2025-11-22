import React from 'react';
import DashboardLayout from '../../shared/DashboardLayout';
import { Card, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Textarea } from '../../components/ui/textarea';
import { Input } from '../../components/ui/input';
import { Label } from '../../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../../components/ui/select';
import { LayoutDashboard, Users, FileText, ListTodo, MessageCircle, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

export default function TeacherDifficulties() {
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
    },
    {
      name: 'Mensagens',
      path: '/professor/mensagens',
      icon: <MessageCircle className="w-4 h-4" strokeWidth={1.5} />,
    },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success('Dificuldade registrada com sucesso!');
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
          <h1 className="text-3xl md:text-4xl font-semibold mb-2">Registrar Dificuldade</h1>
          <p className="text-muted-foreground">Identifique áreas que precisam de atenção</p>
        </div>

        <Card className="border-0 shadow-soft">
          <CardContent className="p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="student">Aluno</Label>
                <Select>
                  <SelectTrigger className="bg-input-background border-0">
                    <SelectValue placeholder="Selecione o aluno" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">João Silva</SelectItem>
                    <SelectItem value="2">Maria Santos</SelectItem>
                    <SelectItem value="3">Pedro Costa</SelectItem>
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
                <Label htmlFor="topic">Tópico Específico</Label>
                <Input
                  id="topic"
                  placeholder="Ex: Frações"
                  className="bg-input-background border-0"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Descrição da Dificuldade</Label>
                <Textarea
                  id="description"
                  placeholder="Descreva em detalhes a dificuldade observada..."
                  className="bg-input-background border-0 min-h-[120px]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="actions">Ações Sugeridas</Label>
                <Textarea
                  id="actions"
                  placeholder="Sugestões de como trabalhar essa dificuldade..."
                  className="bg-input-background border-0 min-h-[80px]"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button type="submit" className="flex-1">
                  <AlertCircle className="w-4 h-4 mr-2" strokeWidth={1.5} />
                  Registrar Dificuldade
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
