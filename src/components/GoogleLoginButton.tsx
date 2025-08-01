import { useState } from 'react';
import { Button, message } from 'antd';
import { GoogleOutlined } from '@ant-design/icons';

interface GoogleLoginButtonProps {
  style?: React.CSSProperties;
  size?: 'small' | 'middle' | 'large';
  block?: boolean;
  onGoogleLogin?: (userInfo: { email: string; name: string; address: string }) => void;
}

function GoogleLoginButton({ style, size = 'large', block = false, onGoogleLogin }: GoogleLoginButtonProps) {
  const [isLoading, setIsLoading] = useState(false);

  const handleGoogleLogin = async () => {
    setIsLoading(true);
    
    try {
      // Simulate Google OAuth flow
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Simulate successful Google login with mock user data
      const mockUserInfo = {
        email: 'user@gmail.com',
        name: 'Demo User',
        address: '0x' + Math.random().toString(16).substr(2, 40), // Generate random address
      };

      message.success('Successfully signed in with Google!');
      
      if (onGoogleLogin) {
        onGoogleLogin(mockUserInfo);
      }
      
    } catch (error) {
      console.error('Failed to connect with Google:', error);
      message.error('Failed to sign in with Google');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Button
      type="primary"
      size={size}
      block={block}
      icon={<GoogleOutlined />}
      onClick={handleGoogleLogin}
      loading={isLoading}
      style={{
        background: '#4285f4',
        borderColor: '#4285f4',
        fontWeight: 600,
        height: size === 'large' ? '48px' : undefined,
        ...style
      }}
    >
      {isLoading ? 'Signing in...' : 'Continue with Google'}
    </Button>
  );
}

export default GoogleLoginButton;