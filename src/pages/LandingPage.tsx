import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { GraduationCap, Users, TrendingUp, Award, MessageCircle, ShoppingBag, BookOpen, Calendar, Mail, MapPin, Phone } from 'lucide-react';

export default function LandingPage() {
  const navigate = useNavigate();

  const team = [
    { name: 'Adriana', role: 'Diretora Pedagógica', image: 'team education' },
    { name: 'Bianca', role: 'Psicopedagoga', image: 'psychologist woman' },
    { name: 'Lucas', role: 'Coordenador de Tecnologia', image: 'tech teacher' },
    { name: 'Janete', role: 'Secretária Administrativa', image: 'office manager' },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-8 h-8 text-primary" strokeWidth={1.5} />
              <span className="text-xl font-medium">Espaço Aprender</span>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <a href="#sobre" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Sobre</a>
              <a href="#equipe" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Equipe</a>
              <a href="#plataforma" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Plataforma</a>
              <a href="#contato" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Contato</a>
            </nav>
            <div className="flex items-center gap-3">
              <Button 
                variant="ghost" 
                onClick={() => navigate('/agendar-consulta')}
                className="hidden sm:flex"
              >
                Agendar Consulta
              </Button>
              <Button onClick={() => navigate('/login')}>
                Entrar
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="pt-32 pb-24 px-4 lg:px-8">
        <div className="container mx-auto max-w-7xl">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-6">
              <Award className="w-4 h-4" strokeWidth={2} />
              <span className="text-sm font-medium">Educação de qualidade para todos</span>
            </div>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-semibold mb-6 tracking-tight">
              Transforme o futuro através da educação
            </h1>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
              Uma plataforma completa que conecta alunos, professores e responsáveis 
              em um ambiente educacional moderno e acolhedor.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button 
                size="lg" 
                onClick={() => navigate('/login')}
                className="w-full sm:w-auto px-8 h-12"
              >
                Acessar Plataforma
              </Button>
              <Button 
                size="lg" 
                variant="outline" 
                onClick={() => navigate('/agendar-consulta')}
                className="w-full sm:w-auto px-8 h-12"
              >
                Agendar Consulta
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-24 px-4 lg:px-8 bg-muted/30">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-semibold mb-4">Sobre o Espaço Aprender</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Desenvolvemos uma experiência educacional completa, unindo tecnologia e pedagogia
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-0 shadow-soft-lg">
              <CardContent className="p-8">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                  <BookOpen className="w-6 h-6 text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-medium mb-2">Ensino Personalizado</h3>
                <p className="text-muted-foreground">
                  Cada aluno recebe atenção individualizada com relatórios detalhados e acompanhamento constante.
                </p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-soft-lg">
              <CardContent className="p-8">
                <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center mb-4">
                  <Users className="w-6 h-6 text-secondary" strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-medium mb-2">Conexão Familiar</h3>
                <p className="text-muted-foreground">
                  Responsáveis acompanham em tempo real o desenvolvimento e as conquistas dos estudantes.
                </p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-soft-lg">
              <CardContent className="p-8">
                <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center mb-4">
                  <Award className="w-6 h-6 text-accent" strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-medium mb-2">Gamificação</h3>
                <p className="text-muted-foreground">
                  Sistema de recompensas com Aprendinhas para motivar e engajar os alunos no aprendizado.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="equipe" className="py-24 px-4 lg:px-8">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-semibold mb-4">Nossa Equipe</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Profissionais dedicados e apaixonados por educação
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="border-0 shadow-soft-lg overflow-hidden">
                <div className="aspect-square bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center">
                  <Users className="w-16 h-16 text-primary/40" strokeWidth={1} />
                </div>
                <CardContent className="p-6 text-center">
                  <h3 className="text-xl font-medium mb-1">{member.name}</h3>
                  <p className="text-muted-foreground">{member.role}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Platform Features */}
      <section id="plataforma" className="py-24 px-4 lg:px-8 bg-muted/30">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-semibold mb-4">Plataforma Interna</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Ferramentas modernas para uma gestão educacional completa
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="border-0 shadow-soft">
              <CardContent className="p-6">
                <TrendingUp className="w-8 h-8 text-primary mb-3" strokeWidth={1.5} />
                <h3 className="text-lg font-medium mb-2">Relatórios Pedagógicos</h3>
                <p className="text-sm text-muted-foreground">Acompanhamento detalhado do progresso de cada aluno</p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-soft">
              <CardContent className="p-6">
                <MessageCircle className="w-8 h-8 text-secondary mb-3" strokeWidth={1.5} />
                <h3 className="text-lg font-medium mb-2">Chat Seguro</h3>
                <p className="text-sm text-muted-foreground">Comunicação direta entre professores e responsáveis</p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-soft">
              <CardContent className="p-6">
                <ShoppingBag className="w-8 h-8 text-accent mb-3" strokeWidth={1.5} />
                <h3 className="text-lg font-medium mb-2">Marketplace</h3>
                <p className="text-sm text-muted-foreground">Loja com recompensas usando Aprendinhas</p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-soft">
              <CardContent className="p-6">
                <Calendar className="w-8 h-8 text-primary mb-3" strokeWidth={1.5} />
                <h3 className="text-lg font-medium mb-2">Agendamento Online</h3>
                <p className="text-sm text-muted-foreground">Sistema de consultas psicopedagógicas</p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-soft">
              <CardContent className="p-6">
                <BookOpen className="w-8 h-8 text-secondary mb-3" strokeWidth={1.5} />
                <h3 className="text-lg font-medium mb-2">Gestão de Tarefas</h3>
                <p className="text-sm text-muted-foreground">Organização e acompanhamento de atividades</p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-soft">
              <CardContent className="p-6">
                <Award className="w-8 h-8 text-accent mb-3" strokeWidth={1.5} />
                <h3 className="text-lg font-medium mb-2">Sistema Aprendinhas</h3>
                <p className="text-sm text-muted-foreground">Moeda virtual para engajamento e recompensas</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Aprendinhas Section */}
      <section className="py-24 px-4 lg:px-8">
        <div className="container mx-auto max-w-7xl">
          <div className="max-w-4xl mx-auto">
            <Card className="border-0 shadow-soft-lg bg-gradient-to-br from-primary/10 via-secondary/10 to-accent/10">
              <CardContent className="p-12 text-center">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-primary to-secondary mx-auto mb-6 flex items-center justify-center">
                  <Award className="w-8 h-8 text-white" strokeWidth={2} />
                </div>
                <h2 className="text-3xl md:text-4xl font-semibold mb-4">Sistema Aprendinhas</h2>
                <p className="text-lg text-muted-foreground mb-6 max-w-2xl mx-auto">
                  Nossa moeda virtual exclusiva recompensa os alunos por suas conquistas e bom desempenho. 
                  As Aprendinhas podem ser trocadas por prêmios na nossa loja interna, criando um ambiente 
                  de aprendizado motivador e engajador.
                </p>
                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary"></div>
                    <span>Ganhe por bom desempenho</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-secondary"></div>
                    <span>Troque por prêmios</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-accent"></div>
                    <span>Acompanhe seu saldo</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-24 px-4 lg:px-8 bg-muted/30">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-semibold mb-4">Entre em Contato</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Estamos aqui para ajudar. Fale conosco!
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="border-0 shadow-soft">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                  <Phone className="w-6 h-6 text-primary" strokeWidth={1.5} />
                </div>
                <h3 className="font-medium mb-2">Telefone</h3>
                <p className="text-sm text-muted-foreground">(11) 98765-4321</p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-soft">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-xl bg-secondary/20 flex items-center justify-center mx-auto mb-4">
                  <Mail className="w-6 h-6 text-secondary" strokeWidth={1.5} />
                </div>
                <h3 className="font-medium mb-2">E-mail</h3>
                <p className="text-sm text-muted-foreground">contato@espacoaprender.com.br</p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-soft">
              <CardContent className="p-6 text-center">
                <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-6 h-6 text-accent" strokeWidth={1.5} />
                </div>
                <h3 className="font-medium mb-2">Endereço</h3>
                <p className="text-sm text-muted-foreground">São Paulo, SP</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 lg:px-8 border-t border-border">
        <div className="container mx-auto max-w-7xl">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-6 h-6 text-primary" strokeWidth={1.5} />
              <span className="font-medium">Espaço Aprender</span>
            </div>
            <p className="text-sm text-muted-foreground">
              © 2025 Espaço Aprender. Todos os direitos reservados.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Privacidade
              </a>
              <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                Termos
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
