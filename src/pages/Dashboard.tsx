import { useNavigate } from 'react-router-dom';
import { Mic, Brain, FileText } from 'lucide-react';

export const Dashboard = () => {
  const navigate = useNavigate();

  const features = [
    {
      id: 'transcription',
      title: 'Transcription',
      description: 'Convertissez vos fichiers audio et vidéo en texte avec le modèle Whisper',
      icon: Mic,
      gradient: 'from-turquoise to-aqua',
      path: '/transcription',
    },
    {
      id: 'semantic',
      title: 'Analyse Sémantique',
      description: 'Analysez le sens profond de vos textes avec Ollama3',
      icon: Brain,
      gradient: 'from-lavender to-violet',
      path: '/semantic-analysis',
    },
    {
      id: 'summary',
      title: 'Résumé Intelligent',
      description: 'Générez des résumés concis avec OpenAI',
      icon: FileText,
      gradient: 'from-violet to-magenta',
      path: '/summary',
    },
  ];

  return (
    <div className="min-h-screen pt-16 bg-gradient-to-br from-aqua/20 to-lavender/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-violet to-magenta bg-clip-text text-transparent">
            Tableau de Bord
          </h1>
          <p className="text-xl text-gray-700">
            Choisissez une fonctionnalité pour commencer
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <button
                key={feature.id}
                onClick={() => navigate(feature.path)}
                className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all transform hover:scale-105 border-2 border-transparent hover:border-violet/20"
              >
                <div
                  className={`w-20 h-20 rounded-full bg-gradient-to-br ${feature.gradient} flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform`}
                >
                  <Icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4 text-violet">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
                <div
                  className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${feature.gradient} rounded-b-2xl transform scale-x-0 group-hover:scale-x-100 transition-transform`}
                />
              </button>
            );
          })}
        </div>

        <div className="mt-16 bg-white rounded-2xl p-8 shadow-lg">
          <h2 className="text-2xl font-bold mb-6 bg-gradient-to-r from-violet to-magenta bg-clip-text text-transparent">
            Comment ça marche ?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-turquoise text-white font-bold text-xl flex items-center justify-center mx-auto mb-4">
                1
              </div>
              <h3 className="font-bold text-lg mb-2 text-violet">Choisissez</h3>
              <p className="text-gray-600 text-sm">
                Sélectionnez la fonctionnalité qui correspond à vos besoins
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-lavender text-white font-bold text-xl flex items-center justify-center mx-auto mb-4">
                2
              </div>
              <h3 className="font-bold text-lg mb-2 text-violet">Uploadez</h3>
              <p className="text-gray-600 text-sm">
                Téléchargez votre fichier audio, vidéo ou texte
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-magenta text-white font-bold text-xl flex items-center justify-center mx-auto mb-4">
                3
              </div>
              <h3 className="font-bold text-lg mb-2 text-violet">Analysez</h3>
              <p className="text-gray-600 text-sm">
                Obtenez vos résultats instantanément grâce à l'IA
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
