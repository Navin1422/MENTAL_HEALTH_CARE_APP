import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Heart, 
  Brain, 
  Gamepad2, 
  MessageCircle, 
  Shield, 
  Users,
  Star,
  ArrowRight,
  CheckCircle
} from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
  onSignIn: () => void;
}

export default function LandingPage({ onGetStarted, onSignIn }: LandingPageProps) {
  const [selectedLanguage, setSelectedLanguage] = useState<'en' | 'regional'>('en');

  const text = {
    en: {
      title: 'Swizzle AI',
      subtitle: 'Mental Health Support for Jammu & Kashmir',
      tagline: 'Your compassionate companion for mental wellness, designed specifically for students, doctors, and college management.',
      getStarted: 'Get Started',
      signIn: 'Sign In',
      forStudents: 'For Students',
      forDoctors: 'For Doctors',
      forColleges: 'For College Management',
      studentFeatures: [
        'Complete PHQ-9 & GAD-7 mental health screenings',
        'Play therapeutic games for stress relief',
        'Chat with AI mental health assistant',
        'Track mood and wellness progress',
        'Access personalized resource recommendations'
      ],
      doctorFeatures: [
        'Manage patient appointments efficiently',
        'Review student screening results',
        'Set availability and schedule management',
        'Secure patient communication platform',
        'Professional mental health tools'
      ],
      collegeFeatures: [
        'Monitor student mental health analytics',
        'Track improvement and engagement metrics',
        'Export anonymized data for reports',
        'Access to network of qualified doctors',
        'Institutional wellness dashboard'
      ],
      testimonials: 'What Users Say',
      about: 'About Swizzle AI',
      aboutText: 'Developed specifically for the unique cultural and linguistic needs of Jammu & Kashmir, Swizzle AI combines evidence-based mental health practices with modern technology. Our platform supports both English and regional languages, ensuring accessible mental health care for all.',
      features: 'Key Features',
      privacy: 'Privacy & Security',
      privacyText: 'Your mental health data is protected with enterprise-grade security. We follow strict privacy guidelines and never share personal information without explicit consent.',
      support: '24/7 Support',
      supportText: 'Access help and resources anytime. Our AI assistant provides immediate support, while qualified professionals are available for serious concerns.',
      games: 'Therapeutic Games',
      gamesText: 'Interactive activities designed by mental health professionals to reduce stress, anxiety, and depression through engaging gameplay.',
      multilingual: 'Multilingual Support',
      multilingualText: 'Complete support for English and regional languages (Urdu/Kashmiri) to ensure accessibility for all users in Jammu & Kashmir.'
    },
    regional: {
      title: 'سوِزل AI',
      subtitle: 'جموں و کشمیر کے لیے ذہنی صحت کی مدد',
      tagline: 'ذہنی تندرستی کے لیے آپ کا رحم دل ساتھی، خاص طور پر طلباء، ڈاکٹرز، اور کالج انتظامیہ کے لیے ڈیزائن کیا گیا ہے۔',
      getStarted: 'شروع کریں',
      signIn: 'لاگ ان کریں',
      forStudents: 'طلباء کے لیے',
      forDoctors: 'ڈاکٹرز کے لیے',
      forColleges: 'کالج انتظامیہ کے لیے',
      studentFeatures: [
        'PHQ-9 اور GAD-7 ذہنی صحت کی مکمل جانچ',
        'تناؤ کی کمی کے لیے علاجی کھیل کھیلیں',
        'AI ذہنی صحت اسسٹنٹ سے بات چیت',
        'موڈ اور تندرستی کی پیش قدمی کا جائزہ',
        'ذاتی وسائل کی سفارشات تک رسائی'
      ],
      doctorFeatures: [
        'مریضوں کی ملاقاتوں کا موثر انتظام',
        'طلباء کی جانچ کے نتائج کا جائزہ',
        'دستیابی اور شیڈول کا انتظام',
        'محفوظ مریض رابطہ پلیٹ فارم',
        'پیشہ ورانہ ذہنی صحت کے آلات'
      ],
      collegeFeatures: [
        'طلباء کی ذہنی صحت کے اعداد و شمار کی نگرانی',
        'بہتری اور مشغولیت کی پیمائش',
        'رپورٹس کے لیے گمنام ڈیٹا ایکسپورٹ',
        'قابل ڈاکٹرز کے نیٹ ورک تک رسائی',
        'ادارہ جاتی تندرستی ڈیش بورڈ'
      ],
      testimonials: 'صارفین کیا کہتے ہیں',
      about: 'سوِزل AI کے بارے میں',
      aboutText: 'جموں و کشمیر کی منفرد ثقافتی اور لسانی ضروریات کے لیے خاص طور پر تیار کیا گیا، سوِزل AI ثبوت پر مبنی ذہنی صحت کے طریقوں کو جدید ٹکنالوجی کے ساتھ ملاتا ہے۔',
      features: 'اہم خصوصیات',
      privacy: 'رازداری اور سیکیورٹی',
      privacyText: 'آپ کا ذہنی صحت کا ڈیٹا انٹرپرائز گریڈ سیکیورٹی کے ساتھ محفوظ ہے۔',
      support: '24/7 مدد',
      supportText: 'کسی بھی وقت مدد اور وسائل تک رسائی۔ ہمارا AI اسسٹنٹ فوری مدد فراہم کرتا ہے۔',
      games: 'علاجی کھیل',
      gamesText: 'ذہنی صحت کے پیشہ ور افراد کے ذریعہ ڈیزائن کیے گئے تعاملی سرگرمیاں۔',
      multilingual: 'کثیر لسانی مدد',
      multilingualText: 'انگریزی اور علاقائی زبانوں (اردو/کشمیری) کے لیے مکمل مدد۔'
    }
  };

  const t = text[selectedLanguage];

  // Mock testimonials - todo: remove mock functionality
  const testimonials = [
    {
      name: selectedLanguage === 'en' ? 'Sarah Ahmed' : 'سارہ احمد',
      role: selectedLanguage === 'en' ? 'Student, University of Kashmir' : 'طالبہ، جامعہ کشمیر',
      text: selectedLanguage === 'en' 
        ? 'Swizzle AI helped me understand my mental health better. The games are really calming and the AI assistant is always there when I need support.'
        : 'سوِزل AI نے میری ذہنی صحت کو بہتر سمجھنے میں مدد کی۔ کھیل واقعی پرسکون ہیں اور AI اسسٹنٹ ہمیشہ موجود ہے۔'
    },
    {
      name: selectedLanguage === 'en' ? 'Dr. Ahmad Khan' : 'ڈاکٹر احمد خان',
      role: selectedLanguage === 'en' ? 'Psychiatrist' : 'ماہر نفسیات',
      text: selectedLanguage === 'en'
        ? 'As a mental health professional, I appreciate how Swizzle AI makes screening and patient management so efficient while respecting cultural sensitivities.'
        : 'بطور ذہنی صحت کے پیشہ ور، میں اس بات کی تعریف کرتا ہوں کہ سوِزل AI جانچ اور مریض کے انتظام کو کتنا موثر بناتا ہے۔'
    }
  ];

  const features = [
    {
      icon: Brain,
      title: selectedLanguage === 'en' ? 'Evidence-Based Screening' : 'ثبوت پر مبنی جانچ',
      description: selectedLanguage === 'en' 
        ? 'Standardized PHQ-9 and GAD-7 assessments for accurate mental health evaluation'
        : 'درست ذہنی صحت کی تشخیص کے لیے معیاری PHQ-9 اور GAD-7 تشخیص'
    },
    {
      icon: Gamepad2,
      title: t.games,
      description: t.gamesText
    },
    {
      icon: MessageCircle,
      title: selectedLanguage === 'en' ? 'AI Mental Health Assistant' : 'AI ذہنی صحت اسسٹنٹ',
      description: selectedLanguage === 'en'
        ? 'Intelligent chatbot providing 24/7 mental health support and guidance'
        : 'ذہنی صحت کی 24/7 مدد اور رہنمائی فراہم کرنے والا ذہین چیٹ بوٹ'
    },
    {
      icon: Shield,
      title: t.privacy,
      description: t.privacyText
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-md border-b">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-primary/10 rounded-xl flex items-center justify-center">
              <Heart className="h-5 w-5 text-primary" />
            </div>
            <h1 className="font-heading text-xl font-semibold">{t.title}</h1>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="flex gap-2">
              <Button
                variant={selectedLanguage === 'en' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setSelectedLanguage('en')}
                data-testid="button-language-en"
              >
                English
              </Button>
              <Button
                variant={selectedLanguage === 'regional' ? 'default' : 'ghost'}
                size="sm"
                onClick={() => setSelectedLanguage('regional')}
                data-testid="button-language-regional"
              >
                اردو
              </Button>
            </div>
            
            <Button 
              variant="ghost" 
              onClick={onSignIn}
              data-testid="button-header-signin"
            >
              {t.signIn}
            </Button>
            <Button 
              onClick={onGetStarted}
              data-testid="button-header-getstarted"
            >
              {t.getStarted}
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <Badge variant="secondary" className="mb-6">
            {t.subtitle}
          </Badge>
          
          <h2 className="font-heading text-4xl md:text-6xl font-bold text-foreground mb-6 leading-tight">
            {t.title}
          </h2>
          
          <p className="text-xl text-muted-foreground mb-8 max-w-3xl mx-auto leading-relaxed">
            {t.tagline}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg" 
              className="text-base px-8"
              onClick={onGetStarted}
              data-testid="button-hero-getstarted"
            >
              {t.getStarted}
              <ArrowRight className="h-4 w-4 ml-2" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="text-base px-8"
              onClick={onSignIn}
              data-testid="button-hero-signin"
            >
              {t.signIn}
            </Button>
          </div>
        </div>
      </section>

      {/* Features for Different Users */}
      <section className="py-16 px-4 bg-secondary/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="font-heading text-3xl font-semibold mb-4">{t.features}</h3>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Students */}
            <Card className="shadow-sm hover-elevate">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
                  <Users className="h-6 w-6 text-primary" />
                </div>
                <h4 className="font-heading text-xl font-semibold mb-4">{t.forStudents}</h4>
                <ul className="space-y-3">
                  {t.studentFeatures.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3 text-sm">
                      <CheckCircle className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Doctors */}
            <Card className="shadow-sm hover-elevate">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-secondary/10 rounded-2xl flex items-center justify-center mb-4">
                  <Heart className="h-6 w-6 text-secondary" />
                </div>
                <h4 className="font-heading text-xl font-semibold mb-4">{t.forDoctors}</h4>
                <ul className="space-y-3">
                  {t.doctorFeatures.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3 text-sm">
                      <CheckCircle className="h-4 w-4 text-secondary mt-0.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* College Management */}
            <Card className="shadow-sm hover-elevate">
              <CardContent className="p-8">
                <div className="w-12 h-12 bg-accent/10 rounded-2xl flex items-center justify-center mb-4">
                  <Brain className="h-6 w-6 text-accent" />
                </div>
                <h4 className="font-heading text-xl font-semibold mb-4">{t.forColleges}</h4>
                <ul className="space-y-3">
                  {t.collegeFeatures.map((feature, index) => (
                    <li key={index} className="flex items-start gap-3 text-sm">
                      <CheckCircle className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Key Features */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="shadow-sm text-center hover-elevate">
                <CardContent className="p-6">
                  <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="h-6 w-6 text-primary" />
                  </div>
                  <h4 className="font-medium mb-2">{feature.title}</h4>
                  <p className="text-sm text-muted-foreground">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 px-4 bg-primary/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="font-heading text-3xl font-semibold mb-4">{t.testimonials}</h3>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="shadow-sm">
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    "{testimonial.text}"
                  </p>
                  <div>
                    <p className="font-medium text-sm">{testimonial.name}</p>
                    <p className="text-xs text-muted-foreground">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="font-heading text-3xl font-semibold mb-6">{t.about}</h3>
          <p className="text-lg text-muted-foreground leading-relaxed mb-8">
            {t.aboutText}
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 text-left">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-chart-2/10 rounded-lg flex items-center justify-center">
                  <MessageCircle className="h-4 w-4 text-chart-2" />
                </div>
                <h4 className="font-medium">{t.multilingual}</h4>
              </div>
              <p className="text-sm text-muted-foreground">{t.multilingualText}</p>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-chart-3/10 rounded-lg flex items-center justify-center">
                  <Heart className="h-4 w-4 text-chart-3" />
                </div>
                <h4 className="font-medium">{t.support}</h4>
              </div>
              <p className="text-sm text-muted-foreground">{t.supportText}</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-primary/10">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="font-heading text-3xl font-semibold mb-4">
            {selectedLanguage === 'en' 
              ? 'Ready to Start Your Mental Wellness Journey?' 
              : 'اپنے ذہنی تندرستی کے سفر کو شروع کرنے کے لیے تیار ہیں؟'
            }
          </h3>
          <p className="text-muted-foreground mb-8">
            {selectedLanguage === 'en'
              ? 'Join thousands of students and healthcare professionals in Jammu & Kashmir who are already using Swizzle AI for better mental health support.'
              : 'جموں و کشمیر میں ہزاروں طلباء اور صحت کی دیکھ بھال کے پیشہ ور افراد کے ساتھ شامل ہوں جو بہتر ذہنی صحت کی مدد کے لیے سوِزل AI استعمال کر رہے ہیں۔'
            }
          </p>
          <Button 
            size="lg" 
            className="text-base px-8"
            onClick={onGetStarted}
            data-testid="button-cta-getstarted"
          >
            {t.getStarted}
            <ArrowRight className="h-4 w-4 ml-2" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t">
        <div className="max-w-7xl mx-auto text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-8 h-8 bg-primary/10 rounded-xl flex items-center justify-center">
              <Heart className="h-5 w-5 text-primary" />
            </div>
            <span className="font-heading text-lg font-semibold">{t.title}</span>
          </div>
          <p className="text-sm text-muted-foreground">
            {selectedLanguage === 'en'
              ? '© 2024 Swizzle AI. Developed for the mental wellness of Jammu & Kashmir.'
              : '© 2024 سوِزل AI۔ جموں و کشمیر کی ذہنی تندرستی کے لیے تیار کیا گیا۔'
            }
          </p>
        </div>
      </footer>
    </div>
  );
}