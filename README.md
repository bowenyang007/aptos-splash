# Aptos Blockchain Showcase

A modern web application showcasing the capabilities of the Aptos blockchain, built with React, TypeScript, and the Aptos TypeScript SDK.

## Features

### 🚀 Interactive Splash Page
- **Fast and Reliable**: Interactive transaction speed demo
- **Real World Assets**: Native tokenization support
- **Developer Friendly**: Easy onboarding and comprehensive tools

### ⚡ Transaction Speed Demo
- **Google Sign-In**: Instant authentication with your Google account
- **No-Op Transaction**: Submit a safe 0 APT transfer to yourself
- **Real-Time Timing**: See precise timing like "1.234 seconds"
- **Explorer Integration**: Direct link to view transaction details

### 🏦 Real World Assets Demo
- **Asset Tokenization**: Choose from real estate, commodities, art, or bonds
- **Interactive Form**: Enter asset details and value
- **Compliance Features**: Demonstrate built-in regulatory support
- **Instant Results**: See your tokenized asset summary

### 👨‍💻 Developer Onboarding Demo
- **4-Step Process**: Google sign-in → SDK → Contract → dApp
- **Progress Tracking**: Real-time progress bar and timing
- **Complete Setup**: Full developer environment in ~20 seconds
- **Ready to Build**: All tools configured and ready

## Getting Started

### Prerequisites
- Node.js (v18 or later)
- npm or yarn
- An Aptos-compatible wallet (Petra, Martian, Pontem, etc.)

### Installation

1. Clone the repository:
\`\`\`bash
git clone <your-repo-url>
cd one-pager
\`\`\`

2. Install dependencies:
\`\`\`bash
npm install
\`\`\`

3. Start the development server:
\`\`\`bash
npm run dev
\`\`\`

4. Open your browser and navigate to `http://localhost:5173`

### Usage

1. **Google Sign-In**: Click "Continue with Google" in any demo section
2. **Instant Access**: Automatically connect to Aptos using your Google account
3. **Try Demos**: Experience transaction speed, asset tokenization, and developer onboarding
4. **View Results**: See real-time results and explore on Aptos Explorer

Each demo works independently with its own Google login button.

## Technical Details

### Built With
- **React 18** - Modern React with hooks
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **Ant Design** - Professional UI components
- **Aptos TypeScript SDK** - Official Aptos integration
- **Aptos Wallet Adapter** - Multi-wallet support

### Transaction Demo
The speed demo performs a simple transaction:
- Function: `0x1::aptos_account::transfer`
- Amount: 0 APT (no-op, completely safe)
- Target: Your own wallet address
- Network: Aptos Testnet

### Google Login Integration
- **Aptos Connect**: Direct Google authentication integration
- **No Wallet Downloads**: Users don't need to install wallet extensions
- **Familiar UX**: Standard Google login flow
- **Instant Access**: Immediate blockchain interaction capability
- **Cross-Platform**: Works on mobile and desktop browsers

## Development

### Available Scripts
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Environment Variables
- `VITE_APTOS_NETWORK` - Network to use (testnet/devnet/mainnet)
- `VITE_APTOS_NODE_URL` - Aptos node URL
- `VITE_APTOS_FAUCET_URL` - Faucet URL for testnet

## Architecture

```
src/
├── components/
│   └── TransactionDemo.tsx    # Interactive speed demo
├── App.tsx                    # Main application component
├── App.css                    # Styling
└── main.tsx                   # Application entry point
```

## Contributing

1. Fork the repository
2. Create your feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is open source and available under the MIT License.