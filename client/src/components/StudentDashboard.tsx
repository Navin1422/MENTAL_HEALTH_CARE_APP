import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { 
  Brain, 
  Heart, 
  TrendingUp, 
  Calendar,
  MessageCircle,
  Gamepad2,
  PlayCircle,
  Wind,
  Music,
  FileText,
  CalendarPlus
} from 'lucide-react';

interface StudentDashboardProps {
  language: 'en' | 'regional';
  userName: string;
  onBookAppointment?: () => void;
}

export default function StudentDashboard({ language, userName, onBookAppointment }: StudentDashboardProps) {
  const [moodToday, setMoodToday] = useState(3);

  const text = {
    en: {
      welcomeBack: 'Welcome back',
      todayMood: "Today's Mood",
      lastScreening: 'Last Screening',
      mentalWellness: 'Mental Wellness Journey',
      quickActions: 'Quick Actions',
      recommendations: 'Personalized Recommendations',
      progress: 'Your Progress',
      screeningScore: 'PHQ-9 Score',
      anxietyScore: 'GAD-7 Score',
      improvement: 'improvement from last month',
      startScreening: 'Start New Screening',
      openChatbot: 'Talk to AI Assistant',
      playGames: 'Therapeutic Games',
      watchVideos: 'Watch Videos',
      breathingEx: 'Breathing Exercises',
      calmMusic: 'Calm Music',
      viewResources: 'View All Resources',
      moodTracker: 'Mood Tracker',
      bookAppointment: 'Book Appointment',
      consultDoctor: 'Consult Doctor',
      moderate: 'Moderate',
      mild: 'Mild',
      good: 'Good',
      excellent: 'Excellent',
      needsAttention: 'Needs Attention'
    },
    regional: {
      welcomeBack: 'واپس آنے پر خوش آمدید',
      todayMood: 'آج کا موڈ',
      lastScreening: 'آخری جانچ',
      mentalWellness: 'ذہنی صحت کا سفر',
      quickActions: 'فوری اعمال',
      recommendations: 'ذاتی سفارشات',
      progress: 'آپ کی پیش قدمی',
      screeningScore: 'PHQ-9 سکور',
      anxietyScore: 'GAD-7 سکور',
      improvement: 'پچھلے مہینے سے بہتری',
      startScreening: 'نئی جانچ شروع کریں',
      openChatbot: 'AI اسسٹنٹ سے بات کریں',
      playGames: 'علاجی کھیل',
      watchVideos: 'ویڈیوز دیکھیں',
      breathingEx: 'سانس کی مشقیں',
      calmMusic: 'پرسکون موسیقی',
      viewResources: 'تمام وسائل دیکھیں',
      moodTracker: 'موڈ ٹریکر',
      bookAppointment: 'ملاقات کا وقت',
      consultDoctor: 'ڈاکٹر سے مشورہ',
      moderate: 'اوسط',
      mild: 'ہلکا',
      good: 'اچھا',
      excellent: 'بہترین',
      needsAttention: 'توجہ کی ضرورت'
    }
  };

  const t = text[language];

  // Mock data - todo: remove mock functionality
  const mockData = {
    lastScreening: {
      phq9: 8,
      gad7: 6,
      date: '2024-01-15',
      severity: 'mild'
    },
    weeklyProgress: 75,
    monthlyImprovement: 15
  };

  const quickActions = [
    { icon: FileText, label: t.startScreening, color: 'bg-primary/10 text-primary', action: () => console.log('Start screening') },
    { icon: MessageCircle, label: t.openChatbot, color: 'bg-secondary/10 text-secondary', action: () => console.log('Open chatbot') },
    { icon: Gamepad2, label: t.playGames, color: 'bg-accent/10 text-accent', action: () => console.log('Play games') },
    { icon: CalendarPlus, label: t.bookAppointment, color: 'bg-chart-1/10 text-chart-1', action: onBookAppointment || (() => console.log('Book appointment')) }
  ];

  const recommendations = [
    { icon: PlayCircle, label: t.watchVideos, description: 'Mindfulness videos for anxiety' },
    { icon: Music, label: t.calmMusic, description: 'Soothing sounds for relaxation' },
    { icon: Brain, label: t.playGames, description: 'Cognitive behavioral therapy games' }
  ];

  const moodEmojis = ['😢', '😞', '😐', '🙂', '😊'];
  const moodLabels = [t.needsAttention, t.mild, t.moderate, t.good, t.excellent];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 p-4 space-y-6">
      {/* Header */}
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="font-heading text-3xl font-semibold text-foreground mb-2">
            {t.welcomeBack}, {userName}
          </h1>
          <p className="text-muted-foreground">{t.mentalWellness}</p>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">{t.todayMood}</p>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl">{moodEmojis[moodToday]}</span>
                    <span className="font-medium">{moodLabels[moodToday]}</span>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => console.log('Open mood tracker')}
                  data-testid="button-mood-tracker"
                >
                  {t.moodTracker}
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                  <Brain className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{t.screeningScore}</p>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-lg">{mockData.lastScreening.phq9}</span>
                    <Badge variant="secondary" className="text-xs">
                      {t[mockData.lastScreening.severity as keyof typeof t] || mockData.lastScreening.severity}
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardContent className="p-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-secondary/10 rounded-xl flex items-center justify-center">
                  <Heart className="h-5 w-5 text-secondary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{t.anxietyScore}</p>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-lg">{mockData.lastScreening.gad7}</span>
                    <div className="flex items-center text-xs text-chart-1">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      {mockData.monthlyImprovement}% {t.improvement}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Progress and Quick Actions */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Calendar className="h-5 w-5" />
                {t.progress}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Weekly Wellness Goal</span>
                    <span>{mockData.weeklyProgress}%</span>
                  </div>
                  <Progress value={mockData.weeklyProgress} className="h-2" />
                </div>
                <div className="text-sm text-muted-foreground">
                  Great progress! You've completed 3 out of 4 recommended activities this week.
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardHeader>
              <CardTitle className="text-lg">{t.quickActions}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-3">
                {quickActions.map((action, index) => (
                  <Button
                    key={index}
                    variant="ghost"
                    className="h-20 flex-col gap-2 hover-elevate"
                    onClick={action.action}
                    data-testid={`button-quick-action-${index}`}
                  >
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${action.color}`}>
                      <action.icon className="h-4 w-4" />
                    </div>
                    <span className="text-xs text-center">{action.label}</span>
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Recommendations */}
        <Card className="shadow-sm">
          <CardHeader>
            <CardTitle className="text-lg">{t.recommendations}</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {recommendations.map((rec, index) => (
                <div
                  key={index}
                  className="p-4 rounded-xl border hover-elevate cursor-pointer transition-all"
                  onClick={() => console.log(`Open ${rec.label}`)}
                  data-testid={`card-recommendation-${index}`}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <div className="w-8 h-8 bg-primary/10 rounded-lg flex items-center justify-center">
                      <rec.icon className="h-4 w-4 text-primary" />
                    </div>
                    <h3 className="font-medium text-sm">{rec.label}</h3>
                  </div>
                  <p className="text-xs text-muted-foreground">{rec.description}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}