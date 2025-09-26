import AuthForm from '../AuthForm';

export default function AuthFormExample() {
  return (
    <AuthForm
      language="en"
      onAuth={(type, data) => console.log('Auth action:', type, data)}
    />
  );
}