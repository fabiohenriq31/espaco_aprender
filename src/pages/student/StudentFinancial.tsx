import React from 'react';
import DashboardLayout from '../../shared/DashboardLayout';
import { Card, CardContent } from '../../components/ui/card';
import { Badge } from '../../components/ui/badge';
import { LayoutDashboard, FileText, ListTodo, ShoppingBag, TrendingUp, Award } from 'lucide-react';

export default function StudentFinancial() {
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

  const transactions = [
    {
      id: 1,
      type: 'earned',
      description: 'Tarefa concluída - Matemática',
      amount: 50,
      date: '20 Nov 2025',
    },
    {
      id: 2,
      type: 'spent',
      description: 'Troca na loja - Livro de Histórias',
      amount: -150,
      date: '18 Nov 2025',
    },
    {
      id: 3,
      type: 'earned',
      description: 'Bom desempenho em Ciências',
      amount: 75,
      date: '15 Nov 2025',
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
          <h1 className="text-3xl md:text-4xl font-semibold mb-2">Minhas Aprendinhas</h1>
          <p className="text-muted-foreground">Histórico de ganhos e trocas</p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6 mb-8">
          <Card className="border-0 shadow-soft">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Saldo Atual</p>
                  <div className="text-3xl font-semibold">850</div>
                </div>
                <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center">
                  <Award className="w-6 h-6 text-accent" strokeWidth={1.5} />
                </div>
              </div>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-soft">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Ganhos Este Mês</p>
                  <div className="text-3xl font-semibold text-green-600">+425</div>
                </div>
                <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-green-600" strokeWidth={1.5} />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="border-0 shadow-soft">
          <CardContent className="p-6">
            <h3 className="text-xl font-semibold mb-4">Histórico de Transações</h3>
            <div className="space-y-4">
              {transactions.map((transaction) => (
                <div key={transaction.id} className="flex items-center justify-between py-3 border-b border-border last:border-0">
                  <div>
                    <p className="font-medium">{transaction.description}</p>
                    <p className="text-sm text-muted-foreground">{transaction.date}</p>
                  </div>
                  <div
                    className={`font-semibold ${
                      transaction.type === 'earned' ? 'text-green-600' : 'text-red-600'
                    }`}
                  >
                    {transaction.amount > 0 ? '+' : ''}{transaction.amount}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
