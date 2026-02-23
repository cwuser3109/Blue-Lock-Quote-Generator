"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Quote, 
  RefreshCw, 
  Copy, 
  Twitter, 
  Instagram,
  Volume2,
  Check
} from 'lucide-react';

interface BlueLockQuote {
  id: number;
  text: string;
  character: string;
  episode: string;
}

const blueLockQuotes: BlueLockQuote[] = [
  {
    id: 1,
    text: "Soccer is a sport where the strongest survive. If you're not prepared to devour others, you'll be devoured yourself.",
    character: "Jinpachi Ego",
    episode: "Episode 1"
  },
  {
    id: 2,
    text: "I'm going to become the world's best striker. Not just a striker, but the absolute best.",
    character: "Yoichi Isagi",
    episode: "Episode 3"
  },
  {
    id: 3,
    text: "I'll crush everyone who stands in my way. That's what it means to be a striker.",
    character: "Rin Itoshi",
    episode: "Episode 8"
  },
  {
    id: 4,
    text: "A monster isn't something you're born as. It's something you become through sheer willpower.",
    character: "Shouei Barou",
    episode: "Episode 12"
  },
  {
    id: 5,
    text: "The only thing that matters on the field is scoring goals. Everything else is just background noise.",
    character: "Seishiro Nagi",
    episode: "Episode 15"
  },
  {
    id: 6,
    text: "In Blue Lock, there's no room for team play. It's every man for himself.",
    character: "Jinpachi Ego",
    episode: "Episode 5"
  },
  {
    id: 7,
    text: "I don't need friends on the field. I need weapons. People I can use to score goals.",
    character: "Rin Itoshi",
    episode: "Episode 10"
  },
  {
    id: 8,
    text: "The hunger to win, the desire to devour your opponents... that's what separates the great from the average.",
    character: "Jinpachi Ego",
    episode: "Episode 7"
  },
  {
    id: 9,
    text: "I'll keep evolving until I become the ultimate predator on the field.",
    character: "Yoichi Isagi",
    episode: "Episode 18"
  },
  {
    id: 10,
    text: "In this world, you either eat or get eaten. That's the law of Blue Lock.",
    character: "Shouei Barou",
    episode: "Episode 13"
  },
  {
    id: 11,
    text: "To overcome someone, you have to break your limits.",
    character: "Rin Itoshi",
    episode: "Episode 10"
  }
];

