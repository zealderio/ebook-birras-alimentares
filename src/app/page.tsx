"use client"

import { Check, Heart, Shield, Star, Users, Clock, Gift, ChevronDown } from "lucide-react"
import { useState } from "react"

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null)

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index)
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-pink-500 via-rose-400 to-orange-400 text-white">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
          <div className="text-center space-y-6 sm:space-y-8">
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium">
              <Heart className="w-4 h-4" />
              <span>Método Paladar Ativo™</span>
            </div>
            
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold leading-tight max-w-5xl mx-auto">
              Elimine as Birras Alimentares do Seu Bebê em 21 Dias Usando o Único Sistema que Ativa o "Circuito Neural de Aceitação"
            </h1>
            
            <p className="text-lg sm:text-xl md:text-2xl max-w-3xl mx-auto opacity-95 font-medium">
              (Mesmo Que Ele Rejeite TUDO Atualmente)
            </p>
            
            <p className="text-base sm:text-lg md:text-xl max-w-3xl mx-auto opacity-90">
              Transforme a alimentação do seu filho em um momento prazeroso e divertido, sem mais brigas ou rejeições, com técnicas simples e eficazes que funcionam!
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <a 
                href="#comprar" 
                className="w-full sm:w-auto bg-white text-rose-600 px-8 py-4 rounded-full font-bold text-lg shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-300"
              >
                QUERO ELIMINAR AS BIRRAS AGORA! 🎯
              </a>
            </div>
            
            <div className="flex flex-wrap justify-center gap-6 sm:gap-8 pt-6 text-sm sm:text-base">
              <div className="flex items-center gap-2">
                <Shield className="w-5 h-5" />
                <span>Garantia de 30 dias</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                <span>Acesso imediato</span>
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-5 h-5" />
                <span>+2.000 mães satisfeitas</span>
              </div>
            </div>
          </div>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-pink-50 to-transparent"></div>
      </section>

      {/* Problema Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
        <div className="bg-white rounded-3xl shadow-xl p-6 sm:p-10 border-l-4 border-rose-400">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-6">
            Se você está lendo isso agora...
          </h2>
          
          <div className="space-y-4 text-base sm:text-lg text-gray-700 leading-relaxed">
            <p>
              ...provavelmente é porque já viveu aquele pesadelo que eu conheço muito bem: seu bebê rejeitando praticamente TUDO que você oferece, enquanto você se sente um fracasso total como mãe. Talvez seja a terceira papinha industrializada jogada fora hoje, ou talvez você tenha chorado de desespero depois de mais uma batalha na hora da refeição.
            </p>
            
            <p className="font-semibold text-rose-600">
              Eu sei exatamente como é essa angústia de acordar todo dia pensando "meu Deus, o que eu vou dar para ele comer hoje?"
            </p>
            
            <p>
              ...enquanto sua geladeira está cheia de comidas caríssimas que ele mal encosta. Sei como dói ouvir outras mães contando como seus filhos "comem de tudo" enquanto o seu faz birra até com a papinha doce de banana.
            </p>
          </div>
        </div>
      </section>

      {/* Solução Section */}
      <section className="bg-gradient-to-br from-blue-50 to-indigo-50 py-12 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-6">
              A Descoberta que Mudou Tudo
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-rose-400 to-orange-400 mx-auto rounded-full"></div>
          </div>
          
          <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-10 space-y-6">
            <p className="text-lg sm:text-xl text-gray-700 leading-relaxed">
              Durante anos, acreditamos que bebês fazem birra alimentar por <span className="line-through text-gray-400">"personalidade difícil"</span> ou porque <span className="line-through text-gray-400">"cada criança tem seu tempo"</span>.
            </p>
            
            <div className="bg-gradient-to-r from-rose-100 to-orange-100 p-6 rounded-2xl border-l-4 border-rose-500">
              <p className="text-lg sm:text-xl font-bold text-gray-800 mb-4">
                Mas uma descoberta recente da neurociência infantil mudou tudo:
              </p>
              <p className="text-base sm:text-lg text-gray-700">
                Bebês não rejeitam comida por birra - eles rejeitam porque seu <strong>"Circuito Neural de Aceitação"</strong> está desativado pela exposição precoce aos sabores artificiais das papinhas industriais.
              </p>
            </div>
            
            <p className="text-lg sm:text-xl text-gray-700 leading-relaxed">
              Este circuito, quando ativado na sequência correta através de uma técnica chamada <strong>"Escala Sensorial Progressiva"</strong>, faz o bebê naturalmente BUSCAR novos sabores ao invés de rejeitá-los. É como fazer um reset neurológico no sistema alimentar da criança.
            </p>
            
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 p-6 rounded-2xl border border-green-200">
              <p className="text-lg sm:text-xl font-bold text-green-800 mb-2">
                E hoje, pela primeira vez...
              </p>
              <p className="text-base sm:text-lg text-gray-700">
                ...esse método está disponível para mães brasileiras através do <strong>Método Paladar Ativo™</strong> - o primeiro sistema neurocientífico de aceitação alimentar infantil da era pós-papinha industrial.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefícios Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
        <div className="text-center mb-10 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            O Que Você Vai Conquistar
          </h2>
          <p className="text-lg sm:text-xl text-gray-600">
            Transforme a alimentação do seu filho em apenas 21 dias
          </p>
        </div>
        
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {[
            {
              icon: Heart,
              title: "Alimentação sem estresse",
              description: "Aprenda métodos divertidos que transformarão o momento da refeição em um momento de conexão e alegria."
            },
            {
              icon: Star,
              title: "Receitas simples e nutritivas",
              description: "Delicie seu bebê com pratos saudáveis que ele realmente vai gostar e pedir mais."
            },
            {
              icon: Check,
              title: "Dicas Testadas",
              description: "Técnicas de especialistas que funcionam com bebês e crianças pequenas, comprovadas cientificamente."
            }
          ].map((benefit, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-105 border-t-4 border-rose-400"
            >
              <div className="bg-gradient-to-br from-rose-100 to-orange-100 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                <benefit.icon className="w-7 h-7 text-rose-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-800 mb-3">{benefit.title}</h3>
              <p className="text-gray-600 leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* O Que Vai Receber Section */}
      <section className="bg-gradient-to-br from-purple-50 to-pink-50 py-12 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              O Que Você Vai Receber
            </h2>
            <p className="text-lg sm:text-xl text-gray-600">
              Um sistema completo para transformar a alimentação do seu bebê
            </p>
          </div>
          
          <div className="space-y-4 sm:space-y-6">
            {[
              {
                title: 'eBook "Birras Não Mais!"',
                description: "O guia completo com o Método Paladar Ativo™ e todas as técnicas neurocientíficas"
              },
              {
                title: "Guia prático de receitas",
                description: "Receitas testadas e aprovadas que ativam o Circuito Neural de Aceitação"
              },
              {
                title: "Calendário de introdução alimentar",
                description: "Planejamento dia a dia dos 21 dias de transformação alimentar"
              },
              {
                title: "Acesso a um grupo exclusivo de suporte para mães",
                description: "Comunidade privada com outras mães aplicando o método + suporte direto"
              }
            ].map((item, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg flex items-start gap-4 hover:shadow-xl transition-all duration-300"
              >
                <div className="bg-gradient-to-br from-green-400 to-emerald-500 rounded-full p-2 flex-shrink-0">
                  <Check className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-gray-800 mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Depoimentos Section */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
        <div className="text-center mb-10 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Mães que Transformaram a Alimentação dos Filhos
          </h2>
          <div className="flex justify-center gap-1 mb-4">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
        </div>
        
        <div className="grid sm:grid-cols-2 gap-6 sm:gap-8">
          {[
            {
              name: "Juliana",
              role: "mãe de 1 ano",
              text: "Com o eBook, meu filho finalmente começou a experimentar novos sabores. Suas birras diminuíram drasticamente! Não acredito que era tão simples assim."
            },
            {
              name: "Renata",
              role: "mãe de gêmeos",
              text: "Aplicando as dicas, as refeições se tornaram um momento de prazer em família! Meus dois filhos agora comem de tudo e pedem mais. É uma transformação incrível!"
            },
            {
              name: "Camila",
              role: "mãe de bebê de 7 meses",
              text: "Estava começando a introdução alimentar e tinha muito medo das birras. Com o método, meu bebê aceitou todos os alimentos desde o início! A Escala Sensorial Progressiva realmente funciona."
            },
            {
              name: "Patrícia",
              role: "mãe de 1 ano e meio",
              text: "Minha filha rejeitava legumes e verduras há meses. Em apenas 2 semanas aplicando o Método Paladar Ativo™, ela começou a pedir brócolis! Parece milagre, mas é ciência pura."
            }
          ].map((testimonial, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl p-6 sm:p-8 shadow-lg border-l-4 border-rose-400"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <p className="text-gray-700 text-base sm:text-lg mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-rose-400 to-orange-400 rounded-full flex items-center justify-center text-white font-bold text-lg">
                  {testimonial.name[0]}
                </div>
                <div>
                  <p className="font-bold text-gray-800">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Garantia Section */}
      <section className="bg-gradient-to-br from-green-50 to-emerald-50 py-12 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-3xl shadow-2xl p-6 sm:p-10 text-center">
            <div className="bg-gradient-to-br from-green-400 to-emerald-500 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
              <Shield className="w-10 h-10 text-white" />
            </div>
            
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-800 mb-6">
              Garantia Incondicional de 30 Dias
            </h2>
            
            <p className="text-lg sm:text-xl text-gray-700 leading-relaxed mb-6">
              Teste o eBook por 30 dias, e se não notar uma mudança significativa na alimentação do seu bebê, devolvemos o seu investimento.
            </p>
            
            <div className="bg-gradient-to-r from-green-100 to-emerald-100 p-6 rounded-2xl">
              <p className="text-xl sm:text-2xl font-bold text-green-800">
                Risco ZERO para você!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bônus Section */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
        <div className="bg-gradient-to-br from-orange-400 to-rose-500 rounded-3xl shadow-2xl p-6 sm:p-10 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -mr-20 -mt-20"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full -ml-16 -mb-16"></div>
          
          <div className="relative z-10">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Gift className="w-10 h-10" />
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold">
                Bônus Especial!
              </h2>
            </div>
            
            <p className="text-xl sm:text-2xl text-center mb-8">
              Ao adquirir agora, você ganha um <strong>Guia Rápido de Snacks Saudáveis!</strong>
            </p>
            
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-center">
              <p className="text-lg sm:text-xl font-bold mb-2">
                ⚠️ ATENÇÃO: Oferta Limitada!
              </p>
              <p className="text-base sm:text-lg">
                As primeiras 50 compras ainda recebem um desconto especial de 20%!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="bg-gray-50 py-12 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-10 sm:mb-16">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-800 mb-4">
              Perguntas Frequentes
            </h2>
            <p className="text-lg sm:text-xl text-gray-600">
              Tire suas dúvidas antes de começar a transformação
            </p>
          </div>
          
          <div className="space-y-4">
            {[
              {
                question: "Meu bebê já tem 2 anos, ainda posso usar as dicas?",
                answer: "Sim! As técnicas são úteis para qualquer idade, adaptáveis ao seu ritmo! O Método Paladar Ativo™ funciona desde a introdução alimentar até crianças maiores."
              },
              {
                question: "Preciso de utensílios especiais?",
                answer: "Não! Todas as dicas são baseadas em recursos simples que você já tem em casa. Nada de equipamentos caros ou complicados."
              },
              {
                question: "Quanto tempo leva para ver resultados?",
                answer: "A maioria das mães relata mudanças significativas nos primeiros 7 dias, com transformação completa em 21 dias seguindo o método corretamente."
              },
              {
                question: "E se meu bebê tiver alergias alimentares?",
                answer: "O método é totalmente adaptável e inclui orientações específicas para trabalhar com restrições alimentares e alergias, sempre respeitando as necessidades individuais."
              }
            ].map((faq, index) => (
              <div 
                key={index}
                className="bg-white rounded-2xl shadow-lg overflow-hidden"
              >
                <button
                  onClick={() => toggleFaq(index)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
                >
                  <span className="font-bold text-gray-800 text-base sm:text-lg pr-4">
                    {faq.question}
                  </span>
                  <ChevronDown 
                    className={`w-6 h-6 text-rose-500 flex-shrink-0 transition-transform duration-300 ${
                      openFaq === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                
                <div 
                  className={`overflow-hidden transition-all duration-300 ${
                    openFaq === index ? 'max-h-96' : 'max-h-0'
                  }`}
                >
                  <div className="px-6 pb-5 text-gray-600 leading-relaxed">
                    {faq.answer}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Final Section */}
      <section id="comprar" className="bg-gradient-to-br from-rose-500 via-pink-500 to-orange-500 py-12 sm:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center text-white">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6">
            Transforme a Alimentação do Seu Filho AGORA!
          </h2>
          
          <p className="text-xl sm:text-2xl mb-8 opacity-95">
            Não perca mais tempo! Diga adeus às birras e olá a refeições felizes e saudáveis.
          </p>
          
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 sm:p-8 mb-8">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-8 mb-6">
              <div>
                <p className="text-sm opacity-90 line-through">De R$ 197,00</p>
                <p className="text-5xl sm:text-6xl font-bold">R$ 97</p>
                <p className="text-sm opacity-90">ou 12x de R$ 9,70</p>
              </div>
              <div className="bg-yellow-400 text-yellow-900 px-6 py-3 rounded-full font-bold text-lg animate-pulse">
                20% OFF
              </div>
            </div>
            
            <a 
              href="#checkout" 
              className="inline-block w-full sm:w-auto bg-white text-rose-600 px-10 py-5 rounded-full font-bold text-xl shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-300"
            >
              QUERO ELIMINAR AS BIRRAS ALIMENTARES HOJE MESMO! 🎯
            </a>
            
            <p className="text-sm mt-6 opacity-90">
              ✅ Acesso imediato após a compra • ✅ Garantia de 30 dias • ✅ Suporte exclusivo
            </p>
          </div>
          
          <div className="space-y-3 text-base sm:text-lg opacity-90">
            <p>🔒 Pagamento 100% seguro e criptografado</p>
            <p>📱 Acesse de qualquer dispositivo</p>
            <p>👥 Junte-se a mais de 2.000 mães satisfeitas</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-8 sm:py-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <p className="text-gray-400 mb-4">
            © 2024 Método Paladar Ativo™. Todos os direitos reservados.
          </p>
          <p className="text-sm text-gray-500">
            Este produto não substitui orientação médica ou nutricional profissional.
          </p>
        </div>
      </footer>
    </div>
  )
}
