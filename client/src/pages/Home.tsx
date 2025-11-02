import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Mail, Phone, Zap, Shield, Home as HomeIcon, Building2, AlertTriangle } from "lucide-react";
import { useState, useEffect } from "react";

export default function Home() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? "bg-background/95 backdrop-blur shadow-lg" : "bg-transparent"
        }`}
      >
        <div className="container flex justify-between items-center h-16 md:h-20">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
              <Zap className="w-6 h-6 text-accent-foreground" />
            </div>
            <span className="text-xl md:text-2xl font-bold text-accent">PROTEVE</span>
          </div>
          <nav className="hidden md:flex gap-8">
            <a href="#sobre" className="hover:text-accent transition-colors">
              Sobre
            </a>
            <a href="#features" className="hover:text-accent transition-colors">
              Proteção
            </a>
            <a href="#aplicacoes" className="hover:text-accent transition-colors">
              Aplicações
            </a>
            <a href="#contato" className="hover:text-accent transition-colors">
              Contato
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-gradient-to-b from-background via-background to-background">
        {/* Background Image */}
        <div className="absolute inset-0 overflow-hidden">
          <img
            src="/hero-family.jpg"
            alt="Casal protegido com PROTEVE"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        </div>

        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-10 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl animate-pulse" />
          <div className="absolute bottom-10 left-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl animate-pulse" />
        </div>

        <div className="container relative z-10 text-center animate-fade-in-up">
          <div className="mb-8 inline-block">
            <div className="w-24 h-24 bg-accent/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Zap className="w-16 h-16 text-accent animate-lightning" />
            </div>
          </div>

          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-accent">PROTEVE</h1>
          <h2 className="text-2xl md:text-4xl font-semibold mb-4 text-foreground">
            Proteção Inteligente contra Surtos e Variações de Energia
          </h2>
          <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Energia protegida. Equipamentos seguros. Tranquilidade garantida.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a href="https://wa.me/5517992174138" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Phone className="w-5 h-5 mr-2" />
                Solicitar Instalação
              </Button>
            </a>
            <a href="https://ranchoecia.com.br" target="_blank" rel="noopener noreferrer">
              <Button size="lg" variant="outline" className="border-accent text-accent hover:bg-accent/10">
                Ver Hub Rancho & Cia
              </Button>
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 md:gap-8 mt-16 pt-8 border-t border-border">
            <div className="animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              <div className="text-3xl md:text-4xl font-bold text-accent">100%</div>
              <p className="text-sm md:text-base text-muted-foreground">Proteção</p>
            </div>
            <div className="animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              <div className="text-3xl md:text-4xl font-bold text-accent">24/7</div>
              <p className="text-sm md:text-base text-muted-foreground">Monitoramento</p>
            </div>
            <div className="animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
              <div className="text-3xl md:text-4xl font-bold text-accent">∞</div>
              <p className="text-sm md:text-base text-muted-foreground">Tranquilidade</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="sobre" className="py-20 md:py-32 bg-card">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="animate-slide-in-left">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-accent">O que é PROTEVE?</h2>
              <p className="text-lg text-muted-foreground mb-4">
                PROTEVE é um sistema inteligente de proteção contra surtos e variações de energia, desenvolvido pela Rancho & Cia para garantir a segurança de seus equipamentos eletrônicos e elétricos.
              </p>
              <p className="text-lg text-muted-foreground mb-4">
                Com tecnologia de ponta, PROTEVE monitora constantemente a qualidade da energia elétrica em sua residência, indústria ou estabelecimento, atuando instantaneamente para proteger seus equipamentos.
              </p>
              <p className="text-lg text-muted-foreground">
                Nossas soluções são confiáveis, eficientes e garantem a longevidade dos seus aparelhos eletrônicos.
              </p>
            </div>
            <div className="animate-slide-in-right">
              <Card className="p-8 bg-background border-border">
                <div className="space-y-4">
                  <div className="flex items-start gap-4">
                    <Shield className="w-8 h-8 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Proteção Completa</h3>
                      <p className="text-muted-foreground">Contra sobretensões, subtensões e variações bruscas</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <AlertTriangle className="w-8 h-8 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Detecção Automática</h3>
                      <p className="text-muted-foreground">Desligamento instantâneo em anomalias na rede</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <Zap className="w-8 h-8 text-accent flex-shrink-0 mt-1" />
                    <div>
                      <h3 className="font-semibold text-lg mb-2">Rearme Automático</h3>
                      <p className="text-muted-foreground">Retorna ao funcionamento após normalização</p>
                    </div>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 md:py-32 bg-background">
        <div className="container">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-accent">Como Protegemos Seus Equipamentos</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              PROTEVE utiliza tecnologia avançada para monitorar e proteger sua energia elétrica
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: AlertTriangle,
                title: "Proteção contra Surtos",
                description: "Detecta picos de tensão e desconecta automaticamente os circuitos",
                delay: "0.1s",
              },
              {
                icon: Zap,
                title: "Estabilização de Energia",
                description: "Mantém a tensão estável para funcionamento seguro dos equipamentos",
                delay: "0.2s",
              },
              {
                icon: Shield,
                title: "Isolamento de Cargas",
                description: "Isola circuitos afetados para proteger o resto da instalação",
                delay: "0.3s",
              },
            ].map((feature, idx) => (
              <Card
                key={idx}
                className="p-8 bg-card border-border hover:border-accent/50 transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: feature.delay }}
              >
                <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Applications Section */}
      <section id="aplicacoes" className="py-20 md:py-32 bg-card">
        <div className="container">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-accent">Aplicações</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              PROTEVE é ideal para diversos ambientes e tipos de instalação
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {[
            {
              icon: HomeIcon,
              title: "Residências",
              description: "Proteção completa para sua casa e seus equipamentos eletrônicos",
            },
            {
              icon: Building2,
              title: "Indústrias",
              description: "Proteção de maquinários e sistemas críticos em ambientes industriais",
            },
            {
              icon: Zap,
              title: "Estabelecimentos Comerciais",
              description: "Segurança para lojas, escritórios e centros comerciais",
            },
            {
              icon: AlertTriangle,
              title: "Áreas Rurais",
              description: "Proteção em propriedades rurais com sistemas de bombeamento",
            },
            ].map((app, idx) => (
              <Card
                key={idx}
                className="p-8 bg-background border-border hover:border-accent/50 transition-all duration-300 animate-fade-in-up"
                style={{ animationDelay: `${0.1 * (idx + 1)}s` }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <app.icon className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{app.title}</h3>
                    <p className="text-muted-foreground">{app.description}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 md:py-32 bg-background">
        <div className="container">
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-accent">Vantagens PROTEVE</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Benefícios que garantem a segurança e durabilidade dos seus equipamentos
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              "Proteção contra sobretensões e subtensões",
              "Ampliação da vida útil de equipamentos elétricos e eletrônicos",
              "Desligamento automático em anomalias na rede elétrica",
              "Rearme automático após a estabilização da corrente",
              "Isolamento de cargas em caso de surtos elétricos",
              "Redução de custos com manutenção corretiva e substituições",
            ].map((benefit, idx) => (
              <div
                key={idx}
                className="flex items-start gap-4 p-4 rounded-lg hover:bg-card transition-colors animate-fade-in-up"
                style={{ animationDelay: `${0.1 * (idx + 1)}s` }}
              >
                <div className="w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center flex-shrink-0 mt-1">
                  <div className="w-3 h-3 rounded-full bg-accent" />
                </div>
                <p className="text-lg">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contato" className="py-20 md:py-32 bg-card">
        <div className="container">
          <div className="max-w-2xl mx-auto text-center animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-accent">Entre em Contato</h2>
            <p className="text-lg text-muted-foreground mb-12">
              Solicite uma avaliação gratuita e conheça como PROTEVE pode proteger seus equipamentos
            </p>

            <div className="grid md:grid-cols-2 gap-8 mb-12">
              <Card className="p-8 bg-background border-border">
                <Phone className="w-12 h-12 text-accent mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">WhatsApp</h3>
                <a
                  href="https://wa.me/5517992174138"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-accent hover:text-accent/80 transition-colors text-lg"
                >
                  (17) 99217-4138
                </a>
              </Card>
              <Card className="p-8 bg-background border-border">
                <Mail className="w-12 h-12 text-accent mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Email</h3>
                <a
                  href="mailto:sac.proteve@proton.me"
                  className="text-accent hover:text-accent/80 transition-colors text-lg"
                >
                  sac.proteve@proton.me
                </a>
              </Card>
            </div>

            <a href="https://wa.me/5517992174138" target="_blank" rel="noopener noreferrer">
              <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground">
                <Phone className="w-5 h-5 mr-2" />
                Fale Conosco Agora
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-background border-t border-border py-12">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
                  <Zap className="w-5 h-5 text-accent-foreground" />
                </div>
                <span className="text-lg font-bold text-accent">PROTEVE</span>
              </div>
              <p className="text-muted-foreground">Proteção Inteligente contra Surtos e Variações de Energia</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Links Rápidos</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a href="#sobre" className="hover:text-accent transition-colors">
                    Sobre
                  </a>
                </li>
                <li>
                  <a href="#features" className="hover:text-accent transition-colors">
                    Proteção
                  </a>
                </li>
                <li>
                  <a href="#aplicacoes" className="hover:text-accent transition-colors">
                    Aplicações
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contato</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>
                  <a href="https://wa.me/5517992174138" target="_blank" rel="noopener noreferrer" className="hover:text-accent transition-colors">
                    (17) 99217-4138
                  </a>
                </li>
                <li>
                  <a href="mailto:sac.proteve@proton.me" className="hover:text-accent transition-colors">
                    sac.proteve@proton.me
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-muted-foreground">
            <p>&copy; 2025 PROTEVE by Rancho & Cia. Todos os direitos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