export default function BlueLockQuoteGenerator() {
  const [currentQuote, setCurrentQuote] = useState<BlueLockQuote>(blueLockQuotes[0]);
  const [copied, setCopied] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const getRandomQuote = () => {
    const randomIndex = Math.floor(Math.random() * blueLockQuotes.length);
    setCurrentQuote(blueLockQuotes[randomIndex]);
  };

  const copyToClipboard = async () => {
    const quoteText = `"${currentQuote.text}" - ${currentQuote.character} (${currentQuote.episode})`;
    await navigator.clipboard.writeText(quoteText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const speakQuote = () => {
    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(
      `${currentQuote.text} - said by ${currentQuote.character}`
    );
    utterance.rate = 1;
    utterance.pitch = 1;
    utterance.onend = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
    setIsSpeaking(true);
  };

  const shareOnTwitter = () => {
    const text = `"${currentQuote.text}" - ${currentQuote.character}\n\nGenerated via Blue Lock Quote Generator`;
    const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  const shareOnInstagram = () => {
    const text = `"${currentQuote.text}"\n- ${currentQuote.character} (${currentQuote.episode})\n\n#BlueLock #Quote`;
    alert(`Share this quote on Instagram:\n\n${text}\n\n(Copy this text and paste in your Instagram post)`);
  };

  useEffect(() => {
    getRandomQuote();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-black to-purple-900 text-white p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <header className="text-center mb-8 md:mb-12">
          <motion.h1 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-4xl md:text-6xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent"
          >
            BLUE LOCK
          </motion.h1>
          <motion.p 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl text-blue-300"
          >
            Quote Generator
          </motion.p>
          <motion.p 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-gray-400 mt-2 max-w-2xl mx-auto"
          >
            Generate iconic quotes from the Blue Lock universe
          </motion.p>
        </header>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Left Column - Statistics */}
          <motion.div 
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="md:col-span-1 space-y-6"
          >
            <div className="bg-black/40 backdrop-blur-lg rounded-2xl p-6 border border-blue-800/50">
              <h2 className="text-2xl font-bold mb-4 text-blue-300 flex items-center gap-2">
                <Quote className="w-6 h-6" />
                Statistics
              </h2>
              <div className="space-y-4">
                <div>
                  <p className="text-gray-400">Total Quotes</p>
                  <p className="text-3xl font-bold">{blueLockQuotes.length}</p>
                </div>
                <div>
                  <p className="text-gray-400">Characters Featured</p>
                  <p className="text-3xl font-bold">
                    {Array.from(new Set(blueLockQuotes.map(q => q.character))).length}
                  </p>
                </div>
                <div>
                  <p className="text-gray-400">Most Quoted Character</p>
                  <p className="text-xl font-bold text-blue-400">Jinpachi Ego</p>
                </div>
              </div>
            </div>

            <div className="bg-black/40 backdrop-blur-lg rounded-2xl p-6 border border-purple-800/50">
              <h2 className="text-2xl font-bold mb-4 text-purple-300">About Blue Lock</h2>
              <p className="text-gray-300">
                Blue Lock is a Japanese manga series about a rigorous training regimen designed to create the world&apos;s best egotistical striker for the Japanese national soccer team.
              </p>
            </div>
          </motion.div>

          {/* Middle Column - Quote Display */}
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="md:col-span-2"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentQuote.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-gradient-to-br from-gray-900 to-black rounded-3xl p-8 md:p-12 border-2 border-blue-600/50 shadow-2xl shadow-blue-900/30"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="bg-blue-900/30 px-4 py-2 rounded-full">
                    <span className="text-blue-300 font-semibold">{currentQuote.episode}</span>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={speakQuote}
                      className={`p-2 rounded-full transition-all ${
                        isSpeaking 
                          ? 'bg-red-500 hover:bg-red-600' 
                          : 'bg-blue-600 hover:bg-blue-700'
                      }`}
                    >
                      <Volume2 className="w-5 h-5" />
                    </button>
                    <button
                      onClick={copyToClipboard}
                      className={`p-2 rounded-full transition-all ${
                        copied 
                          ? 'bg-green-600 hover:bg-green-700' 
                          : 'bg-blue-600 hover:bg-blue-700'
                      }`}
                    >
                      {copied ? <Check className="w-5 h-5" /> : <Copy className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <div className="mb-8">
                  <Quote className="w-12 h-12 text-blue-500 mb-6" />
                  <p className="text-2xl md:text-3xl leading-relaxed">
                    &ldquo;{currentQuote.text}&rdquo;
                  </p>
                </div>

                <div className="border-t border-gray-800 pt-6">
                  <p className="text-xl font-bold text-blue-400">{currentQuote.character}</p>
                  <p className="text-gray-400">Blue Lock Character</p>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={getRandomQuote}
                className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-bold py-4 px-8 rounded-2xl flex items-center justify-center gap-3 transition-all shadow-lg"
              >
                <RefreshCw className="w-6 h-6" />
                Generate New Quote
              </motion.button>
              
              <div className="flex gap-4">
               
                
                
              </div>
            </div>

            {/* Quote History */}
            <div className="mt-8 bg-black/30 rounded-2xl p-6">
              <h3 className="text-xl font-bold mb-4 text-blue-300">Recent Quotes</h3>
              <div className="space-y-3">
                {blueLockQuotes.slice(0, 3).map((quote) => (
                  <button
                    key={quote.id}
                    onClick={() => setCurrentQuote(quote)}
                    className={`w-full text-left p-4 rounded-xl transition-all ${
                      currentQuote.id === quote.id
                        ? 'bg-blue-900/50 border-l-4 border-blue-500'
                        : 'bg-gray-900/50 hover:bg-gray-800/50'
                    }`}
                  >
                    <p className="text-gray-300 truncate">&ldquo;{quote.text}&rdquo;</p>
                    <p className="text-sm text-blue-400 mt-1">{quote.character}</p>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center text-gray-500 text-sm">
          <p>Blue Lock Quote Generator • All quotes are from the Blue Lock series</p>
          <p className="mt-2">Not affiliated with Blue Lock or its creators • Made for fans</p>
        </footer>
      </div>
    </div>
  );
}