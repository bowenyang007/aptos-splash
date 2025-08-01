import { Layout, Typography, Card, Row, Col, Space } from 'antd';
import TransactionSpeedDemo from './components/TransactionSpeedDemo';
import RealWorldAssetsDemo from './components/RealWorldAssetsDemo';
import DeveloperOnboardingDemo from './components/DeveloperOnboardingDemo';
import './App.css';

const { Header, Content, Footer } = Layout;
const { Title, Text } = Typography;

function App() {
  return (
    <Layout className="layout">
        <Header style={{ 
          background: '#001529', 
          padding: '0 50px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <Title level={3} style={{ color: 'white', margin: 0 }}>
            Aptos Blockchain
          </Title>
        </Header>
        
        <Content style={{ padding: '50px' }}>
          <div style={{ maxWidth: 1200, margin: '0 auto' }}>
            {/* Hero Section */}
            <div style={{ textAlign: 'center', marginBottom: '80px' }}>
              <Title level={1} style={{ fontSize: '3.5rem', marginBottom: '20px' }}>
                Experience the Future of Blockchain
              </Title>
              <Text style={{ fontSize: '1.2rem', color: '#666' }}>
                Discover why Aptos is the next-generation blockchain built for speed, security, and scalability
              </Text>
            </div>

            {/* Benefits & Demos Section */}
            <Space direction="vertical" size={80} style={{ width: '100%' }}>
              {/* Fast and Reliable Demo */}
              <div>
                <Row gutter={[48, 32]} align="middle">
                  <Col xs={24} lg={10}>
                    <Card
                      style={{ height: '100%', textAlign: 'center' }}
                      bodyStyle={{ padding: '40px 24px' }}
                    >
                      <div style={{ fontSize: '4rem', marginBottom: '20px' }}>⚡</div>
                      <Title level={2}>Fast and Reliable</Title>
                      <Text style={{ fontSize: '16px', lineHeight: '1.6' }}>
                        Experience lightning-fast transaction speeds with our state-of-the-art 
                        consensus mechanism. Built for real-world scale with sub-second finality.
                      </Text>
                    </Card>
                  </Col>
                  <Col xs={24} lg={14}>
                    <TransactionSpeedDemo />
                  </Col>
                </Row>
              </div>

              {/* Real World Assets Demo */}
              <div>
                <Row gutter={[48, 32]} align="middle">
                  <Col xs={24} lg={14}>
                    <RealWorldAssetsDemo />
                  </Col>
                  <Col xs={24} lg={10}>
                    <Card
                      style={{ height: '100%', textAlign: 'center' }}
                      bodyStyle={{ padding: '40px 24px' }}
                    >
                      <div style={{ fontSize: '4rem', marginBottom: '20px' }}>🏦</div>
                      <Title level={2}>Real World Assets</Title>
                      <Text style={{ fontSize: '16px', lineHeight: '1.6' }}>
                        Native support for tokenizing and managing real-world assets 
                        with built-in compliance, regulatory features, and seamless DeFi integration.
                      </Text>
                    </Card>
                  </Col>
                </Row>
              </div>

              {/* Developer Onboarding Demo */}
              <div>
                <Row gutter={[48, 32]} align="middle">
                  <Col xs={24} lg={10}>
                    <Card
                      style={{ height: '100%', textAlign: 'center' }}
                      bodyStyle={{ padding: '40px 24px' }}
                    >
                      <div style={{ fontSize: '4rem', marginBottom: '20px' }}>👨‍💻</div>
                      <Title level={2}>Developer Friendly</Title>
                      <Text style={{ fontSize: '16px', lineHeight: '1.6' }}>
                        Easy onboarding with comprehensive tools, SDKs, and documentation. 
                        Build faster with Move programming language and rich ecosystem.
                      </Text>
                    </Card>
                  </Col>
                  <Col xs={24} lg={14}>
                    <DeveloperOnboardingDemo />
                  </Col>
                </Row>
              </div>
            </Space>
          </div>
        </Content>
        
        <Footer style={{ textAlign: 'center', background: '#f0f2f5' }}>
          <Space direction="vertical">
            <Text>Built with Aptos TypeScript SDK</Text>
            <Text type="secondary">
              © 2024 Aptos Blockchain Showcase. Experience the power of next-gen blockchain.
            </Text>
          </Space>
        </Footer>
      </Layout>
  );
}

export default App;