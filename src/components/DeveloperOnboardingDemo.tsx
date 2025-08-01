import { useState } from 'react';
import { Card, Button, Typography, Space, Alert, Steps, Progress } from 'antd';
import GoogleLoginButton from './GoogleLoginButton';

const { Title, Text } = Typography;

interface OnboardingStep {
  title: string;
  description: string;
  completed: boolean;
  duration: number;
}

interface UserInfo {
  email: string;
  name: string;
  address: string;
}

function DeveloperOnboardingDemo() {
  const [user, setUser] = useState<UserInfo | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [isOnboarding, setIsOnboarding] = useState(false);
  const [totalTime, setTotalTime] = useState(0);
  const [progress, setProgress] = useState(0);

  const onboardingSteps: OnboardingStep[] = [
    {
      title: "🔗 Google Sign-In",
      description: "Seamless Google authentication",
      completed: !!user,
      duration: 5
    },
    {
      title: "📚 Access SDK",
      description: "TypeScript SDK auto-configured",
      completed: false,
      duration: 3
    },
    {
      title: "⚡ Deploy Contract",
      description: "One-command Move deployment",
      completed: false,
      duration: 8
    },
    {
      title: "🎉 Build dApp",
      description: "Full-stack development ready",
      completed: false,
      duration: 4
    }
  ];

  const [steps, setSteps] = useState(onboardingSteps);

  const startOnboarding = async () => {
    if (!user) return;
    
    setIsOnboarding(true);
    setCurrentStep(1);
    setTotalTime(0);
    setProgress(0);

    // Simulate each step
    for (let i = 1; i < steps.length; i++) {
      const step = steps[i];
      const stepDuration = step.duration * 1000; // Convert to milliseconds
      const stepStartTime = Date.now();
      
      // Animate progress for this step
      const interval = setInterval(() => {
        const elapsed = Date.now() - stepStartTime;
        const stepProgress = Math.min(elapsed / stepDuration, 1);
        const totalProgress = ((i - 1) / (steps.length - 1)) + (stepProgress / (steps.length - 1));
        
        setProgress(totalProgress * 100);
        setTotalTime(prev => prev + 0.1);
        
        if (stepProgress >= 1) {
          clearInterval(interval);
          setSteps(prev => prev.map((s, idx) => 
            idx === i ? { ...s, completed: true } : s
          ));
          setCurrentStep(i + 1);
        }
      }, 100);
      
      await new Promise(resolve => setTimeout(resolve, stepDuration));
    }
    
    setIsOnboarding(false);
    setProgress(100);
  };

  const resetDemo = () => {
    setCurrentStep(0);
    setIsOnboarding(false);
    setTotalTime(0);
    setProgress(0);
    setSteps(onboardingSteps.map((step, idx) => ({
      ...step,
      completed: idx === 0 ? !!user : false
    })));
  };

  const handleGoogleLogin = (userInfo: UserInfo) => {
    setUser(userInfo);
    // Update the first step as completed
    setSteps(prev => prev.map((step, idx) => 
      idx === 0 ? { ...step, completed: true } : step
    ));
  };

  const allCompleted = steps.every(step => step.completed);

  return (
    <Card 
      style={{ 
        background: 'linear-gradient(135deg, #52c41a 0%, #389e0d 100%)',
        border: 'none',
        borderRadius: '16px',
        color: 'white'
      }}
    >
      <Title level={3} style={{ color: 'white', marginBottom: '20px', textAlign: 'center' }}>
        👨‍💻 Developer Onboarding
      </Title>
      
      <Text style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '16px', display: 'block', marginBottom: '30px', textAlign: 'center' }}>
        Experience how fast you can get from zero to building on Aptos!
      </Text>

      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        {!user ? (
          <div style={{ textAlign: 'center' }}>
            <Alert
              message="Start Your Journey"
              description="Sign in with Google to begin your developer experience"
              type="info"
              showIcon
              style={{ borderRadius: '8px', marginBottom: '20px' }}
            />
            <GoogleLoginButton onGoogleLogin={handleGoogleLogin} />
          </div>
        ) : (
          <div>
            <Alert
              message="Ready to Build!"
              description={`Developer account: ${user.address.slice(0, 6)}...${user.address.slice(-4)}`}
              type="success"
              showIcon
              style={{ borderRadius: '8px' }}
            />
          </div>
        )}

        {user && (
          <div style={{ background: 'rgba(255, 255, 255, 0.1)', padding: '24px', borderRadius: '12px' }}>
            <Steps
              current={currentStep}
              direction="vertical"
              size="small"
              items={steps.map((step, index) => ({
                title: <span style={{ color: 'white' }}>{step.title}</span>,
                description: <span style={{ color: 'rgba(255, 255, 255, 0.8)' }}>{step.description}</span>,
                status: step.completed ? 'finish' : (index === currentStep && isOnboarding) ? 'process' : 'wait'
              }))}
            />
          </div>
        )}

        {isOnboarding && (
          <div style={{ background: 'rgba(255, 255, 255, 0.1)', padding: '20px', borderRadius: '12px' }}>
            <div style={{ marginBottom: '15px', textAlign: 'center' }}>
              <Text style={{ color: 'white', fontSize: '16px' }}>
                Onboarding in progress...
              </Text>
            </div>
            <Progress 
              percent={progress}
              strokeColor={{
                '0%': '#108ee9',
                '100%': '#87d068',
              }}
              trailColor="rgba(255, 255, 255, 0.2)"
            />
            <div style={{ textAlign: 'center', marginTop: '10px' }}>
              <Text style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '14px' }}>
                Time elapsed: {totalTime.toFixed(1)} seconds
              </Text>
            </div>
          </div>
        )}

        {allCompleted && !isOnboarding && (
          <div style={{ 
            background: 'rgba(255, 255, 255, 0.15)', 
            padding: '20px', 
            borderRadius: '12px',
            textAlign: 'center'
          }}>
            <div style={{ marginBottom: '15px' }}>
              <Text style={{ color: '#fff', fontSize: '18px', fontWeight: 'bold' }}>
                🎉 Congratulations! You're ready to build on Aptos!
              </Text>
            </div>
            <div style={{ marginBottom: '15px' }}>
              <Text style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '16px' }}>
                Total onboarding time: {totalTime.toFixed(1)} seconds
              </Text>
            </div>
            <Space direction="vertical" size="small">
              <Text style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '14px' }}>
                ✅ Google Account Connected
              </Text>
              <Text style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '14px' }}>
                ✅ TypeScript SDK Configured
              </Text>
              <Text style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '14px' }}>
                ✅ Smart Contract Deployed
              </Text>
              <Text style={{ color: 'rgba(255, 255, 255, 0.8)', fontSize: '14px' }}>
                ✅ dApp Template Ready
              </Text>
            </Space>
          </div>
        )}

        <div style={{ textAlign: 'center' }}>
          {!allCompleted ? (
            <Button
              className="demo-button"
              size="large"
              onClick={startOnboarding}
              disabled={!user || isOnboarding}
              loading={isOnboarding}
              style={{ width: '200px' }}
            >
              {isOnboarding ? 'Setting Up...' : 'Start Building'}
            </Button>
          ) : (
            <Button
              className="demo-button"
              size="large"
              onClick={resetDemo}
              style={{ width: '200px', background: '#1890ff' }}
            >
              Try Again
            </Button>
          )}
        </div>

        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          <Text style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '12px' }}>
            This demo simulates the complete developer onboarding experience on Aptos!
          </Text>
        </div>
      </Space>
    </Card>
  );
}

export default DeveloperOnboardingDemo;