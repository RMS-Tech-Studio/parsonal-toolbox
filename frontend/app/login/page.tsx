import React from 'react';
import { BGPattern } from "@/components/ui/bg-pattern";
import LoginForm from '@/components/forms/login-form';

const LoginPage = () => {
  return (
    <div>
      <BGPattern variant="dots" mask="fade-center" fill='var(--foreground)' />
      <LoginForm/>
    </div>
  );
};

export default LoginPage;