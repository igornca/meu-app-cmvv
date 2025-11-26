"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { 
  CheckCircle2, 
  AlertCircle, 
  TrendingUp, 
  Users, 
  GraduationCap, 
  BarChart3,
  Sparkles,
  ArrowRight,
  Compass
} from 'lucide-react';
import Image from 'next/image';

interface Question {
  id: number;
  question: string;
  options: string[];
  cutucada: string;
}

const questions: Question[] = [
  {
    id: 1,
    question: "Você sabe exatamente qual é o CMV (custo real) dos seus pratos hoje?",
    options: ["Sim", "Mais ou menos", "Não faço ideia"],
    cutucada: "A maioria dos negócios quebra por não saber esse número."
  },
  {
    id: 2,
    question: "Você tem clareza de quanto realmente lucrou no último mês?",
    options: ["Sim", "Acho que sim", "Não, só vejo dinheiro entrando e saindo"],
    cutucada: "Lucro não é o dinheiro que sobra na conta. Sem controle, você está dirigindo no escuro."
  },
  {
    id: 3,
    question: "Você já descobriu tarde demais que um prato dava prejuízo?",
    options: ["Sim, várias vezes", "Uma ou duas vezes", "Nunca aconteceu"],
    cutucada: "Um prato deficitário pode matar um cardápio inteiro."
  },
  {
    id: 4,
    question: "Você compara seus custos com outros negócios do setor?",
    options: ["Sim", "Às vezes", "Não tenho como comparar"],
    cutucada: "Quem não troca experiências, repete os mesmos erros."
  },
  {
    id: 5,
    question: "Você acredita que poderia estar vendendo seus pratos por um preço melhor?",
    options: ["Sim", "Talvez", "Não sei"],
    cutucada: "A maioria dos restaurantes cobra menos do que deveria — por falta de dados."
  },
  {
    id: 6,
    question: "Você já perdeu dinheiro por falta de controle de estoque ou desperdício?",
    options: ["Sim", "Às vezes", "Não sei dizer"],
    cutucada: "Desperdício é lucro indo para o lixo."
  },
  {
    id: 7,
    question: "Você tem acesso a uma comunidade de profissionais para tirar dúvidas e evoluir?",
    options: ["Sim", "Apenas grupos informais", "Não"],
    cutucada: "Crescer sozinho é mais difícil e mais caro."
  },
  {
    id: 8,
    question: "Você faz cursos regularmente para evoluir sua gestão gastronômica?",
    options: ["Sim", "Às vezes", "Não"],
    cutucada: "Conhecimento economiza dinheiro. Ignorância custa caro."
  },
  {
    id: 9,
    question: "Você se sente 100% no controle do seu negócio hoje?",
    options: ["Sim", "Parcialmente", "Não"],
    cutucada: "Quem não controla, é controlado."
  }
];

