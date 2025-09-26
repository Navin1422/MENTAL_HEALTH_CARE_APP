import ScreeningTest from '../ScreeningTest';

export default function ScreeningTestExample() {
  return (
    <ScreeningTest
      language="en"
      onComplete={(results) => console.log('Screening completed:', results)}
      onBack={() => console.log('Back to dashboard')}
    />
  );
}