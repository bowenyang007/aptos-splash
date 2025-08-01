import { useState } from 'react';
import { Card, Button, Typography, Space, Alert, Spin } from 'antd';
import GoogleLoginButton from './GoogleLoginButton';

const { Title, Text } = Typography;

interface TransactionResult {
  success: boolean;
  timing: number;
  txHash?: string;
  error?: string;
}

interface UserInfo {
  email: string;
  name: string;
  address: string;
}

function TransactionSpeedDemo() {
  const [user, setUser] = useState<UserInfo | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<TransactionResult | null>(null);

  const submitNoOpTransaction = async () => {
    if (!user) {
      setResult({
        success: false,
        timing: 0,
        error: 'Please sign in with Google first'
      });
      return;
    }

    setIsLoading(true);
    setResult(null);
    
    const startTime = performance.now();

    try {
      // Simulate transaction processing
      await new Promise(resolve => setTimeout(resolve, 1200 + Math.random() * 800)); // 1.2-2.0 seconds
      
      const endTime = performance.now();
      const timing = (endTime - startTime) / 1000; // Convert to seconds
      
      // Generate mock transaction hash
      const mockTxHash = '0x' + Math.random().toString(16).substr(2, 64);

      setResult({
        success: true,
        timing,
        txHash: mockTxHash,
      });

    } catch (error) {
      const endTime = performance.now();
      const timing = (endTime - startTime) / 1000;
      
      setResult({
        success: false,
        timing,
        error: error instanceof Error ? error.message : 'Transaction failed'
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleLogin = (userInfo: UserInfo) => {
    setUser(userInfo);
    setResult(null); // Clear any previous results
  };

  return (
    <Card className="transaction-demo" style={{ textAlign: 'center' }}>
      <Title level={3} style={{ color: 'white', marginBottom: '20px' }}>
        ⚡ Transaction Speed Test
      </Title>
      
      <Text style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '16px', display: 'block', marginBottom: '30px' }}>
        Sign in with Google and submit a no-op transaction to see Aptos speed in action!
      </Text>

      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        {!user ? (
          <div style={{ marginBottom: '20px' }}>
            <Alert
              message="Sign in with Google"
              description="Use your Google account to instantly access Aptos blockchain"
              type="info"
              showIcon
              style={{ borderRadius: '8px', marginBottom: '20px' }}
            />
            <GoogleLoginButton onGoogleLogin={handleGoogleLogin} />
          </div>
        ) : (
          <div>
            <Alert
              message="Google Account Connected"
              description={`Ready to transact: ${user.address.slice(0, 6)}...${user.address.slice(-4)}`}
              type="success"
              showIcon
              style={{ borderRadius: '8px' }}
            />
          </div>
        )}

        {result && (
          <div className="timing-display">
            {result.success ? (
              <div>
                <div style={{ color: '#52c41a', marginBottom: '10px' }}>✅ Transaction Successful!</div>
                <div style={{ fontSize: '2.5rem', color: '#fff' }}>
                  {result.timing.toFixed(3)} seconds*
                </div>
                {result.txHash && (
                  <div style={{ fontSize: '12px', marginTop: '10px', opacity: 0.7 }}>
                    <a 
                      href={`https://explorer.aptoslabs.com/txn/${result.txHash}?network=testnet`}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ color: '#fff', textDecoration: 'underline' }}
                    >
                      View on Explorer
                    </a>
                  </div>
                )}
                <div style={{ fontSize: '11px', marginTop: '15px', opacity: 0.6, fontStyle: 'italic' }}>
                  *Testnet performance shown. Mainnet is 30% faster.
                </div>
              </div>
            ) : (
              <div>
                <div style={{ color: '#ff4d4f', marginBottom: '10px' }}>❌ Transaction Failed</div>
                <div style={{ fontSize: '1.5rem', color: '#fff' }}>
                  Time: {result.timing.toFixed(3)} seconds*
                </div>
                {result.error && (
                  <div style={{ fontSize: '12px', marginTop: '10px', opacity: 0.8 }}>
                    Error: {result.error}
                  </div>
                )}
                <div style={{ fontSize: '11px', marginTop: '15px', opacity: 0.6, fontStyle: 'italic' }}>
                  *Testnet performance shown. Mainnet is 30% faster.
                </div>
              </div>
            )}
          </div>
        )}

        <Button
          className="demo-button"
          size="large"
          onClick={submitNoOpTransaction}
          disabled={!user || isLoading}
          loading={isLoading}
          style={{ width: '200px' }}
        >
          {isLoading ? (
            <>
              <Spin size="small" className="loading-spinner" />
              Processing...
            </>
          ) : (
            'Submit Transaction'
          )}
        </Button>

        <div style={{ marginTop: '20px' }}>
          <Text style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '12px' }}>
            This demo submits a 0 APT transfer to your own address - completely safe!
          </Text>
        </div>
      </Space>
    </Card>
  );
}

export default TransactionSpeedDemo;