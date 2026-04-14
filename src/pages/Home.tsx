import { motion } from "framer-motion";
import { Layout } from "@/components/Layout";
import { PAINS, FEATURES, BONUSES } from "@/lib/index";
import { IMAGES } from "@/assets/images";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Users,
  AlertTriangle,
  Calendar,
  Database,
  UserPlus,
  Network,
  Target,
  CheckSquare,
  CalendarDays,
  Package,
  TruckIcon,
  Video,
  ListChecks,
  ClipboardCheck,
  FileText,
  BarChart3,
  Cloud,
  Headphones,
  MessageCircle,
  ArrowRight
} from "lucide-react";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Users,
  AlertTriangle,
  Calendar,
  Database,
  UserPlus,
  Network,
  Target,
  CheckSquare,
  CalendarDays,
  Package,
  TruckIcon,
  Video,
  ListChecks,
  ClipboardCheck,
  FileText,
  BarChart3,
  Cloud,
  Headphones
};

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

export default function Home() {
  return (
    <Layout>
      <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src={IMAGES.DASHBOARD_3}
            alt="Dashboard"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-transparent to-background/70" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={staggerContainer}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.h1
              variants={fadeInUp}
              className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-secondary to-primary bg-clip-text text-transparent"
            >
              MKPolítico Gerenciador de Campanhas
            </motion.h1>
            
            <motion.p
              variants={fadeInUp}
              className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl mx-auto"
            >
              Transforme a gestão da sua campanha política com uma solução completa, intuitiva e em tempo real. Elimine o caos, maximize resultados.
            </motion.p>
            
            <motion.div variants={fadeInUp}>
              <Button
                size="lg"
                className="text-lg px-8 py-6 bg-gradient-to-r from-primary to-secondary hover:scale-105 transition-transform duration-200 shadow-lg"
                asChild
              >
                <a href="#contato">
                  Fale Conosco Agora
                  <ArrowRight className="ml-2 h-5 w-5" />
                </a>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section id="dores" className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Enfrentando as Dores</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Uma campanha mal organizada não só coloca em risco o sucesso eleitoral, mas também pode afetar gravemente a saúde emocional, física e financeira de toda a equipe.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 gap-8 max-w-6xl mx-auto"
          >
            {PAINS.map((pain) => {
              const Icon = iconMap[pain.icon];
              return (
                <motion.div key={pain.id} variants={fadeInUp}>
                  <Card className="h-full hover:shadow-xl transition-shadow duration-300 border-2">
                    <CardHeader>
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-destructive/20 to-destructive/10 flex items-center justify-center mb-4">
                        {Icon && <Icon className="h-8 w-8 text-destructive" />}
                      </div>
                      <CardTitle className="text-2xl">{pain.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-base leading-relaxed">
                        {pain.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <section id="funcionalidades" className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Funcionalidades Completas</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Uma ferramenta capaz de manter o candidato e toda sua equipe informada e organizada em tempo real.
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto"
          >
            {FEATURES.map((feature) => {
              const Icon = iconMap[feature.icon];
              return (
                <motion.div key={feature.id} variants={fadeInUp}>
                  <Card className="h-full hover:shadow-lg transition-all duration-300 hover:scale-[1.02] border">
                    <CardHeader>
                      <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-primary/20 to-secondary/20 flex items-center justify-center mb-3">
                        {Icon && <Icon className="h-7 w-7 text-primary" />}
                      </div>
                      <CardTitle className="text-lg">{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-sm leading-relaxed">
                        {feature.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <section id="historia" className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={fadeInUp}
              >
                <img
                  src={IMAGES.TEAM_2}
                  alt="Nossa Equipe"
                  className="rounded-3xl shadow-2xl w-full h-auto"
                />
              </motion.div>

              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-100px" }}
                variants={staggerContainer}
              >
                <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-bold mb-6">
                  Nossa História
                </motion.h2>
                
                <motion.p variants={fadeInUp} className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  Com 20 anos de experiência no mercado, já vimos muitas revoluções incríveis na área de Tecnologia da Informação. Apesar de todo o avanço tecnológico com computadores pessoais, smartphones e gadgets, muita gente ainda tem dificuldade em usar ferramentas tecnológicas e até medo de fazer algo errado.
                </motion.p>

                <motion.div variants={fadeInUp} className="bg-primary/10 border-l-4 border-primary p-6 rounded-r-2xl mb-6">
                  <p className="text-xl font-semibold italic text-primary">
                    "Tudo é possível na informática. Só é necessário um bom planejamento, tempo e dinheiro!"
                  </p>
                </motion.div>

                <motion.p variants={fadeInUp} className="text-lg text-muted-foreground mb-6 leading-relaxed">
                  Para nós, desenvolvimento é mais do que ficar em frente ao computador criando um produto genérico. É entender a necessidade do cliente e buscar a solução mais simples e eficaz para resolver seu problema.
                </motion.p>

                <motion.p variants={fadeInUp} className="text-lg text-muted-foreground leading-relaxed">
                  Nossa experiência no serviço público nos deu a habilidade de criar soluções que mitigam a burocracia, economizam tempo e evitam desperdício desnecessário de recursos, sempre com o objetivo de oferecer eficiência e resultados excepcionais.
                </motion.p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <section id="bonus" className="py-24">
        <div className="container mx-auto px-4">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeInUp}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Bônus Exclusivo</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Além de todas as funcionalidades incríveis, você recebe gratuitamente:
            </p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto"
          >
            {BONUSES.map((bonus) => {
              const Icon = iconMap[bonus.icon];
              return (
                <motion.div key={bonus.id} variants={fadeInUp}>
                  <Card className="h-full hover:shadow-2xl transition-all duration-300 hover:scale-105 bg-gradient-to-br from-accent/5 to-secondary/5 border-2 border-accent/20">
                    <CardHeader>
                      <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-accent to-secondary flex items-center justify-center mb-4 mx-auto">
                        {Icon && <Icon className="h-8 w-8 text-white" />}
                      </div>
                      <CardTitle className="text-2xl text-center">{bonus.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <CardDescription className="text-base leading-relaxed text-center">
                        {bonus.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>

      <section id="contato" className="py-24 bg-gradient-to-br from-primary via-primary/90 to-secondary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.1),transparent_50%)]" />
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.h2 variants={fadeInUp} className="text-4xl md:text-5xl font-bold mb-6 text-white">
              Pronto para Transformar sua Campanha?
            </motion.h2>
            
            <motion.p variants={fadeInUp} className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
              Vamos conversar sobre a sua campanha política e como o MKPolítico pode ajudar você a alcançar o sucesso.
            </motion.p>
            
            <motion.div variants={fadeInUp}>
              <Button
                size="lg"
                className="text-lg px-8 py-6 bg-white text-primary hover:bg-white/90 hover:scale-105 transition-all duration-200 shadow-2xl"
                asChild
              >
                <a href="https://wa.me/" target="_blank" rel="noopener noreferrer">
                  <MessageCircle className="mr-2 h-5 w-5" />
                  Fale Conosco no WhatsApp
                </a>
              </Button>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </Layout>
  );
}