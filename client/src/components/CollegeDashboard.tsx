import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line
} from 'recharts';
import { 
  GraduationCap, 
  TrendingUp, 
  TrendingDown, 
  Users,
  Brain,
  Heart,
  Gamepad2,
  Download,
  AlertTriangle
} from 'lucide-react';

interface CollegeDashboardProps {
  language: 'en' | 'regional';
  collegeName: string;
}

export default function CollegeDashboard({ language, collegeName }: CollegeDashboardProps) {
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [selectedMetric, setSelectedMetric] = useState('phq9');

  const text = {
    en: {
      title: 'College Mental Health Analytics',
      overview: 'Student Wellness Overview',
      totalStudents: 'Total Students',
      activeUsers: 'Active Users',
      completedScreenings: 'Completed Screenings',
      improvementRate: 'Improvement Rate',
      severityDistribution: 'Mental Health Severity Distribution',
      trends: 'Trends Over Time',
      gameEngagement: 'Therapeutic Game Engagement',
      exportData: 'Export Data',
      viewDoctors: 'View Available Doctors',
      consultPsychologist: 'Consult Psychologist',
      period: 'Period',
      thisMonth: 'This Month',
      lastMonth: 'Last Month',
      thisYear: 'This Year',
      phq9: 'Depression (PHQ-9)',
      gad7: 'Anxiety (GAD-7)',
      minimal: 'Minimal',
      mild: 'Mild',
      moderate: 'Moderate',
      moderatelySevere: 'Moderately Severe',
      severe: 'Severe',
      gamesPlayed: 'Games Played',
      avgSessionTime: 'Avg Session Time',
      moodImprovement: 'Mood Improvement',
      studentsNeedingAttention: 'Students Needing Attention',
      urgentCases: 'Urgent Cases',
      recommendAction: 'Immediate action recommended',
      breathing: 'Breathing Exercises',
      coloring: 'Mindful Coloring',
      puzzle: 'Calm Puzzles',
      sound: 'Sound Garden',
      cbt: 'Thought Reframe'
    },
    regional: {
      title: 'کالج ذہنی صحت کا تجزیہ',
      overview: 'طلباء کی تندرستی کا خلاصہ',
      totalStudents: 'کل طلباء',
      activeUsers: 'فعال صارفین',
      completedScreenings: 'مکمل شدہ جانچیں',
      improvementRate: 'بہتری کی شرح',
      severityDistribution: 'ذہنی صحت کی شدت کی تقسیم',
      trends: 'وقت کے ساتھ رجحانات',
      gameEngagement: 'علاجی کھیلوں میں شرکت',
      exportData: 'ڈیٹا ایکسپورٹ کریں',
      viewDoctors: 'دستیاب ڈاکٹرز دیکھیں',
      consultPsychologist: 'ماہر نفسیات سے مشورہ',
      period: 'مدت',
      thisMonth: 'اس مہینے',
      lastMonth: 'پچھلا مہینہ',
      thisYear: 'اس سال',
      phq9: 'ڈپریشن (PHQ-9)',
      gad7: 'بے چینی (GAD-7)',
      minimal: 'کم سے کم',
      mild: 'ہلکا',
      moderate: 'اوسط',
      moderatelySevere: 'اوسط سے زیادہ شدید',
      severe: 'شدید',
      gamesPlayed: 'کھیلے گئے کھیل',
      avgSessionTime: 'اوسط نشست کا وقت',
      moodImprovement: 'موڈ میں بہتری',
      studentsNeedingAttention: 'توجہ کی ضرورت والے طلباء',
      urgentCases: 'فوری کیسز',
      recommendAction: 'فوری کارروائی کی سفارش',
      breathing: 'سانس کی مشقیں',
      coloring: 'ذہن سازی رنگ بھرنا',
      puzzle: 'پرسکون پہیلیاں',
      sound: 'آواز کا باغ',
      cbt: 'خیال کی تبدیلی'
    }
  };

  const t = text[language];

  // Mock data - todo: remove mock functionality
  const mockData = {
    stats: {
      totalStudents: 1247,
      activeUsers: 892,
      completedScreenings: 567,
      improvementRate: 73,
      urgentCases: 12
    },
    severityData: [
      { name: t.minimal, phq9: 234, gad7: 198, color: '#10B981' },
      { name: t.mild, phq9: 189, gad7: 156, color: '#F59E0B' },
      { name: t.moderate, phq9: 98, gad7: 134, color: '#EF4444' },
      { name: t.moderatelySevere, phq9: 34, gad7: 56, color: '#DC2626' },
      { name: t.severe, phq9: 12, gad7: 23, color: '#991B1B' }
    ],
    trendsData: [
      { month: 'Sep', phq9: 8.2, gad7: 7.1, improvement: 65 },
      { month: 'Oct', phq9: 7.8, gad7: 6.9, improvement: 68 },
      { month: 'Nov', phq9: 7.2, gad7: 6.4, improvement: 71 },
      { month: 'Dec', phq9: 6.8, gad7: 6.1, improvement: 73 },
    ],
    gameEngagement: [
      { name: t.breathing, sessions: 234, avgTime: '8.5 min', improvement: '+15%' },
      { name: t.coloring, sessions: 189, avgTime: '12.3 min', improvement: '+22%' },
      { name: t.puzzle, sessions: 156, avgTime: '7.2 min', improvement: '+8%' },
      { name: t.sound, sessions: 134, avgTime: '15.7 min', improvement: '+18%' },
      { name: t.cbt, sessions: 98, avgTime: '18.4 min', improvement: '+25%' }
    ]
  };

  const severityColors = ['#10B981', '#F59E0B', '#EF4444', '#DC2626', '#991B1B'];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 p-4 space-y-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="font-heading text-3xl font-semibold text-foreground mb-2">
              {t.title}
            </h1>
            <p className="text-muted-foreground">{collegeName} - {t.overview}</p>
          </div>
          <div className="flex gap-3">
            <Button 
              variant="outline" 
              className="flex items-center gap-2"
              onClick={() => console.log('Export data')}
              data-testid="button-export-data"
            >
              <Download className="h-4 w-4" />
              {t.exportData}
            </Button>
            <Button 
              variant="default"
              onClick={() => console.log('View doctors')}
              data-testid="button-view-doctors"
            >
              {t.viewDoctors}
            </Button>
          </div>
        </div>

        {/* Key Statistics */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          <Card className="shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <GraduationCap className="h-4 w-4 text-primary" />
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">{t.totalStudents}</p>
                  <p className="font-semibold text-lg">{mockData.stats.totalStudents.toLocaleString()}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-secondary" />
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">{t.activeUsers}</p>
                  <p className="font-semibold text-lg">{mockData.stats.activeUsers}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Brain className="h-4 w-4 text-accent" />
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">{t.completedScreenings}</p>
                  <p className="font-semibold text-lg">{mockData.stats.completedScreenings}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-chart-1" />
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">{t.improvementRate}</p>
                  <p className="font-semibold text-lg">{mockData.stats.improvementRate}%</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm">
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-destructive" />
                <div className="min-w-0">
                  <p className="text-xs text-muted-foreground">{t.urgentCases}</p>
                  <p className="font-semibold text-lg">{mockData.stats.urgentCases}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Alert for urgent cases */}
        {mockData.stats.urgentCases > 0 && (
          <Card className="shadow-sm border-destructive/20 bg-destructive/5 mb-6">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <AlertTriangle className="h-5 w-5 text-destructive" />
                <div className="flex-1">
                  <h3 className="font-medium text-destructive">{t.studentsNeedingAttention}</h3>
                  <p className="text-sm text-muted-foreground">
                    {mockData.stats.urgentCases} students have severe screening scores. {t.recommendAction}.
                  </p>
                </div>
                <Button 
                  variant="destructive" 
                  size="sm"
                  onClick={() => console.log('Contact psychologist')}
                  data-testid="button-consult-psychologist"
                >
                  {t.consultPsychologist}
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        <Tabs defaultValue="distribution" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="distribution" data-testid="tab-distribution">{t.severityDistribution}</TabsTrigger>
            <TabsTrigger value="trends" data-testid="tab-trends">{t.trends}</TabsTrigger>
            <TabsTrigger value="games" data-testid="tab-games">{t.gameEngagement}</TabsTrigger>
          </TabsList>

          <TabsContent value="distribution" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card className="shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg">{t.phq9}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={mockData.severityData}
                        dataKey="phq9"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        label={({name, value}) => `${name}: ${value}`}
                      >
                        {mockData.severityData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={severityColors[index]} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>

              <Card className="shadow-sm">
                <CardHeader>
                  <CardTitle className="text-lg">{t.gad7}</CardTitle>
                </CardHeader>
                <CardContent>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={mockData.severityData}
                        dataKey="gad7"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={80}
                        label={({name, value}) => `${name}: ${value}`}
                      >
                        {mockData.severityData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={severityColors[index]} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="trends" className="space-y-6">
            <Card className="shadow-sm">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg">{t.trends}</CardTitle>
                  <Select value={selectedMetric} onValueChange={setSelectedMetric}>
                    <SelectTrigger className="w-48">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="phq9">{t.phq9}</SelectItem>
                      <SelectItem value="gad7">{t.gad7}</SelectItem>
                      <SelectItem value="improvement">{t.improvementRate}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={400}>
                  <LineChart data={mockData.trendsData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Line 
                      type="monotone" 
                      dataKey={selectedMetric} 
                      stroke="hsl(var(--primary))" 
                      strokeWidth={3}
                      dot={{ fill: "hsl(var(--primary))", strokeWidth: 2, r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="games" className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockData.gameEngagement.map((game, index) => (
                <Card key={index} className="shadow-sm">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                        <Gamepad2 className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-medium text-sm">{game.name}</h3>
                        <Badge variant="secondary" className="text-xs mt-1">
                          {game.improvement} {t.moodImprovement}
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">{t.gamesPlayed}:</span>
                        <span className="font-medium">{game.sessions}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">{t.avgSessionTime}:</span>
                        <span className="font-medium">{game.avgTime}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Game Usage Comparison</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={mockData.gameEngagement}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Bar dataKey="sessions" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}