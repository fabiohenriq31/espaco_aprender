import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../components/ui/tabs";
import { Checkbox } from "../components/ui/checkbox";

import {
  GraduationCap,
  User,
  Users,
  BookOpen,
} from "lucide-react";


// ===============================
// 🚀 LOGIN FORM (AGORA FORA DO COMPONENTE PRINCIPAL)
// ===============================
function LoginForm({
  userType,
  email,
  setEmail,
  password,
  setPassword,
  rememberMe,
  setRememberMe,
  handleLogin,
}: {
  userType: "student" | "teacher" | "parent" | "admin" | "psychopedagogue";
  email: string;
  setEmail: (v: string) => void;
  password: string;
  setPassword: (v: string) => void;
  rememberMe: boolean;
  setRememberMe: (v: boolean) => void;
  handleLogin: (
    u: "student" | "teacher" | "parent" | "admin" | "psychopedagogue"
  ) => void;
}) {
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        handleLogin(userType);
      }}
      className="space-y-6"
    >
      <div className="space-y-2">
        <Label htmlFor={`email-${userType}`}>E-mail</Label>
        <Input
          id={`email-${userType}`}
          type="email"
          placeholder="seu@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="h-12 bg-input-background border-0"
          required
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor={`password-${userType}`}>Senha</Label>
        <Input
          id={`password-${userType}`}
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="h-12 bg-input-background border-0"
          required
        />
      </div>

      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <Checkbox
            id={`remember-${userType}`}
            checked={rememberMe}
            onCheckedChange={(checked) => setRememberMe(checked as boolean)}
          />
          <label
            htmlFor={`remember-${userType}`}
            className="text-sm text-muted-foreground cursor-pointer"
          >
            Lembrar de mim
          </label>
        </div>

        <button type="button" className="text-sm text-primary hover:underline">
          Esqueceu a senha?
        </button>
      </div>

      <Button type="submit" className="w-full h-12">
        Entrar
      </Button>

      <p className="text-xs text-center text-muted-foreground pt-4 border-t border-border">
        Seu acesso é criado pela administração da escola.
      </p>
    </form>
  );
}


// ===============================
// 🚀 COMPONENTE PRINCIPAL
// ===============================
export default function LoginPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const handleLogin = (
    userType: "student" | "teacher" | "parent" | "admin" | "psychopedagogue"
  ) => {
    switch (userType) {
      case "student":
        navigate("/aluno/dashboard");
        break;
      case "teacher":
        navigate("/professor/dashboard");
        break;
      case "parent":
        navigate("/responsavel/dashboard");
        break;
      case "admin":
        navigate("/admin/dashboard");
        break;
      case "psychopedagogue":
        navigate("/psicopedagogo/dashboard");
        break;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 flex items-center justify-center p-4">
      <div className="w-full max-w-6xl">
        
        {/* HEADER */}
        <div className="text-center mb-8">
          <button
            onClick={() => navigate("/")}
            className="inline-flex items-center gap-2 mb-6 text-muted-foreground hover:text-foreground transition-colors"
          >
            <GraduationCap className="w-8 h-8 text-primary" strokeWidth={1.5} />
            <span className="text-xl font-medium">Espaço Aprender</span>
          </button>
          <h1 className="text-3xl md:text-4xl font-semibold mb-2">Bem-vindo de volta</h1>
          <p className="text-muted-foreground">
            Entre com suas credenciais para acessar a plataforma
          </p>
        </div>

        {/* LOGIN CARD */}
        <Card className="border-0 shadow-soft-lg max-w-md mx-auto">
          <CardHeader className="text-center pb-4">
            <CardTitle className="text-2xl">Acessar Plataforma</CardTitle>
            <CardDescription>Selecione o tipo de acesso</CardDescription>
          </CardHeader>

          <CardContent>
            <Tabs defaultValue="student" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-6">
                <TabsTrigger value="student" className="gap-2">
                  <User className="w-4 h-4" />
                  <span className="hidden sm:inline">Aluno</span>
                </TabsTrigger>

                <TabsTrigger value="teacher" className="gap-2">
                  <BookOpen className="w-4 h-4" />
                  <span className="hidden sm:inline">Professor</span>
                </TabsTrigger>

                <TabsTrigger value="parent" className="gap-2">
                  <Users className="w-4 h-4" />
                  <span className="hidden sm:inline">Responsável</span>
                </TabsTrigger>
              </TabsList>

              {/* FORMULÁRIOS */}
              <TabsContent value="student">
                <LoginForm
                  userType="student"
                  email={email}
                  setEmail={setEmail}
                  password={password}
                  setPassword={setPassword}
                  rememberMe={rememberMe}
                  setRememberMe={setRememberMe}
                  handleLogin={handleLogin}
                />
              </TabsContent>

              <TabsContent value="teacher">
                <LoginForm
                  userType="teacher"
                  email={email}
                  setEmail={setEmail}
                  password={password}
                  setPassword={setPassword}
                  rememberMe={rememberMe}
                  setRememberMe={setRememberMe}
                  handleLogin={handleLogin}
                />
              </TabsContent>

              <TabsContent value="parent">
                <LoginForm
                  userType="parent"
                  email={email}
                  setEmail={setEmail}
                  password={password}
                  setPassword={setPassword}
                  rememberMe={rememberMe}
                  setRememberMe={setRememberMe}
                  handleLogin={handleLogin}
                />
              </TabsContent>
            </Tabs>

            {/* ACESSOS SECRETOS */}
            <div className="mt-8 pt-6 border-t border-border">
              <p className="text-xs text-center text-muted-foreground mb-3">
                Acesso Administrativo
              </p>

              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleLogin("admin")}
                  className="flex-1 text-xs"
                >
                  Admin
                </Button>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => handleLogin("psychopedagogue")}
                  className="flex-1 text-xs"
                >
                  Psicopedagogo
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* LINKS */}
        <div className="text-center mt-8">
          <p className="text-sm text-muted-foreground">
            Precisa de ajuda?{" "}
            <button className="text-primary hover:underline">
              Entre em contato
            </button>
          </p>

          <button
            onClick={() => navigate("/agendar-consulta")}
            className="text-sm text-primary hover:underline mt-2 block mx-auto"
          >
            Agendar consulta psicopedagógica
          </button>
        </div>
      </div>
    </div>
  );
}
