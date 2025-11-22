import React, { useState } from 'react';
import DashboardLayout from '../../shared/DashboardLayout';
import { Card, CardContent } from '../../components/ui/card';
import { Button } from '../../components/ui/button';
import { Badge } from '../../components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '../../components/ui/dialog';
import { LayoutDashboard, FileText, ListTodo, ShoppingBag, Award, Package } from 'lucide-react';
import { toast } from 'sonner';

export default function StudentMarketplace() {
  const [selectedProduct, setSelectedProduct] = useState<any>(null);
  const [showDialog, setShowDialog] = useState(false);
  const userBalance = 850;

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
      active: true,
    },
  ];

  const products = [
    {
      id: 1,
      name: 'Livro de Histórias',
      description: 'Coleção de contos clássicos infantis',
      price: 150,
      stock: 5,
      category: 'Livros',
    },
    {
      id: 2,
      name: 'Kit de Arte',
      description: 'Lápis de cor, canetinhas e papel especial',
      price: 200,
      stock: 3,
      category: 'Material Escolar',
    },
    {
      id: 3,
      name: 'Jogo Educativo',
      description: 'Quebra-cabeça educacional',
      price: 120,
      stock: 8,
      category: 'Jogos',
    },
    {
      id: 4,
      name: 'Caderno Premium',
      description: 'Caderno universitário com capa dura',
      price: 80,
      stock: 10,
      category: 'Material Escolar',
    },
    {
      id: 5,
      name: 'Vale-Lanche',
      description: 'Vale para lanche especial na cantina',
      price: 50,
      stock: 20,
      category: 'Alimentação',
    },
    {
      id: 6,
      name: 'Mochila Personalizada',
      description: 'Mochila com seu nome bordado',
      price: 300,
      stock: 2,
      category: 'Acessórios',
    },
  ];

  const handleRedeem = (product: any) => {
    setSelectedProduct(product);
    setShowDialog(true);
  };

  const confirmRedeem = () => {
    if (selectedProduct && userBalance >= selectedProduct.price) {
      toast.success(`${selectedProduct.name} resgatado com sucesso!`);
      setShowDialog(false);
      setSelectedProduct(null);
    } else {
      toast.error('Saldo insuficiente de Aprendinhas');
    }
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
          <h1 className="text-3xl md:text-4xl font-semibold mb-2">Marketplace</h1>
          <p className="text-muted-foreground">
            Troque suas Aprendinhas por prêmios incríveis
          </p>
        </div>

        {/* Balance */}
        <Card className="border-0 shadow-soft mb-8 bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Seu Saldo</p>
                <div className="flex items-center gap-2">
                  <Award className="w-8 h-8 text-primary" strokeWidth={1.5} />
                  <span className="text-4xl font-semibold">{userBalance}</span>
                  <span className="text-xl text-muted-foreground">Aprendinhas</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Products Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <Card key={product.id} className="border-0 shadow-soft hover:shadow-soft-lg transition-shadow overflow-hidden">
              <div className="aspect-square bg-gradient-to-br from-muted to-muted/50 flex items-center justify-center">
                <Package className="w-16 h-16 text-muted-foreground/40" strokeWidth={1} />
              </div>
              <CardContent className="p-6">
                <div className="mb-3">
                  <Badge variant="outline" className="mb-2">{product.category}</Badge>
                  <h3 className="font-semibold mb-1">{product.name}</h3>
                  <p className="text-sm text-muted-foreground">{product.description}</p>
                </div>
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-1">
                    <Award className="w-5 h-5 text-primary" strokeWidth={1.5} />
                    <span className="font-semibold text-lg">{product.price}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {product.stock} disponíveis
                  </p>
                </div>
                <Button
                  onClick={() => handleRedeem(product)}
                  disabled={userBalance < product.price}
                  className="w-full"
                >
                  {userBalance < product.price ? 'Saldo Insuficiente' : 'Resgatar'}
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Confirmation Dialog */}
      <Dialog open={showDialog} onOpenChange={setShowDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirmar Resgate</DialogTitle>
            <DialogDescription>
              Você tem certeza que deseja resgatar este item?
            </DialogDescription>
          </DialogHeader>
          {selectedProduct && (
            <div className="py-4">
              <div className="mb-4">
                <h4 className="font-semibold mb-1">{selectedProduct.name}</h4>
                <p className="text-sm text-muted-foreground">{selectedProduct.description}</p>
              </div>
              <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
                <span>Custo:</span>
                <div className="flex items-center gap-1">
                  <Award className="w-5 h-5 text-primary" strokeWidth={1.5} />
                  <span className="font-semibold">{selectedProduct.price} Aprendinhas</span>
                </div>
              </div>
              <div className="flex items-center justify-between p-4 mt-2">
                <span>Saldo após resgate:</span>
                <span className="font-semibold">
                  {userBalance - selectedProduct.price} Aprendinhas
                </span>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDialog(false)}>
              Cancelar
            </Button>
            <Button onClick={confirmRedeem}>Confirmar Resgate</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
