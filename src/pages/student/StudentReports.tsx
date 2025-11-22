import React from 'react';
import DashboardLayout from '../../shared/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { Button } from '../../components/ui/button';
import { LayoutDashboard, FileText, ListTodo, ShoppingBag, Download, Eye, TrendingUp, TrendingDown } from 'lucide-react';

export default function StudentReports() {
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
      active: true,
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

  const reports = [
    {
      id: 1,
      subject: 'Matemática',
      teacher: 'Prof. Ana Silva',
      date: '15 Nov 2025',
      performance: 'Excelente',
      score: 9.5,
      trend: 'up',
      comments: 'Demonstra grande progresso em álgebra e geometria.',
      skills: ['Raciocínio lógico', 'Resolução de problemas', 'Atenção aos detalhes'],
    },
    {
      id: 2,
      subject: 'Português',
      teacher: 'Prof. Carlos Mendes',
      date: '12 Nov 2025',
      performance: 'Muito Bom',
      score: 8.5,
      trend: 'up',
      comments: 'Boa interpretação de texto. Precisa melhorar na gramática.',
      skills: ['Interpretação', 'Redação', 'Leitura'],
    },
    {
      id: 3,
      subject: 'Ciências',
      teacher: 'Prof. Maria Santos',
      date: '10 Nov 2025',
      performance: 'Bom',
      score: 8.0,
      trend: 'stable',
      comments: 'Interesse crescente. Continue assim!',
      skills: ['Observação', 'Curiosidade', 'Experimentação'],
    },
    {
      id: 4,
      subject: 'História',
      teacher: 'Prof. Roberto Lima',
      date: '08 Nov 2025',
      performance: 'Muito Bom',
      score: 9.0,
      trend: 'up',
      comments: 'Excelente participação nas discussões em sala.',
      skills: ['Análise crítica', 'Memória', 'Contextualização'],
    },
  ];

  const getPerformanceBadge = (performance: string) => {
    const variants: Record<string, 'default' | 'secondary' | 'outline'> = {
      'Excelente': 'default',
      'Muito Bom': 'secondary',
      'Bom': 'outline',
    };
    return variants[performance] || 'outline';
  };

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
          <h1 className="text-3xl md:text-4xl font-semibold mb-2">Meus Relatórios</h1>
          <p className="text-muted-foreground">
            Acompanhe seu desempenho em todas as matérias
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid sm:grid-cols-3 gap-6 mb-8">
          <Card className="border-0 shadow-soft">
            <CardContent className="p-6">
              <div className="text-center">
                <div className="text-3xl font-semibold mb-1">8.75</div>
                <p className="text-sm text-muted-foreground">Média Geral</p>
                <div className="flex items-center justify-center gap-1 mt-2 text-green-600">
                  <TrendingUp className="w-4 h-4" />
                  <span className="text-sm font-medium">+0.5</span>
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-soft">
            <CardContent className="p-6">
              <div className="text-center">
                <div className="text-3xl font-semibold mb-1">12</div>
                <p className="text-sm text-muted-foreground">Relatórios Totais</p>
                <p className="text-xs text-muted-foreground mt-2">Este ano letivo</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-soft">
            <CardContent className="p-6">
              <div className="text-center">
                <div className="text-3xl font-semibold mb-1">9.5</div>
                <p className="text-sm text-muted-foreground">Melhor Nota</p>
                <p className="text-xs text-muted-foreground mt-2">Matemática</p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Reports List */}
        <div className="space-y-4">
          {reports.map((report) => (
            <Card key={report.id} className="border-0 shadow-soft hover:shadow-soft-lg transition-shadow">
              <CardContent className="p-6">
                <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                  {/* Left Section */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-xl font-semibold mb-1">{report.subject}</h3>
                        <p className="text-sm text-muted-foreground">{report.teacher}</p>
                      </div>
                      <Badge variant={getPerformanceBadge(report.performance)}>
                        {report.performance}
                      </Badge>
                    </div>

                    <p className="text-sm text-muted-foreground mb-4">{report.comments}</p>

                    <div className="mb-4">
                      <p className="text-xs font-medium text-muted-foreground mb-2">
                        Habilidades Avaliadas
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {report.skills.map((skill, index) => (
                          <Badge key={index} variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>{report.date}</span>
                      <span>•</span>
                      <div className="flex items-center gap-1">
                        <span>Nota:</span>
                        <span className="font-semibold text-foreground">{report.score}</span>
                        {report.trend === 'up' && (
                          <TrendingUp className="w-4 h-4 text-green-600" />
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right Section - Actions */}
                  <div className="flex lg:flex-col gap-2">
                    <Button variant="outline" size="sm" className="flex-1 lg:flex-none">
                      <Eye className="w-4 h-4 mr-2" strokeWidth={1.5} />
                      Ver Detalhes
                    </Button>
                    <Button variant="outline" size="sm" className="flex-1 lg:flex-none">
                      <Download className="w-4 h-4 mr-2" strokeWidth={1.5} />
                      Baixar PDF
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
