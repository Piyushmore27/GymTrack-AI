import { Check, Zap, Star, ShieldCheck } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PLANS = [
  {
    name: 'Base Level',
    price: 'Free',
    desc: 'Perfect for beginners starting their fitness journey.',
    features: ['Basic Analytics', 'Standard Workout Library', 'Manual Logging', 'Local AI Assistant (Limited)'],
    accent: 'bg-gray-100 text-gray-500',
    button: 'Current Plan',
    current: true
  },
  {
    name: 'Silver Meta',
    price: '$9.99',
    unit: '/mo',
    desc: 'Advanced tracking for dedicated athletes.',
    features: ['Advanced Biometric Trends', 'Custom Workout Creator', 'CSV Data Export', 'Conversational AI Coach', 'Priority Support'],
    accent: 'bg-accent/10 text-accent border-accent/20',
    button: 'Upgrade to Silver',
    current: false,
    popular: true
  },
  {
    name: 'Platinum Elite',
    price: '$24.99',
    unit: '/mo',
    desc: 'The ultimate professional performance suite.',
    features: ['Full Neural Link Integration', 'Predictive PR Modeling', 'Elite Nutrition Planning', 'Team/Coach Sharing', 'Early Beta Features', '24/7 Biometric Monitoring'],
    accent: 'bg-primary text-white border-primary',
    button: 'Get Platinum',
    current: false
  }
];

export default function Pricing() {
  const navigate = useNavigate();

  return (
    <div className="max-w-5xl mx-auto py-12 px-6 animate-slide-up">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-primary font-display mb-4">Elevate Your Performance</h1>
        <p className="text-text-muted max-w-2xl mx-auto">
          Choose the level of analytical depth that matches your ambition. Lumina Analytics scales with your progress.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-8">
        {PLANS.map((plan) => (
          <div key={plan.name} className={`relative flex flex-col p-8 rounded-3xl border-2 transition-all duration-300 ${plan.current ? 'border-gray-100 bg-white' : plan.popular ? 'border-accent bg-white shadow-xl scale-105 z-10' : 'border-gray-50 bg-white hover:border-primary/20'}`}>
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-accent text-primary text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest">
                Most Popular
              </div>
            )}
            
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 ${plan.accent}`}>
              {plan.name === 'Base Level' && <Zap size={24} />}
              {plan.name === 'Silver Meta' && <Star size={24} />}
              {plan.name === 'Platinum Elite' && <ShieldCheck size={24} />}
            </div>

            <h3 className="text-xl font-bold text-primary mb-1">{plan.name}</h3>
            <div className="flex items-baseline gap-1 mb-4">
              <span className="text-3xl font-bold text-primary font-display">{plan.price}</span>
              {plan.unit && <span className="text-text-muted">{plan.unit}</span>}
            </div>
            
            <p className="text-sm text-text-muted mb-8 leading-relaxed">{plan.desc}</p>

            <div className="space-y-4 mb-10 flex-1">
              {plan.features.map((feature) => (
                <div key={feature} className="flex items-start gap-3">
                  <Check size={16} className={plan.current ? 'text-gray-300' : 'text-accent'} />
                  <span className="text-sm text-primary/80">{feature}</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => plan.current ? navigate('/dashboard') : alert(`Initiating ${plan.name} enrollment...`)}
              className={`w-full py-4 rounded-2xl font-bold text-sm transition-all ${plan.current ? 'bg-gray-50 text-gray-400 cursor-default' : plan.popular ? 'bg-accent text-primary hover:bg-accent/90 shadow-lg' : 'bg-primary text-white hover:bg-primary-light'}`}
            >
              {plan.button}
            </button>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <p className="text-sm text-text-muted">
          All plans include end-to-end biometric encryption. <button className="text-primary font-semibold underline">Privacy Policy</button>
        </p>
      </div>
    </div>
  );
}
