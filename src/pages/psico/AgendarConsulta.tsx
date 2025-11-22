import { useState } from "react";
import { Calendar, Clock, User, Mail, Phone, FileText, CheckCircle } from "lucide-react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Textarea } from "../../components/ui/textarea";
import { Card } from "../../components/ui/card";

export default function PublicScheduling() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    childName: "",
    age: "",
    parentName: "",
    email: "",
    phone: "",
    reason: "",
    preferredDate: "",
    preferredTime: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex items-center justify-center p-4">
        <Card className="w-full max-w-md p-8 md:p-12 text-center bg-white border border-border shadow-xl">
          <div className="w-20 h-20 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-green-500" strokeWidth={1.5} />
          </div>
          <h2 className="text-foreground mb-3">Solicitação Enviada!</h2>
          <p className="text-muted-foreground mb-8">
            Recebemos sua solicitação de consulta. Nossa equipe entrará em contato em breve para confirmar o agendamento.
          </p>
          <Button 
            onClick={() => setSubmitted(false)} 
            className="rounded-full w-full"
          >
            Fazer Nova Solicitação
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="max-w-3xl mx-auto px-4 py-12 md:py-20">
        <div className="text-center mb-12">
          <h1 className="text-foreground mb-3">Agendar Consulta Psicopedagógica</h1>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Preencha o formulário abaixo e nossa equipe entrará em contato para confirmar o melhor horário para você.
          </p>
        </div>

        <Card className="p-6 md:p-10 bg-white border border-border shadow-xl">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Child Information */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 mb-4">
                <User className="w-5 h-5 text-blue-500" strokeWidth={1.5} />
                <h3 className="text-foreground">Informações da Criança</h3>
              </div>
              
              <div>
                <Label htmlFor="childName">Nome da Criança</Label>
                <Input
                  id="childName"
                  value={formData.childName}
                  onChange={(e) => setFormData({ ...formData, childName: e.target.value })}
                  placeholder="Digite o nome completo"
                  required
                  className="rounded-xl bg-input-background"
                />
              </div>

              <div>
                <Label htmlFor="age">Idade</Label>
                <Input
                  id="age"
                  type="number"
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                  placeholder="Digite a idade"
                  required
                  className="rounded-xl bg-input-background"
                />
              </div>
            </div>

            {/* Parent Information */}
            <div className="space-y-4 pt-6 border-t border-border">
              <div className="flex items-center gap-2 mb-4">
                <User className="w-5 h-5 text-purple-500" strokeWidth={1.5} />
                <h3 className="text-foreground">Informações do Responsável</h3>
              </div>

              <div>
                <Label htmlFor="parentName">Nome do Responsável</Label>
                <Input
                  id="parentName"
                  value={formData.parentName}
                  onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                  placeholder="Digite seu nome completo"
                  required
                  className="rounded-xl bg-input-background"
                />
              </div>

              <div>
                <Label htmlFor="email">E-mail</Label>
                <Input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="seu@email.com"
                  required
                  className="rounded-xl bg-input-background"
                />
              </div>

              <div>
                <Label htmlFor="phone">Telefone</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  placeholder="(00) 00000-0000"
                  required
                  className="rounded-xl bg-input-background"
                />
              </div>
            </div>

            {/* Consultation Details */}
            <div className="space-y-4 pt-6 border-t border-border">
              <div className="flex items-center gap-2 mb-4">
                <FileText className="w-5 h-5 text-green-500" strokeWidth={1.5} />
                <h3 className="text-foreground">Detalhes da Consulta</h3>
              </div>

              <div>
                <Label htmlFor="reason">Motivo da Consulta</Label>
                <Textarea
                  id="reason"
                  value={formData.reason}
                  onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                  placeholder="Descreva brevemente o motivo da consulta e as principais preocupações..."
                  required
                  rows={5}
                  className="rounded-xl bg-input-background resize-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="preferredDate">Data Preferencial</Label>
                  <Input
                    id="preferredDate"
                    type="date"
                    value={formData.preferredDate}
                    onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                    required
                    className="rounded-xl bg-input-background"
                  />
                </div>

                <div>
                  <Label htmlFor="preferredTime">Horário Preferencial</Label>
                  <Input
                    id="preferredTime"
                    type="time"
                    value={formData.preferredTime}
                    onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                    required
                    className="rounded-xl bg-input-background"
                  />
                </div>
              </div>
            </div>

            <Button 
              type="submit" 
              className="w-full rounded-full mt-8"
              size="lg"
            >
              Enviar Solicitação
            </Button>
          </form>
        </Card>

        <p className="text-center text-sm text-muted-foreground mt-8">
          Ao enviar este formulário, você concorda com nossa política de privacidade.
        </p>
      </div>
    </div>
  );
}
