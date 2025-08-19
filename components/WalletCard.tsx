"use client";

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Card } from './ui/card';
import { Eye, EyeOff, TrendingUp, TrendingDown, ChevronRight } from 'lucide-react';

interface WalletCardProps {
  balance: number;
  growth: number;
  currency?: string;
  className?: string;
  onClick?: () => void;
}

export function WalletCard({ 
  balance, 
  growth, 
  currency = "$", 
  className = "",
  onClick 
}: WalletCardProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [animatedBalance, setAnimatedBalance] = useState(0);

  useEffect(() => {
    // Animate balance counting up
    const duration = 1500;
    const steps = 30;
    const increment = balance / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      current += increment;
      step++;
      
      if (step >= steps) {
        setAnimatedBalance(balance);
        clearInterval(timer);
      } else {
        setAnimatedBalance(current);
      }
    }, duration / steps);

    return () => clearInterval(timer);
  }, [balance]);

  const hapticFeedback = () => {
    if (typeof navigator !== 'undefined' && 'vibrate' in navigator) {
      navigator.vibrate(20);
    }
  };

  const toggleVisibility = (e: React.MouseEvent) => {
    e.stopPropagation();
    hapticFeedback();
    setIsVisible(!isVisible);
  };

  const handleCardClick = () => {
    hapticFeedback();
    onClick?.();
  };

  const formatBalance = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
      maximumFractionDigits: 2
    }).format(amount);
  };

  const isPositive = growth > 0;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.3 }}
    >
      <motion.div
        whileHover={{ scale: 1.01, y: -1 }}
        whileTap={{ scale: 0.99 }}
        onClick={handleCardClick}
        className="h-full cursor-pointer"
      >
        <Card className="p-4 h-full bg-card border-border/50 shadow-sm hover:shadow-md transition-all duration-300 relative">
          <div className="flex items-center justify-between mb-3">
            <span className="text-muted-foreground text-sm">Wallet</span>
            
            <div className="flex items-center gap-1">
              <motion.button
                onClick={toggleVisibility}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="p-1 hover:bg-accent/50 rounded transition-colors duration-200"
              >
                {isVisible ? (
                  <Eye className="w-3 h-3 text-muted-foreground" />
                ) : (
                  <EyeOff className="w-3 h-3 text-muted-foreground" />
                )}
              </motion.button>
              <ChevronRight className="w-4 h-4 text-muted-foreground opacity-50" />
            </div>
          </div>

          {/* Balance */}
          <div className="mb-3">
            <motion.div
              className="text-lg mb-1"
              animate={isVisible ? {} : { filter: 'blur(4px)' }}
              transition={{ duration: 0.2 }}
            >
              {isVisible ? (
                <motion.span
                  key={animatedBalance}
                  initial={{ scale: 1.05 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.2 }}
                >
                  {formatBalance(animatedBalance)}
                </motion.span>
              ) : (
                '••••••'
              )}
            </motion.div>

            {/* Growth indicator */}
            <motion.div
              className={`
                flex items-center gap-1 text-xs
                ${isPositive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}
              `}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              {isPositive ? (
                <TrendingUp className="w-3 h-3" />
              ) : (
                <TrendingDown className="w-3 h-3" />
              )}
              
              <span>
                {isPositive ? '+' : ''}{growth.toFixed(1)}%
              </span>
            </motion.div>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
}