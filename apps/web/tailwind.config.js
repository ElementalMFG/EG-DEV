/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  prefix: "",
  theme: {
  	container: {
  		center: true,
  		padding: '2rem',
  		screens: {
  			'2xl': '1400px'
  		}
  	},
  	extend: {
  		colors: {
  			border: 'hsl(var(--border))',
  			input: 'hsl(var(--input))',
  			ring: 'hsl(var(--ring))',
  			background: 'hsl(var(--background))',
  			foreground: 'hsl(var(--foreground))',
  			primary: {
  				DEFAULT: '#000000',
  				foreground: 'hsl(var(--primary-foreground))'
  			},
  			secondary: {
  				DEFAULT: 'hsl(var(--secondary))',
  				foreground: 'hsl(var(--secondary-foreground))'
  			},
  			destructive: {
  				DEFAULT: 'hsl(var(--destructive))',
  				foreground: 'hsl(var(--destructive-foreground))'
  			},
  			muted: {
  				DEFAULT: 'hsl(var(--muted))',
  				foreground: 'hsl(var(--muted-foreground))'
  			},
  			accent: {
  				DEFAULT: 'hsl(var(--accent))',
  				foreground: 'hsl(var(--accent-foreground))',
  				neon: '#00ff88',
  				purple: '#8b5cf6',
  				blue: '#06b6d4'
  			},
  			popover: {
  				DEFAULT: 'hsl(var(--popover))',
  				foreground: 'hsl(var(--popover-foreground))'
  			},
  			card: {
  				DEFAULT: 'hsl(var(--card))',
  				foreground: 'hsl(var(--card-foreground))'
  			},
  			'neon-green': '#00ff88',
  			'neon-blue': '#06b6d4',
  			'neon-purple': '#8b5cf6',
  			'neon-orange': '#ff8500',
  			'neon-pink': '#ff0080',
  			'neon-yellow': '#ffff00',
  			sidebar: {
  				DEFAULT: 'hsl(var(--sidebar-background))',
  				foreground: 'hsl(var(--sidebar-foreground))',
  				primary: 'hsl(var(--sidebar-primary))',
  				'primary-foreground': 'hsl(var(--sidebar-primary-foreground))',
  				accent: 'hsl(var(--sidebar-accent))',
  				'accent-foreground': 'hsl(var(--sidebar-accent-foreground))',
  				border: 'hsl(var(--sidebar-border))',
  				ring: 'hsl(var(--sidebar-ring))'
  			}
  		},
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		},
  		fontFamily: {
  			sans: [
  				'Inter',
  				'sans-serif'
  			]
  		},
  		boxShadow: {
  			'neon-green': '0 0 20px rgba(0, 255, 136, 0.3)',
  			'neon-blue': '0 0 20px rgba(6, 182, 212, 0.3)',
  			'neon-purple': '0 0 20px rgba(139, 92, 246, 0.3)',
  			'neon-orange': '0 0 20px rgba(255, 133, 0, 0.3)',
  			'glow-intense': '0 0 30px rgba(0, 255, 136, 0.6)',
  			professional: '0 8px 32px rgba(0, 0, 0, 0.3)',
  			elevated: '0 12px 48px rgba(0, 0, 0, 0.4)'
  		},
  		backgroundImage: {
  			'gradient-neon': 'linear-gradient(135deg, #00ff88 0%, #06b6d4 100%)',
  			'gradient-audio': 'linear-gradient(135deg, #8b5cf6 0%, #06b6d4 100%)',
  			'gradient-lighting': 'linear-gradient(135deg, #ff8500 0%, #ffff00 100%)',
  			'mesh-dark': 'radial-gradient(circle at 20% 50%, rgba(139, 92, 246, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 20%, rgba(0, 255, 136, 0.1) 0%, transparent 50%), radial-gradient(circle at 40% 80%, rgba(6, 182, 212, 0.1) 0%, transparent 50%)'
  		},
  		keyframes: {
  			'accordion-down': {
  				from: {
  					height: '0'
  				},
  				to: {
  					height: 'var(--radix-accordion-content-height)'
  				}
  			},
  			'accordion-up': {
  				from: {
  					height: 'var(--radix-accordion-content-height)'
  				},
  				to: {
  					height: '0'
  				}
  			},
  			glow: {
  				'0%, 100%': {
  					filter: 'drop-shadow(0 0 10px rgba(0, 255, 136, 0.3))'
  				},
  				'50%': {
  					filter: 'drop-shadow(0 0 20px rgba(0, 255, 136, 0.7))'
  				}
  			},
  			'pulse-neon': {
  				'0%, 100%': {
  					opacity: '1'
  				},
  				'50%': {
  					opacity: '0.7'
  				}
  			},
  			'slide-up': {
  				'0%': {
  					transform: 'translateY(20px)',
  					opacity: '0'
  				},
  				'100%': {
  					transform: 'translateY(0)',
  					opacity: '1'
  				}
  			},
  			'scale-in': {
  				'0%': {
  					transform: 'scale(0.9)',
  					opacity: '0'
  				},
  				'100%': {
  					transform: 'scale(1)',
  					opacity: '1'
  				}
  			}
  		},
  		animation: {
  			'accordion-down': 'accordion-down 0.2s ease-out',
  			'accordion-up': 'accordion-up 0.2s ease-out',
  			glow: 'glow 2s ease-in-out infinite alternate',
  			'pulse-neon': 'pulse-neon 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
  			'slide-up': 'slide-up 0.5s ease-out',
  			'scale-in': 'scale-in 0.3s ease-out'
  		}
  	}
  },
  plugins: [require("tailwindcss-animate")],
}