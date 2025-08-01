import { useState } from 'react';
import { Card, Button, Typography, Space, Alert, Select, Input, InputNumber } from 'antd';
import GoogleLoginButton from './GoogleLoginButton';

const { Title, Text } = Typography;
const { Option } = Select;

interface AssetData {
  type: string;
  name: string;
  value: number;
  description: string;
}

interface UserInfo {
  email: string;
  name: string;
  address: string;
}

function RealWorldAssetsDemo() {
  const [user, setUser] = useState<UserInfo | null>(null);
  const [selectedAsset, setSelectedAsset] = useState<string>('');
  const [assetName, setAssetName] = useState<string>('');
  const [assetValue, setAssetValue] = useState<number>(0);
  const [isCreating, setIsCreating] = useState(false);
  const [createdAsset, setCreatedAsset] = useState<AssetData | null>(null);

  const assetTypes = [
    { value: 'real-estate', label: '🏠 Real Estate', description: 'Property and land assets' },
    { value: 'commodities', label: '🥇 Commodities', description: 'Gold, silver, oil, etc.' },
    { value: 'art', label: '🎨 Art & Collectibles', description: 'Fine art and collectible items' },
    { value: 'bonds', label: '📊 Government Bonds', description: 'Treasury and municipal bonds' },
  ];

  const createAssetDemo = async () => {
    if (!selectedAsset || !assetName || !assetValue) return;

    setIsCreating(true);
    
    // Simulate asset creation process
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const selectedType = assetTypes.find(type => type.value === selectedAsset);
    
    setCreatedAsset({
      type: selectedType?.label || '',
      name: assetName,
      value: assetValue,
      description: selectedType?.description || ''
    });
    
    setIsCreating(false);
  };

  const resetDemo = () => {
    setSelectedAsset('');
    setAssetName('');
    setAssetValue(0);
    setCreatedAsset(null);
  };

  const handleGoogleLogin = (userInfo: UserInfo) => {
    setUser(userInfo);
    setCreatedAsset(null); // Reset any previous demo
  };

  return (
    <Card 
      style={{ 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        border: 'none',
        borderRadius: '16px',
        color: 'white'
      }}
    >
      <Title level={3} style={{ color: 'white', marginBottom: '20px', textAlign: 'center' }}>
        🏦 Tokenize Real World Assets
      </Title>
      
      <Text style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '16px', display: 'block', marginBottom: '30px', textAlign: 'center' }}>
        Experience how Aptos makes it easy to tokenize and manage real-world assets with built-in compliance!
      </Text>

      <Space direction="vertical" size="large" style={{ width: '100%' }}>
        {!user ? (
          <div style={{ textAlign: 'center' }}>
            <Alert
              message="Sign in with Google"
              description="Use your Google account to explore asset tokenization"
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
              description={`Ready to tokenize assets: ${user.address.slice(0, 6)}...${user.address.slice(-4)}`}
              type="success"
              showIcon
              style={{ borderRadius: '8px' }}
            />
          </div>
        )}

        {user && !createdAsset && (
          <div style={{ background: 'rgba(255, 255, 255, 0.1)', padding: '20px', borderRadius: '12px' }}>
            <Space direction="vertical" size="middle" style={{ width: '100%' }}>
              <div>
                <Text style={{ color: 'white', display: 'block', marginBottom: '8px' }}>Asset Type:</Text>
                <Select
                  style={{ width: '100%' }}
                  placeholder="Choose asset type to tokenize"
                  value={selectedAsset}
                  onChange={setSelectedAsset}
                >
                  {assetTypes.map(type => (
                    <Option key={type.value} value={type.value}>
                      {type.label}
                    </Option>
                  ))}
                </Select>
              </div>
              
              <div>
                <Text style={{ color: 'white', display: 'block', marginBottom: '8px' }}>Asset Name:</Text>
                <Input
                  placeholder="e.g., Manhattan Apartment 5A, Gold Bar #12345"
                  value={assetName}
                  onChange={(e) => setAssetName(e.target.value)}
                />
              </div>
              
              <div>
                <Text style={{ color: 'white', display: 'block', marginBottom: '8px' }}>Asset Value (USD):</Text>
                <InputNumber
                  style={{ width: '100%' }}
                  placeholder="Enter asset value"
                  value={assetValue}
                  onChange={(value) => setAssetValue(value || 0)}
                  formatter={value => `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')}
                  parser={(value) => Number(value?.replace(/\$\s?|(,*)/g, '') || 0)}
                />
              </div>
            </Space>
          </div>
        )}

        {createdAsset && (
          <div style={{ 
            background: 'rgba(82, 196, 26, 0.2)', 
            padding: '20px', 
            borderRadius: '12px',
            border: '2px solid rgba(82, 196, 26, 0.5)'
          }}>
            <div style={{ textAlign: 'center', marginBottom: '15px' }}>
              <Text style={{ color: '#52c41a', fontSize: '18px', fontWeight: 'bold' }}>
                ✅ Asset Successfully Tokenized!
              </Text>
            </div>
            
            <Space direction="vertical" size="small" style={{ width: '100%' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <Text style={{ color: 'rgba(255, 255, 255, 0.8)' }}>Type:</Text>
                <Text style={{ color: 'white', fontWeight: 'bold' }}>{createdAsset.type}</Text>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <Text style={{ color: 'rgba(255, 255, 255, 0.8)' }}>Name:</Text>
                <Text style={{ color: 'white', fontWeight: 'bold' }}>{createdAsset.name}</Text>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <Text style={{ color: 'rgba(255, 255, 255, 0.8)' }}>Value:</Text>
                <Text style={{ color: 'white', fontWeight: 'bold' }}>
                  ${createdAsset.value.toLocaleString()}
                </Text>
              </div>
              <div style={{ marginTop: '10px', padding: '10px', background: 'rgba(255, 255, 255, 0.1)', borderRadius: '8px' }}>
                <Text style={{ color: 'rgba(255, 255, 255, 0.9)', fontSize: '12px' }}>
                  🔒 Your asset is now tokenized with built-in compliance, fractional ownership support, 
                  and seamless DeFi integration on Aptos!
                </Text>
              </div>
            </Space>
          </div>
        )}

        <div style={{ textAlign: 'center' }}>
          {!createdAsset ? (
            <Button
              className="demo-button"
              size="large"
              onClick={createAssetDemo}
              disabled={!user || !selectedAsset || !assetName || !assetValue || isCreating}
              loading={isCreating}
              style={{ width: '200px' }}
            >
              {isCreating ? 'Tokenizing...' : 'Tokenize Asset'}
            </Button>
          ) : (
            <Button
              className="demo-button"
              size="large"
              onClick={resetDemo}
              style={{ width: '200px', background: '#1890ff' }}
            >
              Try Another Asset
            </Button>
          )}
        </div>

        <div style={{ textAlign: 'center', marginTop: '20px' }}>
          <Text style={{ color: 'rgba(255, 255, 255, 0.7)', fontSize: '12px' }}>
            This demo simulates asset tokenization - showcasing Aptos' native RWA capabilities!
          </Text>
        </div>
      </Space>
    </Card>
  );
}

export default RealWorldAssetsDemo;