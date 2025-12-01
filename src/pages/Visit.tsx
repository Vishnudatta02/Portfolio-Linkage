import { useState, FormEvent } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { toast } from '@/hooks/use-toast';
import { sendVisitorEmail } from '@/lib/emailjs';
import heroImage from '@/assets/hero.jpg';

const PORTFOLIO_URL = 'https://vishnudatta.vercel.app/'; // Replace with your portfolio URL

const Visit = () => {
  const [name, setName] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (!name.trim()) {
      toast({
        title: 'Please enter your name',
        variant: 'destructive',
      });
      return;
    }

    setIsLoading(true);

    try {
      const timestamp = new Date().toLocaleString('en-IN', { 
        timeZone: 'Asia/Kolkata',
        dateStyle: 'full',
        timeStyle: 'long'
      });

      const success = await sendVisitorEmail({
        name: name.trim(),
        userAgent: navigator.userAgent,
        timestamp,
      });

      if (success) {
        toast({
          title: 'Thank you!',
          description: 'Redirecting to portfolio...',
        });
        
        setTimeout(() => {
          window.location.href = PORTFOLIO_URL;
        }, 1000);
      } else {
        throw new Error('Email send failed');
      }
    } catch (error) {
      toast({
        title: 'Something went wrong',
        description: 'Please try again later.',
        variant: 'destructive',
      });
      setIsLoading(false);
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={heroImage}
          alt="Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60" />
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10"
      >
        <Card className="w-full max-w-md p-8 bg-card/90 backdrop-blur-sm border-border shadow-lg">
          <motion.h1 
            className="text-4xl md:text-5xl text-center mb-8 text-foreground"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
          >
            Tell me your name
          </motion.h1>

          <form onSubmit={handleSubmit} className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="relative"
            >
              <Input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder=" "
                disabled={isLoading}
                className="peer h-14 bg-background border-border focus:border-foreground transition-colors"
                id="name"
              />
              <label
                htmlFor="name"
                className="absolute left-3 top-4 text-muted-foreground transition-all duration-200 peer-focus:top-1 peer-focus:text-xs peer-focus:text-foreground peer-[:not(:placeholder-shown)]:top-1 peer-[:not(:placeholder-shown)]:text-xs"
              >
                Your Name
              </label>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <Button
                type="submit"
                disabled={isLoading}
                className="w-full h-14 text-lg bg-primary text-primary-foreground hover:bg-secondary hover:text-secondary-foreground transition-all duration-300"
              >
                {isLoading ? (
                  <span className="flex items-center gap-2">
                    <span className="h-4 w-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                    Sending...
                  </span>
                ) : (
                  'Submit'
                )}
              </Button>
            </motion.div>
          </form>
        </Card>
      </motion.div>
    </div>
  );
};

export default Visit;