export default function QuizPage() {
  const router = useRouter();
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [selectedAnswer, setSelectedAnswer] = useState<string>("");
  const [showResult, setShowResult] = useState(false);
  const [showCutucada, setShowCutucada] = useState(false);

  const progress = ((currentQuestion + 1) / questions.length) * 100;

  const handleNext = () => {
    if (!selectedAnswer) return;

    setAnswers([...answers, selectedAnswer]);
    setShowCutucada(true);

    setTimeout(() => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
        setSelectedAnswer("");
        setShowCutucada(false);
      } else {
        setShowResult(true);
      }
    }, 2500);
  };

  const handleCheckout = () => {
    window.location.href = "https://checkout.keoto.com/8011992e-4c8a-4e61-a868-6dcdf8b71d69";
  };

  const handleTour = () => {
    router.push('/welcome');
  };

  if (showResult) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0A2E36] via-[#1A1A1A] to-[#0A2E36] flex items-center justify-center p-4">
        <Card className="max-w-3xl w-full bg-white/95 backdrop-blur-sm shadow-2xl border-2 border-[#4ECDC4]/30">
          <CardHeader className="text-center space-y-4 pb-8">
            <div className="flex justify-center">
              <div className="bg-gradient-to-br from-[#4ECDC4] to-[#0A2E36] p-4 rounded-full">
                <Sparkles className="w-12 h-12 text-white" />
              </div>
            </div>
            <CardTitle className="text-3xl md:text-4xl font-bold text-[#0A2E36]">
              ✨ Seu diagnóstico está pronto!
            </CardTitle>
            <CardDescription className="text-lg text-gray-700">
              Com base nas suas respostas, percebemos que ainda existem pontos importantes que podem estar tirando o seu lucro, sua segurança e sua evolução no mercado gastronômico.
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-8">
            <div className="bg-gradient-to-br from-[#0A2E36] to-[#1A1A1A] rounded-2xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-6 text-center">
                E é exatamente por isso que existe o GastroHub.
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <BarChart3 className="w-6 h-6 text-[#4ECDC4] flex-shrink-0 mt-1" />
                  <p className="text-gray-100">
                    <strong className="text-[#4ECDC4]">Gestão inteligente</strong> (CMV, DRE, fluxo de caixa, precificação)
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <GraduationCap className="w-6 h-6 text-[#4ECDC4] flex-shrink-0 mt-1" />
                  <p className="text-gray-100">
                    <strong className="text-[#4ECDC4]">Cursos práticos</strong> com especialistas
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <Users className="w-6 h-6 text-[#4ECDC4] flex-shrink-0 mt-1" />
                  <p className="text-gray-100">
                    <strong className="text-[#4ECDC4]">Uma comunidade inteira</strong> para trocar experiências
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <TrendingUp className="w-6 h-6 text-[#4ECDC4] flex-shrink-0 mt-1" />
                  <p className="text-gray-100">
                    <strong className="text-[#4ECDC4]">Ferramentas que aumentam</strong> seu lucro e reduzem custos
                  </p>
                </div>

                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-[#4ECDC4] flex-shrink-0 mt-1" />
                  <p className="text-gray-100">
                    <strong className="text-[#4ECDC4]">Networking real</strong> com quem vive de gastronomia
                  </p>
                </div>
              </div>
            </div>

            <div className="text-center space-y-4">
              <p className="text-lg text-gray-700 font-medium">
                Agora você pode seguir para concluir sua assinatura e liberar o acesso a tudo isso.
              </p>
              
              <div className="bg-gradient-to-r from-[#4ECDC4]/10 to-[#0A2E36]/10 rounded-xl p-6 border-2 border-[#4ECDC4]/30">
                <p className="text-2xl font-bold text-[#0A2E36] mb-2">
                  👉 Ative sua conta por R$29,90/mês
                </p>
                <p className="text-gray-600">
                  e transforme sua gestão gastronômica
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                <Button
                  onClick={handleCheckout}
                  size="lg"
                  className="bg-gradient-to-r from-[#4ECDC4] to-[#0A2E36] hover:from-[#3db8af] hover:to-[#082329] text-white font-bold text-lg px-8 py-6 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
                >
                  <CheckCircle2 className="w-5 h-5 mr-2" />
                  ATIVAR MINHA CONTA
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>

                <Button
                  onClick={handleTour}
                  size="lg"
                  variant="outline"
                  className="border-2 border-[#0A2E36] text-[#0A2E36] hover:bg-[#0A2E36] hover:text-white font-bold text-lg px-8 py-6 transition-all duration-300 hover:scale-105"
                >
                  <Compass className="w-5 h-5 mr-2" />
                  TOUR PELO APP
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A2E36] via-[#1A1A1A] to-[#0A2E36] flex items-center justify-center p-4">
      <Card className="max-w-2xl w-full bg-white/95 backdrop-blur-sm shadow-2xl border-2 border-[#4ECDC4]/30">
        <CardHeader className="space-y-4">
          <div className="flex items-center justify-center mb-4">
            <Image 
              src="https://k6hrqrxuu8obbfwn.public.blob.vercel-storage.com/temp/1032e501-02dd-43cd-a785-e48b27a27255.png" 
              alt="GastroHub Logo" 
              width={80}
              height={80}
              className="w-20 h-20 object-contain"
            />
          </div>
          
          <div className="space-y-2">
            <CardTitle className="text-2xl md:text-3xl font-bold text-center text-[#0A2E36]">
              Diagnóstico Gastronômico
            </CardTitle>
            <CardDescription className="text-center text-gray-600 text-base">
              Descubra os pontos que podem estar afetando seu lucro
            </CardDescription>
          </div>

          <div className="space-y-2">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Pergunta {currentQuestion + 1} de {questions.length}</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2 bg-gray-200">
              <div 
                className="h-full bg-gradient-to-r from-[#4ECDC4] to-[#0A2E36] transition-all duration-500"
                style={{ width: `${progress}%` }}
              />
            </Progress>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {!showCutucada ? (
            <>
              <div className="bg-gradient-to-br from-[#0A2E36] to-[#1A1A1A] rounded-xl p-6 text-white">
                <h3 className="text-xl font-semibold mb-4">
                  {questions[currentQuestion].question}
                </h3>
              </div>

              <RadioGroup value={selectedAnswer} onValueChange={setSelectedAnswer}>
                <div className="space-y-3">
                  {questions[currentQuestion].options.map((option, index) => (
                    <div
                      key={index}
                      className={`flex items-center space-x-3 p-4 rounded-lg border-2 transition-all cursor-pointer hover:border-[#4ECDC4] hover:bg-[#4ECDC4]/5 ${
                        selectedAnswer === option
                          ? 'border-[#4ECDC4] bg-[#4ECDC4]/10'
                          : 'border-gray-200'
                      }`}
                      onClick={() => setSelectedAnswer(option)}
                    >
                      <RadioGroupItem value={option} id={`option-${index}`} />
                      <Label
                        htmlFor={`option-${index}`}
                        className="flex-1 cursor-pointer text-base font-medium text-gray-700"
                      >
                        {option}
                      </Label>
                    </div>
                  ))}
                </div>
              </RadioGroup>

              <Button
                onClick={handleNext}
                disabled={!selectedAnswer}
                size="lg"
                className="w-full bg-gradient-to-r from-[#4ECDC4] to-[#0A2E36] hover:from-[#3db8af] hover:to-[#082329] text-white font-bold text-lg py-6 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl transition-all duration-300"
              >
                {currentQuestion < questions.length - 1 ? 'Próxima Pergunta' : 'Ver Diagnóstico'}
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </>
          ) : (
            <div className="bg-gradient-to-br from-orange-50 to-red-50 border-2 border-orange-300 rounded-xl p-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-6 h-6 text-orange-600 flex-shrink-0 mt-1" />
                <div>
                  <p className="text-lg font-semibold text-orange-900 mb-2">
                    💡 Reflexão importante:
                  </p>
                  <p className="text-orange-800 text-base leading-relaxed">
                    {questions[currentQuestion].cutucada}
                  </p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
