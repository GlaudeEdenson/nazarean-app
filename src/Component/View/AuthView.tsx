import React from 'react';
import LoginForm from '../Auth/LoginForm';

function AuthView() {
    return (
      <div className="flex items-center justify-center h-screen p-4">
        <LoginForm />
      </div>
    );
}

export default AuthView;