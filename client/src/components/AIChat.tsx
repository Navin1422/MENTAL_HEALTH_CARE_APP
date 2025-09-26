import { useState, useRef, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { MessageCircle, Send, Bot, User, Sparkles } from 'lucide-react';

interface AIChatProps {
  language: 'en' | 'regional';
  userName: string;
}

interface Message {
  id: string;
  type: 'user' | 'bot';
  content: string;
  timestamp: Date;
  suggestions?: string[];
}

export default function AIChat({ language, userName }: AIChatProps) {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const text = {
    en: {
      title: 'AI Mental Health Assistant',
      subtitle: 'Your compassionate companion for mental wellness support',
      placeholder: 'Type your message here...',
      send: 'Send',
      typing: 'AI is typing...',
      suggestions: 'Quick Topics',
      welcomeMessage: `Hello ${userName}! I'm here to provide mental health support and guidance. How are you feeling today?`,
      suggestedTopics: [
        'I feel anxious',
        'Help with stress',
        'Breathing exercises',
        'Sleep problems',
        'Mood tracking'
      ],
      botResponses: {
        anxiety: "I understand you're feeling anxious. That's completely normal and many people experience anxiety. Here are some immediate techniques that can help:\n\n• Try the 5-4-3-2-1 grounding technique\n• Take slow, deep breaths\n• Remember that this feeling will pass\n\nWould you like me to guide you through a breathing exercise?",
        stress: "Stress can be overwhelming, but there are effective ways to manage it. Consider:\n\n• Breaking tasks into smaller steps\n• Taking short breaks throughout your day\n• Practicing mindfulness or meditation\n• Getting adequate sleep and exercise\n\nWhat's causing you the most stress right now?",
        breathing: "Let's practice a simple breathing exercise together:\n\n1. Breathe in slowly for 4 counts\n2. Hold for 4 counts\n3. Breathe out for 6 counts\n4. Repeat 5-10 times\n\nYou can also try our interactive breathing game from the main dashboard. How do you feel about trying this?",
        sleep: "Good sleep is crucial for mental health. Here are some tips:\n\n• Maintain a consistent sleep schedule\n• Create a relaxing bedtime routine\n• Avoid screens 1 hour before bed\n• Keep your bedroom cool and dark\n\nHave you noticed any specific patterns affecting your sleep?",
        mood: "Tracking your mood can provide valuable insights. I recommend:\n\n• Daily mood logging in our app\n• Noting triggers and patterns\n• Celebrating small improvements\n• Sharing data with healthcare providers\n\nWould you like to log your current mood?"
      }
    },
    regional: {
      title: 'AI ذہنی صحت اسسٹنٹ',
      subtitle: 'ذہنی تندرستی کی مدد کے لیے آپ کا رحم دل ساتھی',
      placeholder: 'یہاں اپنا پیغام ٹائپ کریں...',
      send: 'بھیجیں',
      typing: 'AI ٹائپ کر رہا ہے...',
      suggestions: 'فوری موضوعات',
      welcomeMessage: `ہیلو ${userName}! میں ذہنی صحت کی مدد اور رہنمائی فراہم کرنے کے لیے یہاں ہوں۔ آج آپ کیسا محسوس کر رہے ہیں؟`,
      suggestedTopics: [
        'میں بے چین محسوس کرتا ہوں',
        'تناؤ میں مدد',
        'سانس کی مشقیں',
        'نیند کے مسائل',
        'موڈ کا جائزہ'
      ],
      botResponses: {
        anxiety: "میں سمجھ سکتا ہوں کہ آپ بے چین محسوس کر رہے ہیں۔ یہ بالکل طبیعی ہے اور بہت سے لوگ بے چینی کا تجربہ کرتے ہیں۔ یہاں کچھ فوری تکنیکیں ہیں جو مدد کر سکتی ہیں:\n\n• 5-4-3-2-1 گراؤنڈنگ تکنیک آزمائیں\n• آہستہ، گہری سانس لیں\n• یاد رکھیں یہ احساس گزر جائے گا\n\nکیا آپ چاہیں گے کہ میں آپ کو سانس کی مشق میں رہنمائی کروں؟",
        stress: "تناؤ بہت زیادہ ہو سکتا ہے، لیکن اسے سنبھالنے کے مؤثر طریقے ہیں۔ غور کریں:\n\n• کاموں کو چھوٹے حصوں میں تقسیم کریں\n• دن بھر چھوٹے وقفے لیں\n• مراقبہ یا ذہن سازی کی مشق کریں\n• مناسب نیند اور ورزش حاصل کریں\n\nفی الوقت آپ کو سب سے زیادہ کیا چیز تناؤ میں ڈال رہی ہے؟",
        breathing: "آئیے ایک ساتھ سادہ سانس کی مشق کریں:\n\n1. 4 گنتی کے لیے آہستہ سانس اندر لیں\n2. 4 گنتی کے لیے روکیں\n3. 6 گنتی کے لیے سانس باہر نکالیں\n4. 5-10 بار دہرائیں\n\nآپ ہمارے مین ڈیش بورڈ سے انٹرایکٹو سانس کا کھیل بھی آزما سکتے ہیں۔ اس کو آزمانے کے بارے میں آپ کیسا محسوس کرتے ہیں؟",
        sleep: "اچھی نیند ذہنی صحت کے لیے انتہائی اہم ہے۔ یہاں کچھ تجاویز ہیں:\n\n• مستقل نیند کا شیڈول برقرار رکھیں\n• سونے سے پہلے آرام دہ روٹین بنائیں\n• سونے سے 1 گھنٹہ پہلے اسکرین سے بچیں\n• اپنے کمرے کو ٹھنڈا اور اندھیرا رکھیں\n\nکیا آپ نے اپنی نیند کو متاثر کرنے والے کوئی مخصوص پیٹرن دیکھے ہیں؟",
        mood: "اپنے موڈ کا جائزہ لینا قیمتی بصیرت فراہم کر سکتا ہے۔ میں تجویز کرتا ہوں:\n\n• ہمارے ایپ میں روزانہ موڈ لاگ کریں\n• محرکات اور پیٹرن کو نوٹ کریں\n• چھوٹی بہتریوں کا جشن منائیں\n• صحت کی دیکھ بھال فراہم کنندگان کے ساتھ ڈیٹا شیئر کریں\n\nکیا آپ اپنا موجودہ موڈ لاگ کرنا چاہیں گے؟"
      }
    }
  };

  const t = text[language];

  // Initialize with welcome message
  useEffect(() => {
    if (messages.length === 0) {
      const welcomeMessage: Message = {
        id: '1',
        type: 'bot',
        content: t.welcomeMessage,
        timestamp: new Date(),
        suggestions: t.suggestedTopics
      };
      setMessages([welcomeMessage]);
    }
  }, [messages.length, t.welcomeMessage, t.suggestedTopics]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const generateBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('anxious') || lowerMessage.includes('anxiety') || lowerMessage.includes('بے چین')) {
      return t.botResponses.anxiety;
    }
    if (lowerMessage.includes('stress') || lowerMessage.includes('تناؤ')) {
      return t.botResponses.stress;
    }
    if (lowerMessage.includes('breathing') || lowerMessage.includes('breath') || lowerMessage.includes('سانس')) {
      return t.botResponses.breathing;
    }
    if (lowerMessage.includes('sleep') || lowerMessage.includes('نیند')) {
      return t.botResponses.sleep;
    }
    if (lowerMessage.includes('mood') || lowerMessage.includes('موڈ')) {
      return t.botResponses.mood;
    }

    // Default supportive response - todo: integrate OpenAI API
    const defaultResponses = [
      "Thank you for sharing that with me. I'm here to listen and support you. Can you tell me more about what you're experiencing?",
      "I understand this might be difficult to talk about. Remember that seeking help is a sign of strength. How can I best support you right now?",
      "Your feelings are valid, and it's important that you're reaching out. Would you like to explore some coping strategies together?",
      "I'm glad you feel comfortable sharing with me. Mental health is just as important as physical health. What would be most helpful for you today?"
    ];

    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: 'user',
      content: inputMessage,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    console.log('User message sent:', inputMessage);

    // Simulate AI thinking time
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: 'bot',
        content: generateBotResponse(inputMessage),
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
      console.log('Bot response generated');
    }, 1500 + Math.random() * 1000);
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputMessage(suggestion);
    console.log('Suggestion selected:', suggestion);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 via-background to-secondary/5 p-4">
      <div className="max-w-4xl mx-auto">
        <Card className="h-[80vh] shadow-lg flex flex-col">
          <CardHeader className="pb-4 border-b">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center">
                <MessageCircle className="h-5 w-5 text-primary" />
              </div>
              <div>
                <CardTitle className="text-xl font-medium">{t.title}</CardTitle>
                <p className="text-sm text-muted-foreground">{t.subtitle}</p>
              </div>
              <div className="ml-auto flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-primary" />
                <Badge variant="secondary" className="text-xs">AI Powered</Badge>
              </div>
            </div>
          </CardHeader>

          <CardContent className="flex-1 flex flex-col p-0">
            <ScrollArea className="flex-1 p-6">
              <div className="space-y-4">
                {messages.map((message) => (
                  <div
                    key={message.id}
                    className={`flex gap-3 ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    {message.type === 'bot' && (
                      <Avatar className="w-8 h-8 mt-1">
                        <AvatarFallback className="bg-primary/10">
                          <Bot className="h-4 w-4 text-primary" />
                        </AvatarFallback>
                      </Avatar>
                    )}
                    
                    <div className={`max-w-[80%] space-y-2`}>
                      <div
                        className={`rounded-2xl px-4 py-3 ${
                          message.type === 'user'
                            ? 'bg-primary text-primary-foreground ml-auto'
                            : 'bg-secondary text-secondary-foreground'
                        }`}
                      >
                        <p className="text-sm leading-relaxed whitespace-pre-line">
                          {message.content}
                        </p>
                      </div>
                      
                      {message.suggestions && (
                        <div className="flex flex-wrap gap-2 mt-2">
                          <span className="text-xs text-muted-foreground mb-1">{t.suggestions}:</span>
                          <div className="flex flex-wrap gap-1">
                            {message.suggestions.map((suggestion, index) => (
                              <Button
                                key={index}
                                variant="outline"
                                size="sm"
                                className="h-7 text-xs"
                                onClick={() => handleSuggestionClick(suggestion)}
                                data-testid={`button-suggestion-${index}`}
                              >
                                {suggestion}
                              </Button>
                            ))}
                          </div>
                        </div>
                      )}
                      
                      <p className="text-xs text-muted-foreground">
                        {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>

                    {message.type === 'user' && (
                      <Avatar className="w-8 h-8 mt-1">
                        <AvatarFallback className="bg-secondary/10">
                          <User className="h-4 w-4 text-secondary" />
                        </AvatarFallback>
                      </Avatar>
                    )}
                  </div>
                ))}

                {isTyping && (
                  <div className="flex gap-3">
                    <Avatar className="w-8 h-8 mt-1">
                      <AvatarFallback className="bg-primary/10">
                        <Bot className="h-4 w-4 text-primary" />
                      </AvatarFallback>
                    </Avatar>
                    <div className="bg-secondary text-secondary-foreground rounded-2xl px-4 py-3">
                      <p className="text-sm text-muted-foreground italic">{t.typing}</p>
                      <div className="flex gap-1 mt-1">
                        <div className="w-2 h-2 bg-primary/60 rounded-full animate-pulse"></div>
                        <div className="w-2 h-2 bg-primary/60 rounded-full animate-pulse delay-100"></div>
                        <div className="w-2 h-2 bg-primary/60 rounded-full animate-pulse delay-200"></div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
              <div ref={messagesEndRef} />
            </ScrollArea>

            <div className="border-t p-4">
              <div className="flex gap-2">
                <Input
                  placeholder={t.placeholder}
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className="flex-1"
                  data-testid="input-chat-message"
                />
                <Button
                  onClick={handleSendMessage}
                  disabled={!inputMessage.trim() || isTyping}
                  data-testid="button-send-message"
                >
                  <Send className="h-4 w-4" />
                  <span className="sr-only">{t.send}</span>
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}