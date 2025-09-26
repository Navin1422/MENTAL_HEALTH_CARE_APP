import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { 
  Wind, 
  Palette, 
  Puzzle, 
  Music, 
  Brain,
  Play,
  Trophy,
  Clock,
  Heart
} from 'lucide-react';

interface TherapeuticGamesProps {
  language: 'en' | 'regional';
}

export default function TherapeuticGames({ language }: TherapeuticGamesProps) {
  const [selectedGame, setSelectedGame] = useState<string | null>(null);
  const [breathingActive, setBreathingActive] = useState(false);
  const [breathingPhase, setBreathingPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');

  const text = {
    en: {
      title: 'Therapeutic Games',
      subtitle: 'Interactive activities designed to support your mental wellness',
      playNow: 'Play Now',
      inProgress: 'In Progress',
      completed: 'Completed',
      duration: 'Duration',
      benefitsLabel: 'Benefits',
      level: 'Level',
      score: 'Best Score',
      sessions: 'Sessions',
      breathingTitle: 'Breathing Rhythm',
      breathingDesc: 'Follow the expanding circle to practice calming breath patterns',
      coloringTitle: 'Mindful Coloring',
      coloringDesc: 'Color beautiful mandalas to reduce stress and improve focus',
      puzzleTitle: 'Calm Puzzles',
      puzzleDesc: 'Low-pressure pattern matching to promote mindfulness',
      soundTitle: 'Sound Garden',
      soundDesc: 'Create calming soundscapes with guided musical elements',
      cbtTitle: 'Thought Reframe',
      cbtDesc: 'Gentle CBT exercises to help reframe negative thought patterns',
      startBreathing: 'Start Breathing Exercise',
      stopBreathing: 'Stop Exercise',
      inhale: 'Breathe In',
      hold: 'Hold',
      exhale: 'Breathe Out',
      wellDone: 'Well done! You completed a session.',
      benefits: {
        breathing: 'Reduces anxiety, improves focus',
        coloring: 'Decreases stress, enhances creativity',
        puzzle: 'Improves concentration, promotes calm',
        sound: 'Reduces tension, improves mood',
        cbt: 'Builds resilience, positive thinking'
      }
    },
    regional: {
      title: 'علاجی کھیل',
      subtitle: 'آپ کی ذہنی تندرستی کے لیے تعاملی سرگرمیاں',
      playNow: 'ابھی کھیلیں',
      inProgress: 'جاری',
      completed: 'مکمل',
      duration: 'دورانیہ',
      benefitsLabel: 'فوائد',
      level: 'لیول',
      score: 'بہترین اسکور',
      sessions: 'نشست',
      breathingTitle: 'سانس کی تال',
      breathingDesc: 'پرسکون سانس کے پیٹرن کی مشق کے لیے پھیلتے دائرے کا پیروی کریں',
      coloringTitle: 'ذہن سازی رنگ بھرنا',
      coloringDesc: 'دباؤ کم کرنے اور توجہ بہتر بنانے کے لیے خوبصورت منڈالے رنگیں',
      puzzleTitle: 'پرسکون پہیلیاں',
      puzzleDesc: 'ذہن سازی کو فروغ دینے کے لیے کم دباؤ والے پیٹرن میچنگ',
      soundTitle: 'آواز کا باغ',
      soundDesc: 'رہنمائی شدہ موسیقی کے عناصر کے ساتھ پرسکون آوازی مناظر بنائیں',
      cbtTitle: 'خیال کی تبدیلی',
      cbtDesc: 'منفی سوچ کے پیٹرن کو تبدیل کرنے میں مدد کے لیے نرم CBT مشقیں',
      startBreathing: 'سانس کی مشق شروع کریں',
      stopBreathing: 'مشق بند کریں',
      inhale: 'سانس اندر لیں',
      hold: 'روکیں',
      exhale: 'سانس باہر نکالیں',
      wellDone: 'شاباش! آپ نے ایک نشست مکمل کی۔',
      benefits: {
        breathing: 'بے چینی کم کرتا ہے، توجہ بہتر بناتا ہے',
        coloring: 'تناؤ کم کرتا ہے، تخلیقی صلاحیت بڑھاتا ہے',
        puzzle: 'حراستی بہتر بناتا ہے، سکون فروغ دیتا ہے',
        sound: 'تناؤ کم کرتا ہے، مزاج بہتر بناتا ہے',
        cbt: 'استحکام بناتا ہے، مثبت سوچ'
      }
    }
  };

  const t = text[language];

  // Mock data - todo: remove mock functionality
  const mockProgress = {
    breathing: { level: 3, sessions: 12, bestScore: 85 },
    coloring: { level: 2, sessions: 8, bestScore: 92 },
    puzzle: { level: 1, sessions: 5, bestScore: 67 },
    sound: { level: 4, sessions: 15, bestScore: 88 },
    cbt: { level: 2, sessions: 6, bestScore: 79 }
  };

  const games = [
    {
      id: 'breathing',
      title: t.breathingTitle,
      description: t.breathingDesc,
      icon: Wind,
      color: 'bg-primary/10 text-primary',
      duration: '5-10 min',
      benefits: t.benefits.breathing,
      component: 'breathing'
    },
    {
      id: 'coloring',
      title: t.coloringTitle,
      description: t.coloringDesc,
      icon: Palette,
      color: 'bg-secondary/10 text-secondary',
      duration: '10-20 min',
      benefits: t.benefits.coloring,
      component: 'coloring'
    },
    {
      id: 'puzzle',
      title: t.puzzleTitle,
      description: t.puzzleDesc,
      icon: Puzzle,
      color: 'bg-accent/10 text-accent',
      duration: '5-15 min',
      benefits: t.benefits.puzzle,
      component: 'puzzle'
    },
    {
      id: 'sound',
      title: t.soundTitle,
      description: t.soundDesc,
      icon: Music,
      color: 'bg-chart-2/10 text-chart-2',
      duration: '10-30 min',
      benefits: t.benefits.sound,
      component: 'sound'
    },
    {
      id: 'cbt',
      title: t.cbtTitle,
      description: t.cbtDesc,
      icon: Brain,
      color: 'bg-chart-3/10 text-chart-3',
      duration: '15-25 min',
      benefits: t.benefits.cbt,
      component: 'cbt'
    }
  ];

  const startBreathingExercise = () => {
    setBreathingActive(true);
    setBreathingPhase('inhale');
    console.log('Started breathing exercise');
    
    // Simple breathing cycle simulation
    const cycle = () => {
      setTimeout(() => setBreathingPhase('hold'), 4000);
      setTimeout(() => setBreathingPhase('exhale'), 7000);
      setTimeout(() => {
        if (breathingActive) {
          setBreathingPhase('inhale');
          cycle();
        }
      }, 11000);
    };
    cycle();
  };

  const stopBreathingExercise = () => {
    setBreathingActive(false);
    setBreathingPhase('inhale');
    console.log('Stopped breathing exercise');
  };

  const renderBreathingGame = () => (
    <div className="space-y-6">
      <div className="text-center space-y-4">
        <div className="relative mx-auto w-48 h-48 flex items-center justify-center">
          <div 
            className={`absolute inset-0 rounded-full border-4 border-primary transition-all duration-1000 ${
              breathingActive && breathingPhase === 'inhale' ? 'scale-100 opacity-30' :
              breathingActive && breathingPhase === 'hold' ? 'scale-100 opacity-50' :
              breathingActive && breathingPhase === 'exhale' ? 'scale-75 opacity-20' :
              'scale-75 opacity-30'
            }`}
          />
          <div 
            className={`w-32 h-32 bg-primary rounded-full flex items-center justify-center text-white font-medium transition-all duration-1000 ${
              breathingActive && breathingPhase === 'inhale' ? 'scale-110' :
              breathingActive && breathingPhase === 'hold' ? 'scale-110' :
              breathingActive && breathingPhase === 'exhale' ? 'scale-90' :
              'scale-100'
            }`}
          >
            {breathingActive ? (
              <span className="text-sm">
                {breathingPhase === 'inhale' ? t.inhale :
                 breathingPhase === 'hold' ? t.hold :
                 t.exhale}
              </span>
            ) : (
              <Heart className="h-8 w-8" />
            )}
          </div>
        </div>
        
        <div className="space-y-2">
          <h3 className="font-medium text-lg">{t.breathingTitle}</h3>
          <p className="text-sm text-muted-foreground">{t.breathingDesc}</p>
        </div>
      </div>
      
      <div className="flex justify-center">
        <Button
          onClick={breathingActive ? stopBreathingExercise : startBreathingExercise}
          variant={breathingActive ? "outline" : "default"}
          size="lg"
          data-testid="button-breathing-toggle"
        >
          {breathingActive ? t.stopBreathing : t.startBreathing}
        </Button>
      </div>
    </div>
  );

  if (selectedGame === 'breathing') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 p-4">
        <div className="max-w-2xl mx-auto">
          <div className="mb-6">
            <Button 
              variant="ghost" 
              onClick={() => setSelectedGame(null)}
              data-testid="button-back-to-games"
            >
              ← Back to Games
            </Button>
          </div>
          <Card className="shadow-lg">
            <CardContent className="p-8">
              {renderBreathingGame()}
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="text-center mb-8">
          <h1 className="font-heading text-3xl font-semibold text-foreground mb-2">
            {t.title}
          </h1>
          <p className="text-muted-foreground">{t.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {games.map((game) => {
            const Icon = game.icon;
            const progress = mockProgress[game.id as keyof typeof mockProgress];
            
            return (
              <Card key={game.id} className="shadow-sm hover-elevate cursor-pointer transition-all">
                <CardHeader className="pb-4">
                  <div className="flex items-center justify-between mb-3">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${game.color}`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {t.level} {progress.level}
                    </Badge>
                  </div>
                  <CardTitle className="text-lg font-medium">{game.title}</CardTitle>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {game.description}
                  </p>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-xs text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      <span>{game.duration}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Trophy className="h-3 w-3" />
                      <span>{progress.bestScore}%</span>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span>Progress</span>
                      <span>{progress.sessions} {t.sessions}</span>
                    </div>
                    <Progress value={progress.level * 25} className="h-1" />
                  </div>
                  
                  <div className="pt-2 border-t">
                    <p className="text-xs text-muted-foreground mb-3">
                      <strong>{t.benefitsLabel}:</strong> {game.benefits}
                    </p>
                    <Button
                      onClick={() => {
                        setSelectedGame(game.id);
                        console.log(`Started game: ${game.id}`);
                      }}
                      className="w-full"
                      data-testid={`button-play-${game.id}`}
                    >
                      <Play className="h-4 w-4 mr-2" />
                      {t.playNow}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* Coming Soon Games */}
        <Card className="shadow-sm">
          <CardContent className="p-6 text-center">
            <h3 className="font-medium text-lg mb-2">More Games Coming Soon</h3>
            <p className="text-muted-foreground text-sm">
              We're developing additional therapeutic activities including guided meditation games, 
              progressive muscle relaxation, and advanced CBT exercises.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}