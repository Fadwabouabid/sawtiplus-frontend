import { Users, Target, Zap } from 'lucide-react';

export const About = () => {
  return (
    <div className="min-h-screen pt-16">
      <section className="relative overflow-hidden bg-gradient-to-br from-violet via-lavender to-aqua py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl font-bold text-white mb-6 drop-shadow-lg">
            À Propos de VoiceAI
          </h1>
          <p className="text-xl text-white/90 max-w-3xl mx-auto">
            Nous révolutionnons la façon dont vous interagissez avec vos contenus audio et vidéo
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-violet to-magenta bg-clip-text text-transparent">
              Notre Mission
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              VoiceAI a été créé avec une vision claire : rendre l'intelligence artificielle accessible à tous pour transformer les contenus multimédia en insights exploitables. Nous croyons que chaque mot compte et mérite d'être compris dans toute sa profondeur.
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Notre plateforme combine les technologies les plus avancées en matière de traitement du langage naturel pour offrir une expérience unique et intuitive.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-turquoise to-aqua flex items-center justify-center mx-auto mb-6">
                <Target className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-violet">Précision</h3>
              <p className="text-gray-600">
                Des résultats d'une exactitude remarquable grâce aux modèles IA de pointe
              </p>
            </div>

            <div className="text-center p-8">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-lavender to-violet flex items-center justify-center mx-auto mb-6">
                <Zap className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-violet">Rapidité</h3>
              <p className="text-gray-600">
                Obtenez vos résultats en quelques instants, quelle que soit la taille de vos fichiers
              </p>
            </div>

            <div className="text-center p-8">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-violet to-magenta flex items-center justify-center mx-auto mb-6">
                <Users className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-violet">Simplicité</h3>
              <p className="text-gray-600">
                Une interface intuitive conçue pour que chacun puisse exploiter la puissance de l'IA
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gradient-to-br from-turquoise/20 to-lavender/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold mb-8 text-center bg-gradient-to-r from-violet to-magenta bg-clip-text text-transparent">
            Notre Technologie
          </h2>
          <div className="space-y-6 text-lg text-gray-700">
            <p className="leading-relaxed">
              <span className="font-bold text-violet">Whisper</span> : Le modèle de transcription audio le plus performant, capable de comprendre et transcrire dans de nombreuses langues avec une précision exceptionnelle.
            </p>
            <p className="leading-relaxed">
              <span className="font-bold text-violet">Ollama3</span> : Une technologie d'analyse sémantique qui révèle les nuances et les significations cachées dans vos textes.
            </p>
            <p className="leading-relaxed">
              <span className="font-bold text-violet">OpenAI</span> : Des algorithmes de pointe pour générer des résumés pertinents qui capturent l'essence de vos contenus.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};
