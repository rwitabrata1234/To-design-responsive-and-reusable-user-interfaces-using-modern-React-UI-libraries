
import React, { useState } from 'react';

// --- Reusable Atomic Components ---

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  isLoading, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center rounded-lg font-medium transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-indigo-600 text-white hover:bg-indigo-700 focus:ring-indigo-500 shadow-sm",
    secondary: "bg-slate-800 text-white hover:bg-slate-900 focus:ring-slate-700 shadow-sm",
    outline: "bg-white border border-slate-300 text-slate-700 hover:bg-slate-50 focus:ring-slate-200 shadow-sm",
    ghost: "bg-transparent text-slate-600 hover:bg-slate-100 focus:ring-slate-100",
    danger: "bg-red-500 text-white hover:bg-red-600 focus:ring-red-400 shadow-sm",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-xs",
    md: "px-4 py-2 text-sm",
    lg: "px-6 py-3 text-base",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading && (
        <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-current" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
      )}
      {children}
    </button>
  );
};

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

const Input: React.FC<InputProps> = ({ label, error, helperText, className = '', ...props }) => {
  return (
    <div className="w-full space-y-1.5">
      {label && <label className="block text-sm font-semibold text-slate-700">{label}</label>}
      <input
        className={`block w-full px-4 py-2 bg-white border ${error ? 'border-red-500' : 'border-slate-300'} rounded-lg text-slate-900 focus:outline-none focus:ring-2 ${error ? 'focus:ring-red-200' : 'focus:ring-indigo-100'} focus:border-indigo-500 transition-all ${className}`}
        {...props}
      />
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
      {!error && helperText && <p className="text-xs text-slate-500 mt-1">{helperText}</p>}
    </div>
  );
};

const Card: React.FC<{ title: string; children: React.ReactNode; footer?: React.ReactNode }> = ({ title, children, footer }) => (
  <div className="bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm">
    <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
      <h3 className="font-bold text-slate-800">{title}</h3>
    </div>
    <div className="p-6">
      {children}
    </div>
    {footer && (
      <div className="px-6 py-4 border-t border-slate-100 bg-slate-50/30 flex justify-end gap-2">
        {footer}
      </div>
    )}
  </div>
);

// --- Page Component ---

const CustomUI: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSimulateLoad = () => {
    setIsLoading(true);
    setTimeout(() => setIsLoading(false), 2000);
  };

  return (
    <div className="p-8 space-y-12 bg-slate-50 min-h-full">
      <header className="max-w-4xl">
        <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">Custom Design System</h2>
        <p className="mt-2 text-lg text-slate-600">
          A showcase of reusable Tailwind components designed for consistency and scale.
        </p>
      </header>

      {/* Buttons Section */}
      <section className="space-y-6">
        <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Buttons & Actions</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card title="Variant Showcase">
            <div className="flex flex-wrap gap-3">
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Danger</Button>
            </div>
          </Card>
          <Card title="Sizes & States">
            <div className="flex flex-wrap items-center gap-3">
              <Button size="sm">Small</Button>
              <Button size="md">Medium</Button>
              <Button size="lg">Large</Button>
              <Button isLoading={isLoading} onClick={handleSimulateLoad}>
                {isLoading ? 'Loading...' : 'Click to Load'}
              </Button>
            </div>
          </Card>
        </div>
      </section>

      {/* Forms Section */}
      <section className="space-y-6">
        <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Form Controls</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <Card title="Standard Inputs" footer={<Button variant="primary">Submit Form</Button>}>
            <div className="space-y-4">
              <Input label="Full Name" placeholder="e.g. John Doe" />
              <Input label="Email Address" type="email" placeholder="john@example.com" helperText="We will never share your email." />
              <Input label="Password" type="password" error="Minimum 8 characters required" />
            </div>
          </Card>

          <Card title="Interactive Elements">
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                 <div className="relative inline-block w-12 h-6 transition duration-200 ease-in bg-slate-200 rounded-full">
                  <input type="checkbox" className="absolute w-6 h-6 bg-white border-2 rounded-full appearance-none cursor-pointer border-slate-300 checked:bg-indigo-600 checked:right-0 right-6 transition-all" />
                </div>
                <span className="text-sm text-slate-700 font-medium">Enable notifications</span>
              </div>
              
              <div className="p-4 rounded-lg bg-indigo-50 border border-indigo-100">
                <p className="text-sm text-indigo-700 leading-relaxed">
                  <strong>Pro Tip:</strong> Using atomic components ensures that your application remains maintainable and visually consistent across all screens.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Messaging / Alerts */}
      <section className="space-y-6">
        <h4 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Messaging</h4>
        <div className="space-y-4">
          {[
            { type: 'info', title: 'System Update', message: 'A new version of the UI kit is available for download.', color: 'blue' },
            { type: 'warning', title: 'Plan Expiring', message: 'Your subscription will end in 3 days. Please renew to keep your data.', color: 'amber' },
            { type: 'success', title: 'Changes Saved', message: 'All your profile updates have been successfully synchronized.', color: 'emerald' },
          ].map((alert, idx) => (
            <div key={idx} className={`flex items-start gap-4 p-4 rounded-xl border bg-white shadow-sm hover:shadow-md transition-shadow`}>
              <div className={`mt-0.5 w-10 h-10 rounded-lg flex items-center justify-center bg-${alert.color}-50 text-${alert.color}-600`}>
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div>
                <h5 className="font-bold text-slate-800">{alert.title}</h5>
                <p className="text-sm text-slate-500">{alert.message}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Simple Modal Trigger for UX Demo */}
      <section className="flex justify-center pt-8">
        <Button size="lg" variant="secondary" onClick={() => setIsModalOpen(true)}>
          Launch Experience Modal
        </Button>

        {isModalOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
            <div className="bg-white rounded-2xl max-w-md w-full p-8 shadow-2xl scale-in-center">
              <div className="text-center space-y-4">
                <div className="mx-auto w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600">
                  <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h2 className="text-2xl font-bold text-slate-900">Experience Ready</h2>
                <p className="text-slate-500">
                  Your custom workspace has been configured. You can now start building with your reusable component library.
                </p>
                <div className="pt-4 flex gap-3">
                  <Button variant="outline" className="flex-1" onClick={() => setIsModalOpen(false)}>Dismiss</Button>
                  <Button variant="primary" className="flex-1" onClick={() => setIsModalOpen(false)}>Get Started</Button>
                </div>
              </div>
            </div>
          </div>
        )}
      </section>
      
      <style>{`
        @keyframes scale-in-center {
          0% { transform: scale(0); opacity: 0; }
          100% { transform: scale(1); opacity: 1; }
        }
        .scale-in-center {
          animation: scale-in-center 0.25s cubic-bezier(0.250, 0.460, 0.450, 0.940) both;
        }
      `}</style>
    </div>
  );
};

export default CustomUI;
