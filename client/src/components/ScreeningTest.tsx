import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { ClipboardList, ArrowLeft, ArrowRight } from 'lucide-react';

interface ScreeningTestProps {
  language: 'en' | 'regional';
  onComplete: (results: { phq9: number[]; gad7: number[] }) => void;
  onBack: () => void;
}

export default function ScreeningTest({ language, onComplete, onBack }: ScreeningTestProps) {
  const [currentTest, setCurrentTest] = useState<'phq9' | 'gad7'>('phq9');
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [phq9Answers, setPhq9Answers] = useState<number[]>(new Array(9).fill(-1));
  const [gad7Answers, setGad7Answers] = useState<number[]>(new Array(7).fill(-1));

  const text = {
    en: {
      title: 'Mental Health Screening',
      subtitle: 'Please answer honestly. This information helps us provide better support.',
      phq9Title: 'Depression Screening (PHQ-9)',
      gad7Title: 'Anxiety Screening (GAD-7)',
      progress: 'Question {current} of {total}',
      next: 'Next',
      previous: 'Previous',
      submit: 'Complete Screening',
      switchToGAD7: 'Continue to Anxiety Screening',
      backToPHQ9: 'Back to Depression Questions',
      options: ['Not at all', 'Several days', 'More than half the days', 'Nearly every day'],
      phq9Questions: [
        'Little interest or pleasure in doing things',
        'Feeling down, depressed, or hopeless',
        'Trouble falling or staying asleep, or sleeping too much',
        'Feeling tired or having little energy',
        'Poor appetite or overeating',
        'Feeling bad about yourself or that you are a failure or have let yourself or your family down',
        'Trouble concentrating on things, such as reading the newspaper or watching television',
        'Moving or speaking so slowly that other people could have noticed, or the opposite being so fidgety or restless that you have been moving around a lot more than usual',
        'Thoughts that you would be better off dead, or of hurting yourself'
      ],
      gad7Questions: [
        'Feeling nervous, anxious, or on edge',
        'Not being able to stop or control worrying',
        'Worrying too much about different things',
        'Trouble relaxing',
        'Being so restless that it is hard to sit still',
        'Becoming easily annoyed or irritable',
        'Feeling afraid, as if something awful might happen'
      ]
    },
    regional: {
      title: 'ذہنی صحت کی جانچ',
      subtitle: 'برائے کرم ایمانداری سے جواب دیں۔ یہ معلومات ہمیں بہتر مدد فراہم کرنے میں مدد کرتی ہیں۔',
      phq9Title: 'ڈپریشن کی جانچ (PHQ-9)',
      gad7Title: 'بے چینی کی جانچ (GAD-7)',
      progress: 'سوال {current} از {total}',
      next: 'اگلا',
      previous: 'پچھلا',
      submit: 'جانچ مکمل کریں',
      switchToGAD7: 'بے چینی کی جانچ جاری رکھیں',
      backToPHQ9: 'ڈپریشن کے سوالات پر واپس',
      options: ['بالکل نہیں', 'کئی دن', 'آدھے سے زیادہ دن', 'تقریباً ہر دن'],
      phq9Questions: [
        'کاموں میں کم دلچسپی یا خوشی محسوس کرنا',
        'اداس، مایوس، یا ناامید محسوس کرنا',
        'سونے میں مشکل، یا زیادہ سونا',
        'تھکاوٹ یا کم توانائی محسوس کرنا',
        'کم بھوک یا زیادہ کھانا',
        'اپنے بارے میں برا محسوس کرنا یا یہ سوچنا کہ آپ ناکام ہیں',
        'توجہ مرکوز کرنے میں مشکل',
        'بہت آہستہ حرکت کرنا یا بہت بے چین ہونا',
        'یہ خیالات آنا کہ آپ مر جائیں یا خود کو نقصان پہنچائیں'
      ],
      gad7Questions: [
        'گھبراہٹ، بے چینی، یا پریشانی محسوس کرنا',
        'فکر کو روکنے یا کنٹرول نہ کر سکنا',
        'مختلف چیزوں کے بارے میں زیادہ فکر کرنا',
        'آرام کرنے میں مشکل',
        'اتنی بے چینی کہ بیٹھنا مشکل ہو',
        'آسانی سے غصہ آنا یا چڑچڑاہٹ',
        'ڈر محسوس کرنا، جیسے کچھ برا ہونے والا ہے'
      ]
    }
  };

  const t = text[language];
  
  const currentQuestions = currentTest === 'phq9' ? t.phq9Questions : t.gad7Questions;
  const currentAnswers = currentTest === 'phq9' ? phq9Answers : gad7Answers;
  const totalQuestions = currentQuestions.length;

  const handleAnswerChange = (value: string) => {
    const answerValue = parseInt(value);
    if (currentTest === 'phq9') {
      const newAnswers = [...phq9Answers];
      newAnswers[currentQuestion] = answerValue;
      setPhq9Answers(newAnswers);
    } else {
      const newAnswers = [...gad7Answers];
      newAnswers[currentQuestion] = answerValue;
      setGad7Answers(newAnswers);
    }
    console.log(`Answer recorded: ${answerValue} for question ${currentQuestion}`);
  };

  const handleNext = () => {
    if (currentQuestion < totalQuestions - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else if (currentTest === 'phq9') {
      setCurrentTest('gad7');
      setCurrentQuestion(0);
    } else {
      // Complete screening
      console.log('Screening completed', { phq9: phq9Answers, gad7: gad7Answers });
      onComplete({ phq9: phq9Answers, gad7: gad7Answers });
    }
  };

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    } else if (currentTest === 'gad7') {
      setCurrentTest('phq9');
      setCurrentQuestion(8); // Last PHQ-9 question
    }
  };

  const canProceed = currentAnswers[currentQuestion] !== -1;
  const totalProgress = currentTest === 'phq9' 
    ? (currentQuestion + 1) / 16 * 100 
    : ((9 + currentQuestion + 1) / 16) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl shadow-lg">
        <CardHeader className="text-center pb-6">
          <div className="mx-auto mb-4 w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center">
            <ClipboardList className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="font-heading text-2xl text-foreground">
            {currentTest === 'phq9' ? t.phq9Title : t.gad7Title}
          </CardTitle>
          <p className="text-muted-foreground text-sm">
            {t.subtitle}
          </p>
          
          <div className="mt-4 space-y-2">
            <div className="flex justify-between text-sm text-muted-foreground">
              <span>
                {t.progress
                  .replace('{current}', (currentQuestion + 1).toString())
                  .replace('{total}', totalQuestions.toString())}
              </span>
              <span>{Math.round(totalProgress)}%</span>
            </div>
            <Progress value={totalProgress} className="h-2" />
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <h3 className="font-medium text-lg leading-relaxed">
              Over the last 2 weeks, how often have you been bothered by:
            </h3>
            <div className="p-4 bg-primary/5 rounded-xl">
              <p className="font-medium text-base mb-4">
                {currentQuestions[currentQuestion]}
              </p>
              
              <RadioGroup
                value={currentAnswers[currentQuestion]?.toString() || ''}
                onValueChange={handleAnswerChange}
                className="space-y-3"
              >
                {t.options.map((option, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <RadioGroupItem
                      value={index.toString()}
                      id={`option-${index}`}
                      data-testid={`radio-option-${index}`}
                    />
                    <Label
                      htmlFor={`option-${index}`}
                      className="text-sm cursor-pointer flex-1 py-2"
                    >
                      {option}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
          </div>
          
          <div className="flex justify-between pt-4">
            <Button
              variant="outline"
              onClick={currentQuestion === 0 && currentTest === 'phq9' ? onBack : handlePrevious}
              className="flex items-center gap-2"
              data-testid="button-previous"
            >
              <ArrowLeft className="h-4 w-4" />
              {currentQuestion === 0 && currentTest === 'phq9' ? 'Back' : t.previous}
            </Button>
            
            <Button
              onClick={handleNext}
              disabled={!canProceed}
              className="flex items-center gap-2"
              data-testid="button-next"
            >
              {currentQuestion === totalQuestions - 1 && currentTest === 'gad7' 
                ? t.submit 
                : currentQuestion === totalQuestions - 1 && currentTest === 'phq9'
                ? t.switchToGAD7
                : t.next
              }
              <ArrowRight className="h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}