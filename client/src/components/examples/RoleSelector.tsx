import RoleSelector from '../RoleSelector';

export default function RoleSelectorExample() {
  return (
    <RoleSelector 
      onRoleSelect={(role, info) => console.log('Role selected:', role, 'Info:', info)}
      language="en"
    />
  );
}