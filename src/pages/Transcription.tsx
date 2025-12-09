import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Mic,
  Upload,
  FileAudio,
  Video,
  ArrowLeft,
  Loader2,
  Download
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { supabase } from '../lib/supabase';

export const Transcription = () => {
  const [file, setFile] = useState<File | null>(null);
  const [processing, setProcessing] = useState(false);
  const [result, setResult] = useState("");
  const [model, setModel] = useState<"vosk" | "whisper">("vosk"); // 🔥 AJOUT
  const fileInputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();
  const { user } = useAuth();

  // ===============================
  // 1) Sélection du fichier
  // ===============================
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
      setResult("");
    }
  };

  // ===============================
  // 2) Processus → Whisper OU Vosk
  // ===============================
  const handleProcess = async () => {
    if (!file || !user) return;

    setProcessing(true);

    try {
      // Enregistrer la session
      const session = await supabase
        .from('analysis_sessions')
        .insert([
          {
            user_id: user.id,
            session_type: "transcription",
            input_file_url: file.name,
            status: "processing",
          }
        ])
        .select()
        .single();

      // Préparer FormData
      const formData = new FormData();
      formData.append("audio", file);

      // 🔥 URL dynamique : Vosk ou Whisper
      const endpoint =
        model === "vosk"
          ? "http://127.0.0.1:8000/api/transcribe/vosk/"
          : "http://127.0.0.1:8000/api/transcribe/whisper/";

      const response = await fetch(endpoint, {
        method: "POST",
        body: formData,
      });

      if (!response.ok) throw new Error("Erreur serveur !");

      const data = await response.json();

      const transcription = data.text || "Aucun texte détecté.";
      setResult(transcription);

      // Mise à jour Supabase
      if (session.data) {
        await supabase
          .from('analysis_sessions')
          .update({
            result: transcription,
            status: "completed",
          })
          .eq("id", session.data.id);
      }

      setProcessing(false);
    } catch (err) {
      console.error(err);
      setResult("Erreur pendant la transcription.");
      setProcessing(false);
    }
  };

  // ===============================
  // 3) Télécharger résultat
  // ===============================
  const downloadTranscription = () => {
    const blob = new Blob([result], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");

    a.href = url;
    a.download = `transcription_${Date.now()}.txt`;
    a.click();

    URL.revokeObjectURL(url);
  };

  // ===============================
  // 4) RENDER PAGE
  // ===============================
  return (
    <div className="min-h-screen pt-16 bg-gradient-to-br from-turquoise/20 via-aqua/20 to-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* RETOUR */}
        <button
          onClick={() => navigate('/dashboard')}
          className="flex items-center text-violet hover:text-magenta transition-colors mb-8 font-medium"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Retour au tableau de bord
        </button>

        {/* CARD */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
          <div className="flex items-center space-x-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-turquoise to-aqua flex items-center justify-center">
              <Mic className="w-8 h-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-turquoise to-aqua bg-clip-text text-transparent">
                Transcription Audio/Vidéo
              </h1>

              {/* 🔥 Description dynamique */}
              <p className="text-gray-600 mt-1">
                Modèle utilisé :
                {model === "vosk"
                  ? " Vosk (rapide hors-ligne)"
                  : " Whisper (haute précision)"}
              </p>
            </div>
          </div>

          {/* CHOIX DU MODELE */}
          <div className="mb-6">
            <h3 className="font-bold text-lg mb-2 text-violet">Choisir le modèle</h3>
            <div className="flex space-x-4">

              {/* BOUTON VOSK */}
              <button
                onClick={() => setModel("vosk")}
                className={`px-5 py-2 rounded-full border-2 transition-all
                  ${model === "vosk"
                    ? "bg-turquoise text-white border-turquoise"
                    : "text-turquoise border-turquoise"}
                `}
              >
                🔊 Vosk (Rapide)
              </button>

              {/* BOUTON WHISPER */}
              <button
                onClick={() => setModel("whisper")}
                className={`px-5 py-2 rounded-full border-2 transition-all
                  ${model === "whisper"
                    ? "bg-aqua text-white border-aqua"
                    : "text-aqua border-aqua"}
                `}
              >
                🎙 Whisper (Très précis)
              </button>

            </div>
          </div>

          {/* DESCRIPTION */}
          <div className="bg-gradient-to-br from-turquoise/10 to-aqua/10 rounded-xl p-6 mb-6 border border-turquoise/20">
            <h3 className="font-bold text-lg mb-3 text-violet">À propos</h3>
            <p className="text-gray-700 leading-relaxed">
              {model === "vosk"
                ? "Vosk est un moteur de reconnaissance vocale hors-ligne, rapide et léger."
                : "Whisper (OpenAI) offre une précision exceptionnelle, idéal pour les accents et le bruit."}
            </p>
          </div>

          {/* UPLOAD */}
          <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-turquoise transition-colors">

            <input
              ref={fileInputRef}
              type="file"
              accept="audio/*,video/*"
              onChange={handleFileChange}
              className="hidden"
            />

            {!file ? (
              <div>
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-turquoise/20 to-aqua/20 flex items-center justify-center mx-auto mb-4">
                  <Upload className="w-10 h-10 text-turquoise" />
                </div>
                <h3 className="text-xl font-bold mb-2 text-gray-800">
                  Uploadez votre fichier
                </h3>
                <p className="text-gray-600 mb-4">
                  Formats supportés : MP3, WAV, MP4, AVI, MOV
                </p>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="px-6 py-3 rounded-full bg-gradient-to-r from-turquoise to-aqua text-white font-medium hover:shadow-lg transform hover:scale-105 transition-all"
                >
                  Choisir un fichier
                </button>
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-center space-x-3 mb-4">
                  {file.type.startsWith("audio") ? (
                    <FileAudio className="w-12 h-12 text-turquoise" />
                  ) : (
                    <Video className="w-12 h-12 text-turquoise" />
                  )}
                  <div className="text-left">
                    <p className="font-bold text-gray-800">{file.name}</p>
                    <p className="text-sm text-gray-600">
                      {(file.size / 1024 / 1024).toFixed(2)} MB
                    </p>
                  </div>
                </div>

                <div className="flex justify-center space-x-4">
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="px-6 py-2 rounded-full border-2 border-turquoise text-turquoise font-medium hover:bg-turquoise/10 transition-all"
                  >
                    Changer
                  </button>

                  <button
                    onClick={handleProcess}
                    disabled={processing}
                    className="px-6 py-2 rounded-full bg-gradient-to-r from-turquoise to-aqua text-white font-medium hover:shadow-lg transform hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {processing ? (
                      <span className="flex items-center">
                        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                        Transcription en cours...
                      </span>
                    ) : (
                      "Lancer la transcription"
                    )}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RESULTAT */}
        {result && (
          <div className="bg-white rounded-2xl shadow-xl p-8 animate-fade-in">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold bg-gradient-to-r from-turquoise to-aqua bg-clip-text text-transparent">
                Résultat de la transcription
              </h2>

              <button
                onClick={downloadTranscription}
                className="flex items-center px-4 py-2 rounded-full bg-gradient-to-r from-turquoise to-aqua text-white font-medium hover:shadow-lg transform hover:scale-105 transition-all"
              >
                <Download className="w-4 h-4 mr-2" />
                Télécharger
              </button>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
              <pre className="whitespace-pre-wrap text-gray-800 leading-relaxed font-sans">
                {result}
              </pre>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
