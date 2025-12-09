import { useState, useRef } from 'react';
import { Video, Music, Upload, Download, Loader2, CheckCircle } from 'lucide-react';

export const VideoToAudioConverter = () => {
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [converting, setConverting] = useState(false);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      if (file.type.startsWith('video/')) {
        setVideoFile(file);
        setAudioUrl(null);
        setProgress(0);
      }
    }
  };

  const convertToAudio = async () => {
    if (!videoFile) return;

    setConverting(true);
    setProgress(0);

    try {
      const video = document.createElement('video');
      video.src = URL.createObjectURL(videoFile);

      await new Promise((resolve) => {
        video.onloadedmetadata = resolve;
      });

      const audioContext = new AudioContext();
      const source = audioContext.createMediaElementSource(video);
      const destination = audioContext.createMediaStreamDestination();
      source.connect(destination);
      source.connect(audioContext.destination);

      const mediaRecorder = new MediaRecorder(destination.stream);
      const chunks: Blob[] = [];

      mediaRecorder.ondataavailable = (e) => {
        if (e.data.size > 0) {
          chunks.push(e.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(chunks, { type: 'audio/webm' });
        const url = URL.createObjectURL(audioBlob);
        setAudioUrl(url);
        setProgress(100);
        setConverting(false);
      };

      mediaRecorder.start();
      video.play();

      const duration = video.duration;
      const interval = setInterval(() => {
        const currentProgress = (video.currentTime / duration) * 100;
        setProgress(Math.min(currentProgress, 99));
      }, 100);

      video.onended = () => {
        clearInterval(interval);
        mediaRecorder.stop();
        audioContext.close();
      };
    } catch (error) {
      console.error('Erreur de conversion:', error);
      setConverting(false);
    }
  };

  const downloadAudio = () => {
    if (!audioUrl) return;

    const a = document.createElement('a');
    a.href = audioUrl;
    a.download = `audio_${Date.now()}.webm`;
    a.click();
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 border border-turquoise/20">
      <div className="flex items-center space-x-3 mb-6">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-turquoise to-aqua flex items-center justify-center">
          <Video className="w-6 h-6 text-white" />
        </div>
        <div>
          <h3 className="text-2xl font-bold bg-gradient-to-r from-turquoise to-aqua bg-clip-text text-transparent">
            Convertisseur Vidéo → Audio
          </h3>
          <p className="text-sm text-gray-600">Extraction audio depuis vos vidéos</p>
        </div>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="video/*"
        onChange={handleFileChange}
        className="hidden"
      />

      {!videoFile ? (
        <div
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-gray-300 rounded-xl p-12 text-center hover:border-turquoise transition-colors cursor-pointer"
        >
          <Upload className="w-16 h-16 text-turquoise mx-auto mb-4" />
          <h4 className="text-lg font-bold mb-2 text-gray-800">
            Choisir une vidéo
          </h4>
          <p className="text-gray-600 text-sm">
            MP4, AVI, MOV, WebM - Cliquez pour sélectionner
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center space-x-3 p-4 bg-gradient-to-br from-turquoise/10 to-aqua/10 rounded-xl">
            <Video className="w-8 h-8 text-turquoise flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="font-bold text-gray-800 truncate">{videoFile.name}</p>
              <p className="text-sm text-gray-600">
                {(videoFile.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
          </div>

          {converting && (
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">
                  Conversion en cours...
                </span>
                <span className="text-sm font-bold text-turquoise">
                  {Math.round(progress)}%
                </span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-gradient-to-r from-turquoise to-aqua h-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          {audioUrl && (
            <div className="space-y-4">
              <div className="flex items-center space-x-2 p-4 bg-green-50 border border-green-200 rounded-xl">
                <CheckCircle className="w-5 h-5 text-green-500" />
                <span className="text-green-700 font-medium">
                  Conversion réussie !
                </span>
              </div>

              <audio ref={audioRef} controls className="w-full">
                <source src={audioUrl} type="audio/webm" />
              </audio>

              <button
                onClick={downloadAudio}
                className="w-full px-6 py-3 rounded-full bg-gradient-to-r from-turquoise to-aqua text-white font-bold hover:shadow-lg transform hover:scale-105 transition-all flex items-center justify-center"
              >
                <Download className="w-5 h-5 mr-2" />
                Télécharger l'audio
              </button>
            </div>
          )}

          <div className="flex space-x-3">
            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex-1 px-4 py-2 rounded-full border-2 border-turquoise text-turquoise font-medium hover:bg-turquoise/10 transition-all"
            >
              Autre fichier
            </button>
            {!audioUrl && !converting && (
              <button
                onClick={convertToAudio}
                disabled={converting}
                className="flex-1 px-4 py-2 rounded-full bg-gradient-to-r from-turquoise to-aqua text-white font-bold hover:shadow-lg transform hover:scale-105 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none flex items-center justify-center"
              >
                {converting ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Conversion...
                  </>
                ) : (
                  <>
                    <Music className="w-5 h-5 mr-2" />
                    Convertir
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
