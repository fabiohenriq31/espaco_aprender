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

export default function TeacherReports() {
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
      active: true,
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
    toast.success('Relatório enviado com sucesso!');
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
          <h1 className="text-3xl md:text-4xl font-semibold mb-2">Criar Relatório</h1>
          <p className="text-muted-foreground">Registre o desempenho do aluno</p>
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
                <Label htmlFor="performance">Desempenho</Label>
                <Select>
                  <SelectTrigger className="bg-input-background border-0">
                    <SelectValue placeholder="Selecione o desempenho" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="excelente">Excelente</SelectItem>
                    <SelectItem value="muito-bom">Muito Bom</SelectItem>
                    <SelectItem value="bom">Bom</SelectItem>
                    <SelectItem value="regular">Regular</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="score">Nota</Label>
                <Input
                  id="score"
                  type="number"
                  step="0.1"
                  min="0"
                  max="10"
                  placeholder="0.0 a 10.0"
                  className="bg-input-background border-0"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="comments">Observações</Label>
                <Textarea
                  id="comments"
                  placeholder="Descreva o desempenho e comportamento do aluno..."
                  className="bg-input-background border-0 min-h-[120px]"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="aprendinhas">Aprendinhas (Recompensa)</Label>
                <Input
                  id="aprendinhas"
                  type="number"
                  min="0"
                  placeholder="Quantidade de Aprendinhas"
                  className="bg-input-background border-0"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button type="submit" className="flex-1">
                  Enviar Relatório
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
